var r = Object.defineProperty;
var m = (s, e, t) => e in s ? r(s, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: t
}) : s[e] = t;
var o = (s, e, t) => m(s, typeof e != "symbol" ? e + "" : e, t);
import {
    a
} from "./generatedCues-DPUNigTM.js"; /* empty css                 */
import "./persisted-sODZFpJB.js";
const n = 12e3;
class h {
    constructor(e) {
        o(this, "element");
        o(this, "timeout", 0);
        this.element = document.createElement("aside"), this.element.className = "sponsor-notice", this.element.hidden = !0, this.element.setAttribute("aria-label", "Arena ads"), this.element.innerHTML = `<p role="status"></p><button type="button" aria-label="Dismiss ad notice">${a("x",16)}</button><span class="sponsor-notice-timer" aria-hidden="true"></span>`, this.element.querySelector("button").addEventListener("click", () => this.dismiss());
        for (const t of ["pointerdown", "mousedown", "keydown"]) this.element.addEventListener(t, i => i.stopPropagation());
        e.querySelector(".hud-tools").appendChild(this.element)
    }
    show(e) {
        clearTimeout(this.timeout), this.element.querySelector("p").textContent = e, this.element.hidden = !1;
        const t = this.element.querySelector(".sponsor-notice-timer");
        t.getAnimations().forEach(i => i.cancel()), window.matchMedia("(prefers-reduced-motion: reduce)").matches || t.animate([{
            transform: "scaleX(1)"
        }, {
            transform: "scaleX(0)"
        }], {
            duration: n,
            fill: "forwards"
        }), this.timeout = window.setTimeout(() => this.dismiss(), n)
    }
    dismiss() {
        var e;
        clearTimeout(this.timeout), this.element.contains(document.activeElement) && ((e = document.querySelector("#sponsors-button")) == null || e.focus({
            preventScroll: !0
        })), this.element.hidden = !0
    }
    dispose() {
        clearTimeout(this.timeout), this.element.remove()
    }
}
export {
    h as SponsorNotice
};