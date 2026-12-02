// Ground Dribble — a ground-dribbling course map for car-soccer.com.
//
// Built on the same map-object shape as Coastal Rings
// (assets/coastal-rings-J4bXLGbO.js), but using the game's native
// dribbling mode instead of aerial rings:
//   - NO gates, NO strictGates: the validator requires ballGoals maps
//     to have no gates at all.
//   - checkpoints[] each carry a ballPosition (ball spawn for the stage).
//   - ballGoals[] has one box volume per stage (checkpoints.length - 1).
//     A stage is complete when the BALL rolls into that stage's goal box.
//     The car never has to pass through anything in the air.
//   - killZ is -1000 (below the ground) so driving on the flat pitch
//     never counts as falling, unlike Coastal Rings (killZ 80, high pads).
//
// Ball ground rules (the drop hazard): the pitch LOOKS solid everywhere,
// and the car drives on it everywhere, but the BALL only has ground
// under it in two places — the starting platform and the checkpoint pads
// at each goal line. Everywhere else the ground tiles are car-only
// (ballCollision: false), so a ball dropped past the start platform
// falls straight through the floor, drops below killZ (-1000), and the
// game respawns it at the current checkpoint (falls +1), exactly as it
// handles any ball falling out. The checkpoint pads are at least as wide
// as their gate, so the ball can sit and be dribbled there to finish
// the stage. The car is unaffected: it still collides with the whole
// pitch, walls, posts and cones.
//
// Coordinates are map coordinates: x/y are the ground plane, z is up.
// Ball radius in these units is 91.75, so ball spawns sit at z = 92 and
// goal boxes run z 0..450. The game converts z-up to its own y-up when
// it builds the scene (the `fs` swap in main.js), exactly like Coastal
// Rings, so geometry is authored here the same way: cylinders are
// rotated with rotateX(PI/2) so their axis is map-z.

import { u as BoxGeometry, bx as CylinderGeometry, V as Vector3, Q as Quaternion, M as Matrix4, z as BufferGeometry, F as Float32BufferAttribute } from "./generatedCues-DPUNigTM.js";
import "./persisted-sODZFpJB.js";

// Base64-encode a typed array's bytes (same helper as Coastal Rings).
const b64 = (arr) => {
    const bytes = new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
    let out = "";
    for (let i = 0; i < bytes.length; i += 8192) out += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(out);
};

// The course: 11 waypoints (start + 10 goal lines), winding gently so
// the later stages turn harder. gate = width of the goal line at that
// waypoint; it narrows as the course goes on, then widens for the finish.
const WAYPOINTS = [
    { x: 0, y: 0, gate: 2000, name: "Kick-off" },
    { x: 6000, y: 0, gate: 2000, name: "Straight run" },
    { x: 12000, y: 1200, gate: 1800, name: "Gentle left" },
    { x: 18000, y: -1200, gate: 1600, name: "Gentle right" },
    { x: 24000, y: 2400, gate: 1500, name: "Wide left" },
    { x: 30000, y: -2400, gate: 1300, name: "Wide right" },
    { x: 36000, y: 1800, gate: 1200, name: "Slalom left" },
    { x: 42000, y: -1800, gate: 1100, name: "Slalom right" },
    { x: 48000, y: 1200, gate: 1000, name: "Tight left" },
    { x: 54000, y: -1200, gate: 900, name: "Tight right" },
    { x: 60000, y: 0, gate: 1200, name: "Finish" },
];

const BALL_Z = 92;          // ball centre height on the ground (radius 91.75)
const GOAL_HALF_DEPTH = 350; // goal box half-length along the direction of travel
const GOAL_TOP = 450;        // goal box top height

function dirTo(a, b) {
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
    return { x: dx / len, y: dy / len, yaw: Math.atan2(dy, dx), len };
}

