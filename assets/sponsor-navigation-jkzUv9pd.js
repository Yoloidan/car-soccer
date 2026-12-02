var m = Object.defineProperty;
var f = (o, t, e) => t in o ? m(o, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: e
}) : o[t] = e;
var s = (o, t, e) => f(o, typeof t != "symbol" ? t + "" : t, e);
import {
    g as v
} from "./controllers-DoMZqhdH.js";
class b {
    constructor(t, e) {
        s(this, "frame", 0);
        s(this, "previous", []);
        s(this, "direction", 0);
        s(this, "repeatAt", 0);
        s(this, "padKey", "");
        s(this, "waitForNeutral", !0);
        s(this, "root");
        s(this, "close");
        s(this, "key", t => {
            t.stopImmediatePropagation(), this.root.classList.remove("sponsor-pad"), t.code === "Escape" && (t.preventDefault(), t.repeat || this.close()), t.code === "Tab" && (t.preventDefault(), this.move(t.shiftKey ? -1 : 1))
        });
        s(this, "poll", t => {
            var p;
            this.frame = requestAnimationFrame(this.poll);
            const e = v(),
                a = e ? `${e.id}:${e.index}` : "";
            if (a !== this.padKey && (this.padKey = a, this.previous = (e == null ? void 0 : e.buttons.map(l => l.pressed)) ?? [], this.waitForNeutral = !0), !e) return;
            const i = e.buttons.map(l => l.pressed),
                u = i[0] && !this.previous[0],
                d = i[1] && !this.previous[1];
            if (this.previous = i, d) {
                this.close();
                return
            }
            u && (this.root.classList.add("sponsor-pad"), (p = document.activeElement) == null || p.click());
            const c = (i[13] ? 1 : 0) - (i[12] ? 1 : 0) || (Math.abs(e.axes[1] ?? 0) > .55 ? Math.sign(e.axes[1]) : 0),
                h = (i[15] ? 1 : 0) - (i[14] ? 1 : 0) || (Math.abs(e.axes[0] ?? 0) > .55 ? Math.sign(e.axes[0]) : 0);
            if (this.waitForNeutral) {
                if (h || c) return;
                this.waitForNeutral = !1
            }
            const n = c || h;
            if (!n) {
                this.direction = 0;
                return
            }
            if (n !== this.direction) this.direction = n, this.repeatAt = t + 380;
            else {
                if (t < this.repeatAt) return;
                this.repeatAt = t + 110
            }
            this.root.classList.add("sponsor-pad");
            const r = document.activeElement;
            !c && r instanceof HTMLInputElement && r.type === "number" ? (h > 0 ? r.stepUp() : r.stepDown(), r.dispatchEvent(new Event("input", {
                bubbles: !0
            }))) : this.move(n)
        });
        this.root = t, this.close = e
    }
    controls() {
        return [...this.root.querySelectorAll("button, input:not([type=file]), textarea, select, summary, a[href]")].filter(t => !t.closest("[hidden], [inert]") && !t.matches(":disabled") && t.getClientRects().length > 0)
    }
    move(t) {
        var i;
        const e = this.controls(),
            a = e.indexOf(document.activeElement);
        (i = e[(a + t + e.length) % e.length]) == null || i.focus()
    }
    start() {
        this.stop(), this.previous = [], this.padKey = "", this.waitForNeutral = !0, window.addEventListener("keydown", this.key, !0), this.frame = requestAnimationFrame(this.poll)
    }
    stop() {
        cancelAnimationFrame(this.frame), window.removeEventListener("keydown", this.key, !0), this.root.classList.remove("sponsor-pad")
    }
}
export {
    b as S
};