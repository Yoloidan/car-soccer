var v = Object.defineProperty;
var O = (r, e, s) => e in r ? v(r, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: s
}) : r[e] = s;
var m = (r, e, s) => O(r, typeof e != "symbol" ? e + "" : e, s);
import {
    al as A,
    ak as M,
    G as C,
    bl as H,
    ah as U,
    ac as _,
    a2 as L,
    d as b,
    ao as P,
    M as R,
    h as T,
    e as k,
    an as Y,
    ad as q,
    bw as z,
    at as B
} from "./generatedCues-DPUNigTM.js";
import {
    g as y,
    d as F,
    h as N,
    i as S,
    j as x,
    k as I
} from "./sponsor-artwork-Bg1xLS2H.js";
import "./persisted-sODZFpJB.js";
const w = [{
        rank: 1,
        kind: "stand",
        name: "North end · below CAR-SOCCER.COM",
        x: 0,
        y: 1380,
        z: -6930,
        yaw: 0,
        width: 2700
    }, {
        rank: 1,
        kind: "stand",
        name: "South end · below CAR-SOCCER.COM",
        x: 0,
        y: 1380,
        z: 6930,
        yaw: Math.PI,
        width: 2700
    }, {
        rank: 2,
        kind: "stand",
        name: "West lateral stand",
        x: -5520,
        y: 1500,
        z: 0,
        yaw: Math.PI / 2,
        width: 2400
    }, {
        rank: 2,
        kind: "stand",
        name: "East lateral stand",
        x: 5520,
        y: 1500,
        z: 0,
        yaw: -Math.PI / 2,
        width: 2400
    }, ...[-1, 1].flatMap((r, e) => [-3150, -1890, -630, 630, 1890, 3150].map((s, n) => ({
        rank: 3 + e * 6 + n,
        kind: "ribbon",
        name: `${r<0?"West":"East"} ribbon ${n+1}`,
        x: M(r * 4072),
        y: 420,
        z: A(s),
        yaw: -r * Math.PI / 2,
        width: 1050
    }))), ...[-1, 1].flatMap((r, e) => [-2300, 2300].map((s, n) => ({
        rank: 15 + e * 2 + n,
        kind: "ribbon",
        name: `${r<0?"North":"South"} ribbon ${n+1}`,
        x: M(s),
        y: 420,
        z: A(r * 5096),
        yaw: r < 0 ? 0 : Math.PI,
        width: 1050
    })))],
    g = 1024,
    f = 256,
    u = 4,
    c = 4096,
    p = 2048;

function G(r, e) {
    const s = new q,
        n = r / 2,
        t = e / 2,
        i = 14;
    s.moveTo(-n - i, -t - i), s.lineTo(n + i, -t - i), s.lineTo(n + i, t + i), s.lineTo(-n - i, t + i), s.closePath();
    const a = new z;
    return a.moveTo(-n, -t), a.lineTo(-n, t), a.lineTo(n, t), a.lineTo(n, -t), a.closePath(), s.holes.push(a), new B(s)
}

