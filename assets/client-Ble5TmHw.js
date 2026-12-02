var a = Object.defineProperty;
var h = (s, t, e) => t in s ? a(s, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: e
}) : s[t] = e;
var i = (s, t, e) => h(s, typeof t != "symbol" ? t + "" : t, e);
import {
    d as l
} from "./persisted-sODZFpJB.js";
import {
    S as p,
    f as c
} from "./sponsor-artwork-Bg1xLS2H.js";
class d extends Error {
    constructor(e, n) {
        super(e);
        i(this, "status");
        this.status = n
    }
}
const g = l("car-soccer.sponsor-access.v1", () => ({
    token: "",
    requestId: ""
}), (s, t) => {
    typeof t.token == "string" && /^[A-Za-z0-9_-]{43}$/.test(t.token) && (s.token = t.token), typeof t.requestId == "string" && /^[a-f0-9-]{36}$/.test(t.requestId) && (s.requestId = t.requestId)
});

function y() {
    const s = crypto.getRandomValues(new Uint8Array(32));
    return btoa(String.fromCharCode(...s)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "")
}
async function w(s, t = "", e) {
    const n = e instanceof FormData,
        r = await fetch(`/api/sponsors${s}`, {
            method: e === void 0 ? "GET" : "POST",
            cache: "no-store",
            headers: { ...t ? {
                    Authorization: `Bearer ${t}`
                } : {},
                ...e === void 0 || n ? {} : {
                    "Content-Type": "application/json"
                }
            },
            ...e === void 0 ? {} : {
                body: n ? e : JSON.stringify(e)
            },
            signal: AbortSignal.timeout(n ? 3e5 : 25e3)
        });
    let o;
    try {
        o = await r.json()
    } catch {
        throw new Error("Sponsorships are unavailable right now. The game is still free to play.")
    }
    if (!r.ok) throw new d(typeof o.error == "string" ? o.error : "Please try again in a moment.", r.status);
    return o
}

function f(s) {
    if (!s || typeof s != "object") return !1;
    const t = s;
    return typeof t.id == "string" && typeof t.name == "string" && t.name.length <= 60 && typeof t.website == "string" && t.website.startsWith("https://") && typeof t.imageUrl == "string" && /^\/api\/sponsors\/images\/[a-f0-9]{64}\.png$/.test(t.imageUrl) && Number.isSafeInteger(t.totalCents) && t.totalCents > 0 && t.status === "active" && typeof t.firstPaidAt == "string"
}
class S extends EventTarget {
    constructor() {
        super(...arguments);
        i(this, "board", {
            sponsors: [],
            mode: "disabled",
            rulesVersion: p
        });
        i(this, "available", !1);
        i(this, "loading", !1);
        i(this, "timer", 0);
        i(this, "events", null);
        i(this, "streamVersion", 0);
        i(this, "stopped", !1);
        i(this, "pending", null);
        i(this, "streamHealthy", !1);
        i(this, "streamSeenAt", 0);
        i(this, "online", () => {
            this.refresh(), this.connect()
        });
        i(this, "visibility", () => {
            var e;
            document.hidden ? ((e = this.events) == null || e.close(), this.events = null, this.streamHealthy = !1) : this.online()
        })
    }
    start() {
        this.timer || this.stopped || (this.available || this.refresh(), this.connect(), this.timer = window.setInterval(() => {
            var e;
            document.hidden || (this.streamHealthy && Date.now() - this.streamSeenAt > 45e3 && ((e = this.events) == null || e.close(), this.events = null, this.streamHealthy = !1), this.streamHealthy ? this.dispatchEvent(new Event("change")) : this.refresh(), this.connect())
        }, 6e4), window.addEventListener("online", this.online), document.addEventListener("visibilitychange", this.visibility))
    }
    pause() {
        var e;
        clearInterval(this.timer), this.timer = 0, (e = this.events) == null || e.close(), this.events = null, this.streamHealthy = !1, window.removeEventListener("online", this.online), document.removeEventListener("visibilitychange", this.visibility)
    }
    stop() {
        this.stopped = !0, this.pause()
    }
    connect() {
        if (this.stopped || document.hidden || this.events || typeof EventSource > "u") return;
        const e = this.events = new EventSource("/api/sponsors/events");
        e.addEventListener("board", n => {
            if (!(this.stopped || this.events !== e)) try {
                this.acceptBoard(JSON.parse(n.data)), this.streamHealthy = !0, this.streamSeenAt = Date.now(), this.streamVersion++, this.dispatchEvent(new Event("change"))
            } catch {
                e.close(), this.events = null, this.streamHealthy = !1
            }
        }), e.addEventListener("heartbeat", () => {
            this.events === e && (this.streamSeenAt = Date.now())
        }), e.addEventListener("error", () => {
            this.events === e && (this.streamHealthy = !1, this.events === e && e.readyState === EventSource.CLOSED && (this.events = null))
        })
    }
    acceptBoard(e) {
        if (!Array.isArray(e.sponsors) || !["demo", "stripe", "disabled"].includes(e.mode)) throw new Error("Invalid manifest");
        const n = e.sponsors.filter(f);
        if (e.artwork != null && (!/^\/api\/sponsors\/atlas\/[a-f0-9]{64}\.png$/.test(e.artwork.url) || JSON.stringify(e.artwork.images) !== JSON.stringify(c(n)))) throw new Error("Invalid artwork sheet");
        this.board = {
            sponsors: n,
            artwork: e.artwork,
            mode: e.mode,
            environment: e.environment,
            rulesVersion: e.rulesVersion
        }, this.available = !0
    }
    async refresh() {
        if (!this.stopped) {
            if (this.pending) return this.pending;
            this.pending = this.fetchBoard();
            try {
                await this.pending
            } finally {
                this.pending = null
            }
        }
    }
    async fetchBoard() {
        this.loading = !0;
        const e = this.streamVersion;
        try {
            const n = await fetch("/api/sponsors", {
                cache: "no-store",
                signal: AbortSignal.timeout(5e3)
            });
            if (!n.ok) throw new Error("Unavailable");
            const r = await n.json();
            !this.stopped && e === this.streamVersion && this.acceptBoard(r)
        } catch {
            !this.stopped && e === this.streamVersion && (this.available = !1, this.board = { ...this.board,
                sponsors: [],
                mode: "disabled"
            })
        } finally {
            this.loading = !1, this.stopped || this.dispatchEvent(new Event("change"))
        }
    }
}
export {
    g as SPONSOR_ACCESS, S as SponsorClient, d as SponsorRequestError, y as newRecoveryCode, w as sponsorRequest
};