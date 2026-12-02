var u = Object.defineProperty;
var E = (s, e, t) => e in s ? u(s, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: t
}) : s[e] = t;
var n = (s, e, t) => E(s, typeof e != "symbol" ? e + "" : e, t);
import {
    A as i,
    a as A
} from "./active-play-CksJJ3Iw.js";
import {
    d as g,
    a as m,
    c as o
} from "./persisted-sODZFpJB.js";
const S = 30,
    h = g("car-soccer.sponsor-playtime.v1", () => ({
        seconds: 0,
        hideAds: !1,
        noticeSeen: !1
    }), (s, e) => {
        s.seconds = m(e.seconds, 0, {
            min: 0,
            max: i
        }), s.hideAds = s.seconds >= i && o(e.hideAds, !1), s.noticeSeen = o(e.noticeSeen, !1)
    });
class k extends EventTarget {
    constructor() {
        super();
        n(this, "state", { ...h.load(),
            engagedFor: 0
        });
        n(this, "savedAt", this.state.seconds);
        n(this, "announcedMinute", Math.floor(this.state.seconds / 60));
        n(this, "save", () => {
            h.save({
                seconds: this.state.seconds,
                hideAds: this.state.hideAds,
                noticeSeen: this.state.noticeSeen
            }), this.savedAt = this.state.seconds
        });
        window.addEventListener("pagehide", this.save), document.addEventListener("visibilitychange", this.save)
    }
    get seconds() {
        return this.state.seconds
    }
    get unlocked() {
        return this.state.seconds >= i
    }
    get hideAds() {
        return this.unlocked && this.state.hideAds
    }
    get adsEnabled() {
        return this.seconds >= S && !this.hideAds
    }
    get needsAdNotice() {
        return this.adsEnabled && !this.unlocked && !this.state.noticeSeen
    }
    markAdNoticeSeen() {
        this.state.noticeSeen = !0, this.save()
    }
    setHidden(t) {
        this.state.hideAds = this.unlocked && t, this.save(), this.dispatchEvent(new Event("change"))
    }
    tick(t, c, r, v) {
        const l = this.adsEnabled;
        if (!A(this.state, t, c, r, v)) return;
        const d = Math.floor(this.state.seconds / 60),
            a = l !== this.adsEnabled;
        (this.state.seconds - this.savedAt >= 10 || this.unlocked || a) && this.save(), (d !== this.announcedMinute || a) && (this.announcedMinute = d, this.dispatchEvent(new Event("change")))
    }
    dispose() {
        this.save(), window.removeEventListener("pagehide", this.save), document.removeEventListener("visibilitychange", this.save)
    }
}
export {
    S as AD_INTRO_SECONDS, h as AD_PREFERENCE_STORE, k as SponsorPlaytime
};