function E(r, e, s, n) {
    r.save(), r.translate(e, s), r.scale(2, 2), e = s = 0, r.fillStyle = "#101a27", r.fillRect(0, 0, g / 2, f / 2), r.fillStyle = "#ff9b66", r.fillRect(e + 22, s + 30, 5, 68), r.fillStyle = "#eff4f8", r.textAlign = "left", r.textBaseline = "middle", r.font = "700 32px Archivo, Arial, sans-serif", r.fillText(n % 2 ? "YOUR BRAND HERE" : "CAR SOCCER", e + 45, s + 51), r.fillStyle = "#9eb1c4", r.font = "500 16px Archivo, Arial, sans-serif", r.fillText(n % 2 ? "SPONSOR THE ARENA · FROM $5" : "FREE TO PLAY. POWERED BY SPONSORS.", e + 45, s + 86), r.restore()
}
class V {
    constructor() {
        m(this, "group", new C);
        m(this, "canvas", document.createElement("canvas"));
        m(this, "context");
        m(this, "texture");
        m(this, "material");
        m(this, "frames");
        m(this, "generation", 0);
        m(this, "signature", "");
        m(this, "pendingUpdate", Promise.resolve());
        m(this, "images", new Map);
        m(this, "paintedImages", w.map(() => null));
        m(this, "desiredImages", w.map(() => null));
        m(this, "paintVersion", 0);
        m(this, "pendingPaint", Promise.resolve());
        m(this, "imageRequests", new Map);
        m(this, "wantedImages", new Set);
        m(this, "disposed", !1);
        this.group.name = "Stadium / sponsorship boards", this.canvas.width = c, this.canvas.height = p, this.context = this.canvas.getContext("2d", {
            willReadFrequently: !0
        }), this.texture = new H(new Uint8Array(c * p * 4), c, p), this.texture.generateMipmaps = !0, this.texture.minFilter = U, this.texture.magFilter = _, this.texture.colorSpace = L, this.texture.anisotropy = 8, this.material = new b({
            map: this.texture,
            toneMapped: !1,
            side: P
        }), this.material.name = "Stadium / sponsor artwork", this.frames = new b({
            color: 463132,
            side: P
        });
        const e = [],
            s = [];
        for (const [i, a] of w.entries()) {
            const l = new R().makeRotationY(a.yaw);
            l.setPosition(a.x, a.y, a.z);
            const o = new T(a.width, a.width / y),
                h = o.getAttribute("uv");
            for (let d = 0; d < h.count; d++) h.setXY(d, (i % u * g + 1 + h.getX(d) * (g - 2)) / c, 1 - (Math.floor(i / u) * f + 1 + (1 - h.getY(d)) * (f - 2)) / p);
            e.push(o.applyMatrix4(l)), s.push(G(a.width, a.width / y).applyMatrix4(l)), E(this.context, i % u * g, Math.floor(i / u) * f, i)
        }
        const n = Math.ceil(w.length / u) * f,
            t = 56;
        this.context.fillStyle = "#07111c", this.context.fillRect(0, n, g, t), this.context.fillStyle = "#9eabb8", this.context.textAlign = "center", this.context.textBaseline = "middle", this.context.font = "500 36px Archivo, Arial, sans-serif", this.context.fillText("Advertise here", g / 2, n + t / 2);
        for (const i of w.filter(a => a.kind === "stand")) {
            const a = i.width * t / g,
                l = new T(i.width, a),
                o = l.getAttribute("uv");
            for (let d = 0; d < o.count; d++) o.setXY(d, (1 + o.getX(d) * (g - 2)) / c, 1 - (n + 1 + (1 - o.getY(d)) * (t - 2)) / p);
            const h = new R().makeRotationY(i.yaw);
            h.setPosition(i.x, i.y + i.width / y / 2 + 14 + a / 2, i.z), e.push(l.applyMatrix4(h))
        }
        for (const [i, a] of [
                [s, this.frames],
                [e, this.material]
            ]) {
            const l = new k(Y(i), a);
            l.name = a === this.material ? "Sponsor artwork · 20 placements" : "Sponsor frames", l.userData.bloomOccluder = !1, l.matrixAutoUpdate = !1, this.group.add(l), i.forEach(o => o.dispose())
        }
        this.copyPixels(this.texture.image.data, 0, p), this.texture.needsUpdate = !0
    }
    update(e, s) {
        if (this.disposed) return Promise.resolve();
        const n = JSON.stringify([e.map(o => [o.id, o.imageUrl, o.totalCents, o.firstPaidAt]), s == null ? void 0 : s.url]);
        if (n === this.signature) return this.pendingUpdate;
        this.signature = n;
        const t = ++this.generation,
            i = F(e),
            a = new Map(e.map(o => [o.id, o.imageUrl]));
        this.wantedImages = new Set(i.flatMap(o => o && a.has(o) ? [a.get(o)] : []));
        for (const [o, h] of this.images) this.wantedImages.has(o) || (h.close(), this.images.delete(o));
        const l = () => {
            const o = i.map(h => h ? this.images.get(a.get(h)) ?? null : null);
            return o.some((h, d) => h !== this.desiredImages[d]) && (this.desiredImages = o, this.pendingPaint = this.prepareAtlas(++this.paintVersion, o)), this.pendingPaint
        };
        return this.pendingUpdate = (async () => {
            const o = s ? this.loadSheet(s) : Promise.all([...this.wantedImages].map(h => this.loadImage(h)));
            await l(), await o, !(t !== this.generation || this.disposed) && (await l(), [...this.wantedImages].some(h => !this.images.has(h)) && (this.signature = ""))
        })(), this.pendingUpdate
    }
    loadSheet(e) {
        if ([...this.wantedImages].every(t => this.images.has(t))) return Promise.resolve();
        const s = this.imageRequests.get(e.url);
        if (s) return s;
        const n = (async () => {
            let t;
            try {
                const i = await fetch(e.url, {
                    cache: "no-store",
                    signal: AbortSignal.timeout(5e3)
                });
                if (!i.ok) return;
                const a = await i.blob();
                if (a.size > N || a.type !== "image/png" || (t = await createImageBitmap(a), t.width !== S * x || t.height !== Math.ceil(e.images.length / S) * I)) return;
                for (const [l, o] of e.images.entries()) {
                    if (this.disposed || !this.wantedImages.has(o) || this.images.has(o)) continue;
                    const h = await createImageBitmap(t, l % S * x, Math.floor(l / S) * I, x, I);
                    this.disposed || !this.wantedImages.has(o) || this.images.has(o) ? h.close() : this.images.set(o, h)
                }
            } catch {} finally {
                t == null || t.close()
            }
        })().finally(() => this.imageRequests.delete(e.url));
        return this.imageRequests.set(e.url, n), n
    }
    async prepareAtlas(e, s) {
        for (let t = 0; t < s.length; t++) {
            if (this.paintedImages[t] === s[t]) continue;
            if (await new Promise(l => setTimeout(l, 0)), e !== this.paintVersion || this.disposed) return;
            const i = t % u * g,
                a = Math.floor(t / u) * f;
            E(this.context, i, a, t), s[t] && this.context.drawImage(s[t], i, a, g, f), this.paintedImages[t] = s[t]
        }
        const n = new Uint8Array(c * p * 4);
        for (let t = 0; t < p; t += 64) {
            if (await new Promise(i => setTimeout(i, 0)), e !== this.paintVersion || this.disposed) return;
            this.copyPixels(n, t, Math.min(64, p - t))
        }
        this.texture.image.data = n, this.texture.needsUpdate = !0
    }
    copyPixels(e, s, n) {
        const t = this.context.getImageData(0, s, c, n).data,
            i = c * 4;
        for (let a = 0; a < n; a++) e.set(t.subarray(a * i, (a + 1) * i), (p - s - a - 1) * i)
    }
    loadImage(e) {
        if (this.images.has(e)) return Promise.resolve();
        const s = this.imageRequests.get(e);
        if (s) return s;
        const n = (async () => {
            try {
                const t = await fetch(e, {
                    cache: "no-store",
                    signal: AbortSignal.timeout(5e3)
                });
                if (!t.ok) return;
                const i = await t.blob();
                if (i.size > 3e6 || i.type !== "image/png") return;
                const a = await createImageBitmap(i);
                this.disposed || !this.wantedImages.has(e) || a.width > 1600 || a.height > 400 ? a.close() : this.images.set(e, a)
            } catch {}
        })().finally(() => this.imageRequests.delete(e));
        return this.imageRequests.set(e, n), n
    }
    dispose() {
        this.disposed = !0, this.generation++, this.images.forEach(e => e.close()), this.images.clear(), this.wantedImages.clear(), this.group.children.forEach(e => e.geometry.dispose()), this.texture.dispose(), this.material.dispose(), this.frames.dispose(), this.group.removeFromParent()
    }
}
export {
    w as SPONSOR_SPOTS, V as StadiumSponsors, G as createSponsorFrame
};