// A ball-goal volume: an axis-aligned box in world space, described as a
// convex hull of planes (normal, distance; inside is normal.p <= distance).
// The validator needs >= 16 planes, a multiple of 4, so the 6 real faces
// are joined by 10 redundant diagonal planes whose distance is 500 past
// the farthest box corner — they can never change the box's shape, they
// only satisfy the plane count. Hull min/max are the box bounds.
function boxGoalVolume(cx, cy, acrossX, acrossY, dirX, dirY, halfAcross, halfAlong) {
    const corners = [];
    for (const sa of [-1, 1]) for (const sd of [-1, 1]) {
        corners.push([
            cx + acrossX * sa * halfAcross + dirX * sd * halfAlong,
            cy + acrossY * sa * halfAcross + dirY * sd * halfAlong,
            0,
        ]);
        corners.push([
            cx + acrossX * sa * halfAcross + dirX * sd * halfAlong,
            cy + acrossY * sa * halfAcross + dirY * sd * halfAlong,
            GOAL_TOP,
        ]);
    }
    const min = [Math.min(...corners.map((c) => c[0])), Math.min(...corners.map((c) => c[1])), 0];
    const max = [Math.max(...corners.map((c) => c[0])), Math.max(...corners.map((c) => c[1])), GOAL_TOP];
    const planes = [
        [-1, 0, 0, -min[0]], [1, 0, 0, max[0]],
        [0, -1, 0, -min[1]], [0, 1, 0, max[1]],
        [0, 0, -1, -min[2]], [0, 0, 1, max[2]],
    ];
    const s2 = Math.SQRT1_2;
    for (const [nx, ny, nz] of [
        [s2, s2, 0], [s2, -s2, 0], [-s2, s2, 0], [-s2, -s2, 0],
        [s2, 0, s2], [s2, 0, -s2], [-s2, 0, s2], [-s2, 0, -s2],
        [0, s2, s2], [0, s2, -s2],
    ]) {
        let d = -Infinity;
        for (const c of corners) d = Math.max(d, nx * c[0] + ny * c[1] + nz * c[2]);
        planes.push([nx, ny, nz, d + 500]);
    }
    const flat = planes.flat();
    return { min, max, hulls: [{ min, max, planes: flat }] };
}

