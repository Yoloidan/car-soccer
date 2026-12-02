var o = Object.defineProperty;
var d = (s, e, t) => e in s ? o(s, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: t
}) : s[e] = t;
var n = (s, e, t) => d(s, typeof e != "symbol" ? e + "" : e, t);
import {
    A as l
} from "./active-play-CksJJ3Iw.js";
class p {
    constructor(e, t) {
        n(this, "element");
        n(this, "playtime");
        n(this, "update", () => {
            const {
                unlocked: e,
                hideAds: t,
                seconds: a
            } = this.playtime, r = this.element.querySelector("input");
            r.disabled = !e, r.checked = t, this.element.dataset.unlocked = String(e), this.element.querySelector("[data-reward-status]").textContent = e ? "Available whenever you want" : "Available after 60 minutes of active play", this.element.querySelector("[data-reward-time]").textContent = `${Math.floor(a/60)} / 60 min`;
            const i = this.element.querySelector("progress");
            i.value = a, this.element.querySelector("[data-reward-note]").textContent = e ? "Thanks for playing. Keep the signs or switch them off. This choice is saved on this device." : "Your time adds up across sessions. Take breaks whenever you like; there are no streaks or deadlines. Menus and idle time do not count.", this.element.querySelector("[data-reward-choice]").textContent = e ? t ? "Signs hidden" : "Signs visible" : "Locked for now"
        });
        this.playtime = e, this.element = document.createElement("section"), this.element.className = "sponsor-reward", this.element.setAttribute("aria-labelledby", `${t}-title`), this.element.innerHTML = `<div class="sponsor-reward-heading"><div><h2 id="${t}-title">Your arena, your choice</h2><p data-reward-status></p></div><span data-reward-time></span></div>
      <progress max="${l}" value="0" aria-label="Active play towards the option to hide sponsor signs"></progress>
      <p id="${t}-note" class="sponsor-reward-note" data-reward-note></p>
      <div class="sponsor-reward-control"><label for="${t}">Hide sponsor signs</label>
        <span class="dim__control dim__control--flag"><input id="${t}" class="tick" type="checkbox" aria-describedby="${t}-note"><span class="tick__mark" aria-hidden="true"></span><span class="dim__note" data-reward-choice></span></span>
      </div>`, this.element.querySelector("input").addEventListener("change", a => e.setHidden(a.target.checked)), e.addEventListener("change", this.update), this.update()
    }
    dispose() {
        this.playtime.removeEventListener("change", this.update)
    }
}
export {
    p as SponsorReward
};