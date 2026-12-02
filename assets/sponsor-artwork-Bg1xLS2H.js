const A = "2026-09-23.1";
const I = [1, 1, 2, 2, ...Array.from({
        length: 16
    }, (o, t) => t + 3)],
    m = 1600,
    u = 400,
    N = m / u,
    M = 50 * 1024 * 1024,
    h = 64e6;

function S(o) {
    return o.filter(t => t.status === "active" && Number.isSafeInteger(t.totalCents) && t.totalCents > 0).slice().sort((t, a) => a.totalCents - t.totalCents || (t.firstPaidAt ?? "").localeCompare(a.firstPaidAt ?? "") || t.id.localeCompare(a.id))
}

function U(o, t = 20) {
    if (!Number.isSafeInteger(t) || t < 0 || t > 20) throw new Error("Invalid spot count");
    const a = I.slice(0, t),
        i = S(o).slice(0, Math.max(0, ...a)),
        s = Array(t).fill(null);
    if (!i.length) return s;
    a.forEach((r, n) => {
        var e;
        s[n] = ((e = i[r - 1]) == null ? void 0 : e.id) ?? null
    });
    const _ = s.flatMap((r, n) => r ? [] : [n]),
        c = _.length,
        f = i.reduce((r, n) => r + n.totalCents, 0),
        l = i.map((r, n) => {
            const e = c * r.totalCents / f;
            return {
                id: r.id,
                rank: n,
                remaining: Math.floor(e),
                fraction: e % 1
            }
        }),
        E = c - l.reduce((r, n) => r + n.remaining, 0);
    [...l].sort((r, n) => n.fraction - r.fraction || r.rank - n.rank).slice(0, E).forEach(r => {
        r.remaining++
    });
    let T = 0;
    for (; T < c;)
        for (const r of l) r.remaining > 0 && (s[_[T++]] = r.id, r.remaining--);
    return s
}

function d(o, t) {
    if (!Number.isSafeInteger(o) || o < 0 || !Number.isSafeInteger(t) || t > 1e7 || t % 100 !== 0) throw new Error("Use whole US dollars, up to $100,000 total.");
    const a = t - o;
    if (o === 0 && t < 500) throw new Error("Your first bid starts at $5.");
    if (a < 100) throw new Error("Raise your total by at least $1.");
    return a
}

function O(o) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: o % 100 ? 2 : 0
    }).format(o / 100)
}
const g = 1024,
    p = 256,
    P = 4,
    w = 24e6;

function C(o) {
    return [...new Set(S(o).slice(0, 18).map(t => t.imageUrl))].sort()
}
export {
    M as A, A as S, h as a, m as b, u as c, U as d, d as e, C as f, N as g, w as h, P as i, g as j, p as k, O as m, S as r
};