export function createGroundDribble() {
    // --- serialized meshes (same pattern as Coastal Rings) ---
    const meshes = [];
    const serialize = (geometry) => {
        const index = geometry.index.array;
        const entry = {
            positions: b64(new Float32Array(geometry.getAttribute("position").array)),
            indices: b64(new Uint32Array(index)),
        };
        meshes.push(entry);
        geometry.dispose();
        return meshes.length - 1;
    };
    const BOX = serialize(new BoxGeometry(1, 1, 1));
    const CONE = serialize(new CylinderGeometry(0.12, 1, 1, 12).rotateX(Math.PI / 2));

    const map = {
        version: 1,
        name: "Ground Dribble",
        author: "Car Soccer",
        description: "Ten ground stages: dribble the ball through every gate. No flying, no rings — keep it on the floor. Drop the ball off a pad and it falls through the floor.",
        skyColor: 0x6fa8dc,
        killZ: -1000,
        meshes,
        instances: [],
        checkpoints: [],
        ballGoals: [],
        deathVolumes: [],
        materials: [
            { color: 0x3f9e4d, roughness: 0.9 },  // 0 pitch green
            { color: 0x8fd18a, roughness: 0.9 },  // 1 path light green
            { color: 0xffffff, roughness: 0.6 },  // 2 white
            { color: 0xff8c1a, roughness: 0.6 },  // 3 orange
            { color: 0x333a40, roughness: 0.9 },  // 4 dark grey (walls)
            { color: 0xffd21f, roughness: 0.6 },  // 5 yellow (finish)
            { color: 0x2f6fd0, roughness: 0.6 },  // 6 blue (start pad)
        ],
    };

    // add() takes an optional ballCollision flag (default true). The
    // engine passes it to addCustomInstance: collision:true +
    // ballCollision:false means the car still collides with the
    // instance but the ball passes straight through it.
    const add = (mesh, material, pos, yaw, scale, collision, ballCollision = true) => {
        const quat = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), yaw);
        map.instances.push({
            mesh,
            material,
            matrix: new Matrix4().compose(new Vector3(pos[0], pos[1], pos[2]), quat, new Vector3(scale[0], scale[1], scale[2])).toArray(),
            collision: !!collision,
            ballCollision: !!ballCollision,
        });
    };
    const box = (material, pos, yaw, scale, collision, ballCollision = true) => add(BOX, material, pos, yaw, scale, collision, ballCollision);

    // --- flat ground: tiled boxes whose top is exactly z = 0 ---
    // (The map validator caps any single instance's scale at 10000, so
    // the 68000 x 16000 pitch is built from 7 x 2 tiles.)
    // The tiles are CAR-ONLY ground (ballCollision: false): they look
    // solid and the car drives on them, but the ball falls straight
    // through. Ball-solid ground is only the start platform and the
    // checkpoint pads added below.
    const TILE_X = 68000 / 7, TILE_Y = 8000;
    for (let i = 0; i < 7; i++) {
        for (let j = 0; j < 2; j++) {
            box(0, [-4000 + TILE_X * (i + 0.5), -8000 + TILE_Y * (j + 0.5), -50], 0, [TILE_X, TILE_Y, 100], true, false);
        }
    }

    // --- starting platform: ball-solid ground around kick-off ---
    // x -2000..2000, y -2000..2000 (4000 x 4000), top 4 units proud of
    // the pitch (centre z -48, height 104) so it reads as a pad and
    // never z-fights the ground tiles or the visual start pad (top z 2).
    // The ball spawns at (700, 0) well inside it, and it is the only
    // ball-solid ground before the first checkpoint pad at x 6000.
    box(6, [WAYPOINTS[0].x, WAYPOINTS[0].y, -48], 0, [4000, 4000, 104], true, true);

    // --- boundary walls so the ball stays in play (also tiled to <= 10000) ---
    for (let j = 0; j < 2; j++) {
        const y = -8000 + TILE_Y * (j + 0.5);
        box(4, [-4000, y, 250], 0, [200, TILE_Y, 500], true);
        box(4, [64000, y, 250], 0, [200, TILE_Y, 500], true);
    }
    for (let i = 0; i < 7; i++) {
        const x = -4000 + TILE_X * (i + 0.5);
        box(4, [x, -8000, 250], 0, [TILE_X, 200, 500], true);
        box(4, [x, 8000, 250], 0, [TILE_X, 200, 500], true);
    }

    // --- start / finish pads ---
    box(6, [WAYPOINTS[0].x, WAYPOINTS[0].y, 0], 0, [2400, 2400, 4], false);
    box(5, [WAYPOINTS[10].x, WAYPOINTS[10].y, 0], 0, [2400, 2400, 4], false);

    // --- course: path strips, goal lines + posts, slalom cones, checkpoints, goals ---
    for (let i = 0; i < WAYPOINTS.length - 1; i++) {
        const a = WAYPOINTS[i], b = WAYPOINTS[i + 1];
        const d = dirTo(a, b);
        const across = { x: -d.y, y: d.x };
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };

        // light path strip down the middle of this leg
        box(1, [mid.x, mid.y, 0], d.yaw, [d.len, 2600, 4], false);

        // goal line strip + two posts at the far end of the leg
        const finish = i === WAYPOINTS.length - 2;
        box(finish ? 5 : 2, [b.x, b.y, 0], d.yaw, [300, b.gate, 4], false);
        for (const side of [-1, 1]) {
            const px = b.x + across.x * side * (b.gate / 2);
            const py = b.y + across.y * side * (b.gate / 2);
            box(finish ? 5 : 3, [px, py, 300], 0, [160, 160, 600], true);
        }

        // checkpoint pad: the ONLY ball-solid ground at this goal line
        // (excluding the start platform). Centred on the goal, oriented
        // along the direction of travel: 2000 long (±1000, so the stage's
        // ball spawn 700 ahead of the line and the goal box ±350 both sit
        // well inside it) and gate + 800 wide across (400 of margin past
        // each end of the goal line). Top 4 units proud of the pitch
        // (centre z -48, height 104) so it never z-fights the ground
        // tiles (top z 0) or the goal-line strip (top z 2). The ball can
        // sit and be dribbled here; anywhere else past the start platform
        // it falls through the floor.
        box(1, [b.x, b.y, -48], d.yaw, [2000, b.gate + 800, 104], true, true);

        // slalom cones on the tighter legs (stages 5-9): three cones,
        // alternating sides of the centre line, ball bounces off them
        if (i >= 4) {
            const offsets = [0.3, 0.5, 0.7];
            offsets.forEach((f, k) => {
                const side = k % 2 === 0 ? 1 : -1;
                const cx = a.x + (b.x - a.x) * f + across.x * side * 700;
                const cy = a.y + (b.y - a.y) * f + across.y * side * 700;
                add(CONE, 3, [cx, cy, 190], 0, [140, 140, 380], true);
            });
        }

        // ball goal for this stage: a box across the goal line
        map.ballGoals.push(boxGoalVolume(b.x, b.y, across.x, across.y, d.x, d.y, b.gate / 2, GOAL_HALF_DEPTH));
    }

    // --- checkpoints: one per waypoint; car + ball spawn for each stage ---
    for (let i = 0; i < WAYPOINTS.length; i++) {
        const w = WAYPOINTS[i];
        const next = WAYPOINTS[Math.min(i + 1, WAYPOINTS.length - 1)];
        const prev = WAYPOINTS[Math.max(i - 1, 0)];
        const d = i < WAYPOINTS.length - 1 ? dirTo(w, next) : dirTo(prev, w);
        map.checkpoints.push({
            position: [w.x, w.y, 0],
            yaw: d.yaw,
            radius: 1250,
            name: w.name,
            ballPosition: [w.x + d.x * 700, w.y + d.y * 700, BALL_Z],
        });
    }

    return map;
}

export const GROUND_DRIBBLE_STAGES = WAYPOINTS.map((w) => w.name);
