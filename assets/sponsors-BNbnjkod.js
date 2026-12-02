var Y = Object.defineProperty;
var M = (y, e, s) => e in y ? Y(y, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: s
}) : y[e] = s;
var m = (y, e, s) => M(y, typeof e != "symbol" ? e + "" : e, s);
import {
    A as T,
    a as N,
    S as I,
    b as q,
    c as F,
    d as _,
    m as x,
    e as D,
    r as B
} from "./sponsor-artwork-Bg1xLS2H.js";
import {
    SPONSOR_SPOTS as H
} from "./stadiumSponsors-HULZyepg.js";
import {
    ai as $,
    aj as O,
    ak as U,
    a as b,
    az as j
} from "./generatedCues-DPUNigTM.js";
import {
    SPONSOR_ACCESS as k,
    sponsorRequest as C,
    SponsorRequestError as W,
    newRecoveryCode as z
} from "./client-Ble5TmHw.js";
import {
    o as G
} from "./main-C-oNKXJ9.js";
import {
    S as K
} from "./sponsor-navigation-jkzUv9pd.js";
import {
    SponsorReward as J
} from "./sponsor-reward-BLA5Wwja.js"; /* empty css                 */
import "./persisted-sODZFpJB.js";
import "./controllers-DoMZqhdH.js";
import "./active-play-CksJJ3Iw.js";

function V(y, e, s, a) {
    const t = y.getContext("2d"),
        n = getComputedStyle(y),
        o = d => n.getPropertyValue(d).trim(),
        r = o("--sans"),
        i = o("--display"),
        c = .042,
        p = 300,
        f = 380,
        u = d => p + d * c,
        g = d => f + d * c;
    t.clearRect(0, 0, 600, 760), t.fillStyle = o("--ink-0"), t.fillRect(0, 0, 600, 760), t.fillStyle = o("--blue-stage-light"), t.strokeStyle = o("--line-3"), t.lineWidth = 1.5, t.beginPath(), t.roundRect(u(-$), g(-O), $ * 2 * c, O * 2 * c, 22), t.fill(), t.stroke(), t.beginPath(), t.moveTo(u(-$), f), t.lineTo(u($), f), t.stroke(), t.beginPath(), t.arc(p, f, 893 * c, 0, Math.PI * 2), t.stroke(), t.strokeRect(u(-U(893)), g(-O), U(893) * 2 * c, 18), t.strokeRect(u(-U(893)), g(O) - 18, U(893) * 2 * c, 18), t.textAlign = "center", t.textBaseline = "middle", H.forEach((d, v) => {
        const h = d.kind === "stand",
            l = e ? d.rank === 1 : s[v] === a,
            S = d.width * c,
            w = h ? S / 4 : 4;
        if (t.save(), t.translate(u(d.x), g(d.z)), t.rotate(d.yaw), t.fillStyle = o(l ? "--mark" : e ? h ? "--graphite" : "--graphite-2" : "--line-3"), t.fillRect(-S / 2, -w / 2, S, w), t.restore(), e) {
            t.fillStyle = o(h ? "--outline" : "--graphite"), t.font = h ? `700 21px ${i}` : `500 17px ${r}`;
            const A = u(d.x) + (!h && Math.abs(d.x) > 4e3 ? d.x < 0 ? 22 : -22 : 0),
                R = g(d.z) + (!h && Math.abs(d.z) > 5e3 ? d.z < 0 ? 22 : -22 : 0);
            t.fillText(String(d.rank), A, R)
        }
    }), t.fillStyle = o("--graphite-2"), t.font = `500 14px ${r}`, t.fillText("CAR-SOCCER.COM", p, 47), t.fillText("CAR-SOCCER.COM", p, 713), t.font = `14px ${r}`, t.fillStyle = o("--graphite"), t.fillText(e ? "18 sponsors · 20 signs · numbers show rank" : "Orange shows your estimated placements", p, 742)
}
const P = y => y === 1 ? "Both end boards" : y === 2 ? "Both lateral boards" : y <= 18 ? "Field ribbon" : "Leaderboard only";
class le {
    constructor(e, s, a, t) {
        m(this, "overlay");
        m(this, "dialog");
        m(this, "tab");
        m(this, "navigation");
        m(this, "open", !1);
        m(this, "busy", !1);
        m(this, "image", "");
        m(this, "imageFile", null);
        m(this, "imageLoad", 0);
        m(this, "replacement", null);
        m(this, "copyReset", 0);
        m(this, "access", k.load());
        m(this, "owned", null);
        m(this, "demoOrder", null);
        m(this, "boardKey", "");
        m(this, "showFullArena", !0);
        m(this, "change", () => {
            this.renderBoard(), this.renderPreview()
        });
        m(this, "client");
        m(this, "onOpenChange");
        this.client = s, this.onOpenChange = t, this.tab = document.createElement("button"), this.tab.id = "sponsors-button", this.tab.type = "button", this.tab.className = "hud-tool", this.tab.title = "Advertise in the arena", this.tab.setAttribute("aria-label", "Advertise in the arena — open sponsors"), this.tab.setAttribute("aria-expanded", "false"), this.tab.setAttribute("aria-controls", "sponsors-dialog"), this.tab.innerHTML = `${b("trophy")}<span class="sponsor-tab-label">Advertise</span><span class="sponsor-tab-short" aria-hidden="true">Ads</span>`, e.querySelector(".hud-tools").prepend(this.tab), e.insertAdjacentHTML("beforeend", `
      <div id="sponsors-overlay" class="sponsor-overlay" hidden inert>
        <section id="sponsors-dialog" class="sponsor-panel" role="dialog" aria-modal="true" aria-labelledby="sponsors-title">
          <header class="sponsor-head"><span>${b("trophy",19)} Arena sponsors</span><button type="button" data-sponsor="close" aria-label="Close sponsors">${b("x",20)}</button></header>
          <div class="sponsor-scroll">
            <div class="sponsor-intro"><h1 id="sponsors-title">Your ad in the arena.</h1><p>Promote your profile, project, or business from $5 USD.<br>Your sponsorship helps keep Car Soccer free.</p></div>
            <p class="sponsor-mode" data-sponsor="mode" role="status"></p>
            <div class="sponsor-columns">
              <div class="sponsor-main">
                <div class="sponsor-section-head"><h2>Paid sponsors</h2><button type="button" class="sponsor-text-button" data-sponsor="refresh">Refresh ${b("arrows-clockwise",15)}</button></div>
                <div data-sponsor="leaderboard" class="sponsor-leaderboard"></div>
                <div class="sponsor-section-head sponsor-map-head"><h2>Your place in the arena</h2></div>
                <div class="sponsor-map-options" role="group" aria-label="Arena preview"><button type="button" data-sponsor="map-all" aria-pressed="true">Full arena</button><button type="button" data-sponsor="map-mine" aria-pressed="false">My estimated spots</button></div>
                <canvas data-sponsor="map" width="600" height="760" class="sponsor-map" role="img" aria-label="Full arena: 18 sponsors across 20 signs"></canvas>
                <p class="sponsor-map-caption" data-sponsor="map-caption"></p>
                <div class="sponsor-allocation"><p><b>#1</b> Two opposite boards below the game signs.</p><p><b>#2</b> Two opposite boards on the lateral stands.</p><p><b>#3–18</b> One smaller panel on the field ribbon.</p></div>
              </div>
              <div class="sponsor-side">
                <form data-sponsor="form" class="sponsor-form">
                  <h2 data-sponsor="form-title">Claim your place</h2>
                  <p class="sponsor-muted" data-sponsor="form-note">Start with $5 USD credit. Raise your total whenever you like.</p>
                  <div data-sponsor="creative">
                    <label class="sponsor-label">Advertiser name<input name="brand" autocomplete="organization" maxlength="60" minlength="2" required placeholder="Your name, project, or business"></label>
                    <label class="sponsor-label">Website or profile link<input name="website" type="url" autocomplete="url" maxlength="500" required placeholder="https://..."></label>
                    <label class="sponsor-label" for="sponsor-image">Your artwork</label>
                    <div class="sponsor-artwork" data-sponsor="artwork"><span>Your logo here</span><img data-sponsor="image-preview" alt="Your artwork on a 4:1 sponsor board" hidden></div>
                    <div class="sponsor-upload-row"><button type="button" data-sponsor="upload">Choose image</button><button type="button" class="sponsor-text-button" data-sponsor="sample" hidden>Try a sample</button></div>
                    <input id="sponsor-image" name="image" type="file" accept="image/png,image/jpeg,image/webp" hidden>
                    <p class="sponsor-help">PNG, JPG or WebP, up to 50 MB. We resize and optimize it for you. 1600 × 400 recommended; other shapes fit inside the same frame.</p>
                  </div>
                  <div data-sponsor="owned" class="sponsor-owned" hidden></div>
                  <label class="sponsor-label sponsor-bid-label" for="sponsor-total">Your leaderboard total <span>USD</span></label>
                  <div class="sponsor-amount"><span>$</span><input id="sponsor-total" name="amount" type="number" inputmode="numeric" min="5" max="100000" step="1" value="5" required aria-label="Total contribution in US dollars"></div>
                  <div class="sponsor-quote" aria-live="polite"><strong data-sponsor="quote-rank">Estimated rank #1</strong><span data-sponsor="quote-charge">Adds $5 USD credit</span></div>
                  <p class="sponsor-help" data-sponsor="quote-spots"></p>
                  <p class="sponsor-help" data-sponsor="currency-note">Pay in your local currency where supported. Stripe shows the final amount and exchange rate before you pay; its rate includes its conversion fee. Your leaderboard credit stays in USD.</p>
                  <p class="sponsor-help">Sports analytics and prediction services may advertise under our <a href="/legal/index.html#content" target="_blank" rel="noopener">content rules</a>. Betting operators and bookmaker promotions require written approval before payment.</p>
                  <label class="sponsor-consent"><input name="rules" type="checkbox" required><span>I am 18 or older, authorized to represent this advertiser, and agree to the <a href="/legal/index.html" target="_blank" rel="noopener">Sponsorship Terms</a>, including changing placement, content rules and refunds. I have read the <a href="/legal/index.html#privacy" target="_blank" rel="noopener">Privacy Notice</a>.</span></label>
                  <button class="sponsor-primary" type="submit" data-sponsor="checkout">Continue to payment ${b("arrow-right",18)}</button>
                  <p class="sponsor-help">You pay only the increase. Rank and repeated placements can change when another sponsor contributes.</p>
                </form>
                <div class="sponsor-checkout" data-sponsor="demo-checkout" hidden><h3>Review simulated payment</h3><p data-sponsor="demo-summary"></p><p>No card is required and no money moves.</p><button type="button" class="sponsor-primary" data-sponsor="simulate">Simulate payment</button><button type="button" data-sponsor="cancel-demo">Cancel checkout</button></div>
                <p class="sponsor-feedback" data-sponsor="feedback" role="status" hidden></p>
                <section class="sponsor-manage" data-sponsor="access" aria-labelledby="sponsor-manage-title">
                  <h2 id="sponsor-manage-title">Manage a sponsorship</h2>
                  <div data-sponsor="access-owned" hidden>
                    <form class="sponsor-image-editor" data-sponsor="image-editor" aria-labelledby="sponsor-image-title">
                      <fieldset data-sponsor="image-controls">
                        <div class="sponsor-image-heading"><h3 id="sponsor-image-title" data-sponsor="image-title">Your image</h3><button type="button" class="sponsor-text-button" data-sponsor="change-image">Change image</button></div>
                        <div class="sponsor-artwork sponsor-current-artwork"><img data-sponsor="current-image" alt="Your current sponsorship image"></div>
                        <input id="sponsor-replacement" type="file" accept="image/png,image/jpeg,image/webp" hidden>
                        <p class="sponsor-help">PNG, JPG or WebP, up to 50 MB. We fit it to the same 4:1 frame.</p>
                        <div data-sponsor="image-actions" hidden>
                          <p class="sponsor-help">Free to change. Your contribution and placement stay the same. Replacement images must follow the <a href="/legal/index.html#content" target="_blank" rel="noopener">content rules</a>.</p>
                          <div class="sponsor-image-actions"><button type="submit" class="sponsor-primary" data-sponsor="save-image">Save image ${b("arrow-right",16)}</button><button type="button" class="sponsor-text-button" data-sponsor="cancel-image">Cancel</button></div>
                        </div>
                      </fieldset>
                      <p class="sponsor-code-feedback" data-sponsor="image-feedback" role="status" aria-live="polite" aria-atomic="true" hidden></p>
                    </form>
                    <p class="sponsor-manage-note" id="sponsor-code-help">Your code gives you access from any device. Keep it somewhere private, like a password.</p>
                    <label class="sponsor-label" for="sponsor-recovery">Recovery code</label>
                    <div class="sponsor-code-field">
                      <input id="sponsor-recovery" data-sponsor="recovery" type="password" readonly autocomplete="off" spellcheck="false" aria-describedby="sponsor-code-help">
                      <button type="button" class="sponsor-code-visibility" data-sponsor="show-code" aria-label="Show code" title="Show code" aria-controls="sponsor-recovery" aria-pressed="false">${b("eye",18)}</button>
                    </div>
                    <div class="sponsor-code-actions">
                      <button type="button" class="sponsor-primary sponsor-copy" data-sponsor="copy-code">${b("copy",17)} Copy my code</button>
                      <button type="button" class="sponsor-text-button sponsor-download" data-sponsor="download-code">${b("download",17)} Download .txt</button>
                    </div>
                    <p class="sponsor-code-feedback" data-sponsor="code-feedback" role="status" aria-live="polite" aria-atomic="true" hidden></p>
                    <section class="sponsor-payments" aria-labelledby="sponsor-payments-title"><h3 id="sponsor-payments-title">Payment history</h3><div data-sponsor="orders"></div></section>
                    <div class="sponsor-account-actions">
                      <button type="button" class="sponsor-text-button" data-sponsor="restore-other" aria-controls="sponsor-restore-form">Use another code</button>
                      <button type="button" class="sponsor-text-button" data-sponsor="new">New sponsor ${b("arrow-right",14)}</button>
                    </div>
                  </div>
                  <form id="sponsor-restore-form" class="sponsor-restore" data-sponsor="restore-form">
                    <p class="sponsor-manage-note">Already a sponsor? Enter your recovery code to change your image, view payments, or raise your bid.</p>
                    <label class="sponsor-label" for="sponsor-restore-code">Recovery code</label>
                    <input id="sponsor-restore-code" data-sponsor="restore-code" class="sponsor-restore-input" type="password" autocomplete="off" spellcheck="false" placeholder="Paste your recovery code" required>
                    <p class="sponsor-code-feedback is-error" data-sponsor="restore-feedback" role="status" hidden></p>
                    <div class="sponsor-code-actions"><button type="submit" data-sponsor="restore">Restore sponsorship ${b("arrow-right",16)}</button><button type="button" class="sponsor-text-button" data-sponsor="cancel-restore" hidden>Cancel</button></div>
                  </form>
                </section>
                <div data-sponsor="reward"></div>
              </div>
            </div>
            <section class="sponsor-terms-summary"><h2>Before you sponsor</h2><p>You buy advertising with a changing rank. There is no promised audience or minimum time in a particular spot. Ranks 19 and below appear only in the leaderboard. Being outbid alone does not earn a refund.</p><p>We fully refund sponsorships we remove for content. You can also cancel each payment within seven days. Mandatory rights still apply.</p><a href="/legal/index.html" target="_blank" rel="noopener">Read placement rules, content policy & refunds ${b("arrow-right",16)}</a><a href="/legal/pt-br.html" target="_blank" rel="noopener" lang="pt-BR">Termos em português</a></section>
          </div>
          <footer class="sponsor-foot"><a href="/legal/index.html" target="_blank" rel="noopener">Terms, privacy & contact</a><span><kbd>Esc</kbd> / <kbd>B</kbd> Close</span></footer>
        </section>
      </div>`), this.overlay = e.querySelector("#sponsors-overlay"), this.dialog = e.querySelector("#sponsors-dialog"), this.el("reward").appendChild(new J(a, "sponsor-ad-choice").element), this.navigation = new K(this.dialog, () => this.hide()), this.tab.addEventListener("click", () => this.open ? this.hide() : this.show()), this.el("close").addEventListener("click", () => this.hide()), G(this.overlay, () => this.hide());
        for (const n of [this.tab, this.overlay])
            for (const o of ["pointerdown", "pointerup", "mousedown", "mouseup", "click", "dblclick", "auxclick", "touchstart", "touchend"]) n.addEventListener(o, r => r.stopPropagation());
        document.addEventListener("focusin", n => {
            this.open && !this.dialog.contains(n.target) && this.el("close").focus()
        }), this.el("form").addEventListener("submit", n => {
            n.preventDefault(), this.run(() => this.checkout())
        }), this.el("refresh").addEventListener("click", () => {
            this.client.refresh()
        }), this.el("map-all").addEventListener("click", () => {
            this.showFullArena = !0, this.renderPreview()
        }), this.el("map-mine").addEventListener("click", () => {
            this.showFullArena = !1, this.renderPreview()
        }), this.el("upload").addEventListener("click", () => this.dialog.querySelector("#sponsor-image").click()), this.dialog.querySelector("#sponsor-image").addEventListener("change", n => {
            var o;
            this.loadImage((o = n.target.files) == null ? void 0 : o[0])
        }), this.el("sample").addEventListener("click", () => {
            this.sampleImage()
        }), this.el("change-image").addEventListener("click", () => {
            this.busy || this.dialog.querySelector("#sponsor-replacement").click()
        }), this.dialog.querySelector("#sponsor-replacement").addEventListener("change", n => {
            var i;
            const o = n.target,
                r = (i = o.files) == null ? void 0 : i[0];
            o.value = "", r && !this.busy && this.run(() => this.loadReplacement(r)).then(() => {
                this.el(this.replacement ? "save-image" : "change-image").focus()
            })
        }), this.el("image-editor").addEventListener("submit", n => {
            n.preventDefault(), this.busy || this.run(() => this.saveImage()).then(() => {
                this.el(this.replacement ? "save-image" : "change-image").focus()
            })
        }), this.el("cancel-image").addEventListener("click", () => {
            this.busy || (this.clearReplacement(), this.renderArtwork(), this.imageFeedback(""), this.el("change-image").focus())
        }), this.formInput("amount").addEventListener("input", () => this.renderPreview()), this.formInput("brand").addEventListener("input", () => this.renderPreview()), this.el("simulate").addEventListener("click", () => {
            this.run(() => this.simulate())
        }), this.el("cancel-demo").addEventListener("click", () => {
            this.run(() => this.cancel())
        }), this.el("restore-form").addEventListener("submit", n => {
            n.preventDefault(), this.run(async () => {
                const o = this.el("restore"),
                    r = this.el("restore-feedback");
                r.hidden = !0, o.disabled = !0, o.textContent = "Restoring…";
                try {
                    await this.restore(this.el("restore-code").value.trim()), this.showCode(!1), this.codeFeedback("Sponsorship restored. You can manage it here."), this.el("copy-code").focus()
                } catch (i) {
                    r.textContent = i instanceof Error ? i.message : "Unable to restore. Please try again.", r.hidden = !1
                } finally {
                    o.disabled = !1, o.innerHTML = `Restore sponsorship ${b("arrow-right",16)}`
                }
            })
        }), this.el("restore-other").addEventListener("click", () => {
            this.el("restore-form").hidden = !1, this.el("cancel-restore").hidden = !1, this.el("restore-other").hidden = !0, this.el("restore-code").focus()
        }), this.el("cancel-restore").addEventListener("click", () => {
            this.el("restore-form").hidden = !0, this.el("restore-other").hidden = !1, this.el("restore-code").value = "", this.el("restore-feedback").hidden = !0, this.el("restore-other").focus()
        }), this.el("copy-code").addEventListener("click", () => {
            this.run(() => this.copyCode())
        }), this.el("download-code").addEventListener("click", () => this.downloadCode()), this.el("show-code").addEventListener("click", () => this.showCode(this.el("recovery").type === "password")), this.el("new").addEventListener("click", () => {
            this.busy || this.demoOrder || (this.owned && this.downloadCode(!1), this.access = {
                token: "",
                requestId: ""
            }, k.clear(), this.owned = null, ++this.imageLoad, this.image.startsWith("blob:") && URL.revokeObjectURL(this.image), this.image = "", this.imageFile = null, this.el("form").reset(), this.el("image-preview").hidden = !0, clearTimeout(this.copyReset), this.el("copy-code").innerHTML = `${b("copy",17)} Copy my code`, this.codeFeedback(""), this.showCode(!1), this.renderOwned(), this.renderPreview(), this.feedback("Ready for a new sponsor. Keep your previous recovery code to manage that sponsorship later."), this.formInput("brand").focus())
        }), this.client.addEventListener("change", this.change), this.renderOwned(), this.renderBoard(), j(() => this.renderPreview())
    }
    get isOpen() {
        return this.open
    }
    show() {
        this.open || (this.open = !0, this.overlay.hidden = !1, this.overlay.inert = !1, this.tab.setAttribute("aria-expanded", "true"), this.onOpenChange(!0), this.navigation.start(), this.el("close").focus(), this.renderBoard(), this.client.refresh(), this.access.token && this.run(() => this.restore(this.access.token)))
    }
    hide() {
        this.open && (this.open = !1, this.overlay.hidden = !0, this.overlay.inert = !0, this.tab.setAttribute("aria-expanded", "false"), this.navigation.stop(), this.onOpenChange(!1), this.tab.focus({
            preventScroll: !0
        }))
    }
    el(e) {
        return this.dialog.querySelector(`[data-sponsor="${e}"]`)
    }
    formInput(e) {
        return this.dialog.querySelector(`[name="${e}"]`)
    }
    feedback(e, s = !1) {
        const a = this.el("feedback");
        a.textContent = e, a.hidden = !e, a.classList.toggle("is-error", s)
    }
    codeFeedback(e, s = !1) {
        const a = this.el("code-feedback");
        a.textContent = e, a.hidden = !e, a.classList.toggle("is-error", s)
    }
    showCode(e) {
        this.el("recovery").type = e ? "text" : "password";
        const s = this.el("show-code");
        s.innerHTML = b(e ? "eye-slash" : "eye", 18), s.setAttribute("aria-label", e ? "Hide code" : "Show code"), s.title = e ? "Hide code" : "Show code", s.setAttribute("aria-pressed", String(e))
    }
    async run(e) {
        if (!this.busy) {
            this.busy = !0, this.dialog.setAttribute("aria-busy", "true"), this.renderPreview(), this.renderArtwork();
            try {
                await e()
            } catch (s) {
                this.feedback(s instanceof Error ? s.message : "Please try again.", !0)
            } finally {
                this.busy = !1, this.dialog.removeAttribute("aria-busy"), this.renderPreview(), this.renderArtwork()
            }
        }
    }
    clearReplacement() {
        this.replacement && URL.revokeObjectURL(this.replacement.url), this.replacement = null
    }
    imageFeedback(e, s = !1) {
        const a = this.el("image-feedback");
        a.textContent = e, a.hidden = !e, a.classList.toggle("is-error", s)
    }
    renderArtwork() {
        var t, n;
        const e = (t = this.owned) == null ? void 0 : t.sponsor;
        this.el("image-editor").hidden = !e || e.status === "removed", this.el("image-controls").disabled = this.busy || !e || e.status === "removed";
        const s = this.el("current-image"),
            a = ((n = this.replacement) == null ? void 0 : n.url) ?? ((e == null ? void 0 : e.status) !== "removed" ? e == null ? void 0 : e.imageUrl : "");
        a ? s.getAttribute("src") !== a && (s.src = a) : s.removeAttribute("src"), s.alt = this.replacement ? "Preview of your replacement image, not yet saved" : "Your current sponsorship image", this.el("image-title").textContent = this.replacement ? "Preview · not saved" : "Your image", this.el("change-image").textContent = this.replacement ? "Choose another" : "Change image", this.el("image-actions").hidden = !this.replacement
    }
    async loadReplacement(e) {
        if (!this.owned || this.owned.sponsor.status === "removed") return;
        if (!["image/png", "image/jpeg", "image/webp"].includes(e.type) || e.size > T) {
            this.imageFeedback("Choose a PNG, JPEG or WebP up to 50 MB.", !0);
            return
        }
        const s = URL.createObjectURL(e);
        this.imageFeedback("Preparing your preview…");
        try {
            const a = new Image;
            if (a.src = s, await a.decode(), a.naturalWidth * a.naturalHeight > N) throw new Error("Use an image up to 64 megapixels.");
            this.clearReplacement(), this.replacement = {
                file: e,
                url: s
            }, this.imageFeedback("Preview ready. Save when you’re happy with it."), this.renderArtwork()
        } catch (a) {
            URL.revokeObjectURL(s), this.imageFeedback(a instanceof Error ? a.message : "That image could not be opened.", !0)
        }
    }
    async saveImage() {
        if (!this.owned || !this.replacement || this.owned.sponsor.status === "removed") return;
        const e = new FormData;
        e.set("rulesVersion", I), e.set("image", this.replacement.file, "artwork"), this.el("save-image").textContent = "Saving image…", this.imageFeedback("Uploading and optimizing your image…");
        try {
            const s = await C(`/${this.owned.sponsor.id}/image`, this.access.token, e);
            this.owned.sponsor = s.sponsor, this.renderOwned(), this.imageFeedback("Image saved. The arena and leaderboard will update automatically."), await this.client.refresh()
        } catch (s) {
            this.imageFeedback(s instanceof Error ? s.message : "Unable to save your image. Please try again.", !0)
        } finally {
            this.el("save-image").innerHTML = `Save image ${b("arrow-right",16)}`
        }
    }
    async loadImage(e) {
        if (!e) return;
        const s = ++this.imageLoad;
        if (!["image/png", "image/jpeg", "image/webp"].includes(e.type) || e.size > T) {
            this.feedback("Choose a PNG, JPEG or WebP up to 50 MB.", !0);
            return
        }
        const a = URL.createObjectURL(e);
        try {
            const t = new Image;
            if (t.src = a, await t.decode(), t.naturalWidth * t.naturalHeight > N) throw new Error("Use an image up to 64 megapixels.");
            if (s !== this.imageLoad) {
                URL.revokeObjectURL(a);
                return
            }
            this.setImage(e, a), this.feedback("")
        } catch (t) {
            URL.revokeObjectURL(a), s === this.imageLoad && this.feedback(t instanceof Error ? t.message : "That image could not be opened.", !0)
        }
    }
    setImage(e, s) {
        this.image.startsWith("blob:") && URL.revokeObjectURL(this.image), this.imageFile = e, this.image = s, this.el("image-preview").src = s, this.el("image-preview").hidden = !1
    }
    async sampleImage() {
        const e = ++this.imageLoad,
            s = document.createElement("canvas");
        s.width = q, s.height = F;
        const a = s.getContext("2d");
        a.fillStyle = "#101a27", a.fillRect(0, 0, q, F), a.fillStyle = "#ff9b66", a.fillRect(80, 105, 14, 190), a.fillStyle = "#f1f5fa", a.font = "700 100px Archivo, sans-serif", a.textBaseline = "middle", a.fillText(this.formInput("brand").value.trim() || "YOUR BRAND", 150, 200, 1360);
        const t = await new Promise(n => s.toBlob(n, "image/png"));
        t && e === this.imageLoad && this.setImage(t, URL.createObjectURL(t))
    }
    renderBoard() {
        this.el("mode").textContent = this.client.available ? this.client.board.mode === "demo" ? "Local preview · simulated payments only. No money is charged." : this.client.board.mode === "disabled" ? "Sponsorships are not open for payment yet." : this.client.board.environment !== "live" ? "Stripe test environment · use test payment details. No real money is charged." : "Live sponsorships · USD leaderboard, local-currency checkout where available. Applicable tax is shown before payment." : "Sponsorships are offline. The arena uses built-in signs; you can keep playing.", this.el("currency-note").hidden = this.client.board.mode !== "stripe", this.el("sample").hidden = this.client.board.mode !== "demo";
        const e = this.client.board.sponsors,
            s = JSON.stringify(e);
        if (this.boardKey === s) return;
        const a = this.el("leaderboard");
        if (!this.open) {
            const o = new Set(e.map(r => r.imageUrl));
            for (const r of a.querySelectorAll("img")) o.has(r.getAttribute("src")) || r.remove();
            this.boardKey = "";
            return
        }
        this.boardKey = s;
        const t = new Map;
        for (const o of a.querySelectorAll("img")) {
            const r = o.getAttribute("src"),
                i = t.get(r) ?? [];
            i.push(o), t.set(r, i)
        }
        a.replaceChildren(), a.setAttribute("role", "list"), a.setAttribute("aria-label", "Sponsor leaderboard with all 18 arena positions");
        const n = _(e);
        e.forEach((o, r) => {
            var h;
            const i = document.createElement("a");
            i.className = "sponsor-row", i.dataset.rank = String(r + 1), i.href = o.website, i.setAttribute("role", "listitem"), i.target = "_blank", i.rel = "noopener noreferrer sponsored";
            const c = document.createElement("span");
            c.className = "sponsor-rank", c.textContent = String(r + 1).padStart(2, "0");
            const p = ((h = t.get(o.imageUrl)) == null ? void 0 : h.pop()) ?? document.createElement("img");
            p.loading = "lazy", p.decoding = "async", p.getAttribute("src") !== o.imageUrl && (p.src = o.imageUrl), p.alt = `${o.name} artwork`, p.width = 160, p.height = 40;
            const f = document.createElement("span");
            f.className = "sponsor-ident";
            const u = document.createElement("strong");
            u.textContent = o.name;
            const g = document.createElement("small");
            g.textContent = P(r + 1), f.append(u, g);
            const d = document.createElement("span");
            d.className = "sponsor-total", d.textContent = x(o.totalCents);
            const v = document.createElement("small");
            v.textContent = `${n.filter(l=>l===o.id).length} spots`, d.append(v), i.append(c, p, f, d), a.append(i)
        });
        for (let o = e.length; o < 18; o++) {
            const r = document.createElement("div");
            r.className = "sponsor-row sponsor-placeholder", r.dataset.rank = String(o + 1), r.setAttribute("role", "listitem");
            const i = document.createElement("span");
            i.className = "sponsor-rank", i.textContent = String(o + 1).padStart(2, "0");
            const c = document.createElement("span");
            c.className = "sponsor-placeholder-art", c.textContent = "YOUR LOGO", c.setAttribute("aria-hidden", "true");
            const p = document.createElement("span");
            p.className = "sponsor-ident";
            const f = document.createElement("strong");
            f.textContent = o === 0 ? "Your brand in first place" : o === 1 ? "Your brand in second place" : "Your brand here";
            const u = document.createElement("small");
            u.textContent = P(o + 1), p.append(f, u);
            const g = document.createElement("span");
            g.className = "sponsor-total", g.textContent = "Open", r.append(i, c, p, g), a.append(r)
        }
    }
    renderPreview() {
        var f, u, g, d, v;
        const e = Number(this.formInput("amount").value) * 100,
            s = ((f = this.owned) == null ? void 0 : f.sponsor.totalCents) ?? 0;
        let a = 0;
        try {
            a = D(s, e)
        } catch {}
        const t = {
                id: ((u = this.owned) == null ? void 0 : u.sponsor.id) ?? "preview",
                name: ((g = this.owned) == null ? void 0 : g.sponsor.name) ?? this.formInput("brand").value,
                website: "",
                imageUrl: "",
                totalCents: Number.isSafeInteger(e) && e > 0 ? e : 500,
                status: "active",
                firstPaidAt: ((d = this.owned) == null ? void 0 : d.sponsor.firstPaidAt) ?? new Date().toISOString()
            },
            n = [...this.client.board.sponsors.filter(h => h.id !== t.id), t],
            o = B(n).findIndex(h => h.id === t.id) + 1,
            r = _(n),
            i = r.filter(h => h === t.id).length;
        this.el("quote-rank").textContent = `Estimated rank #${o}`, this.el("quote-charge").textContent = a ? `Adds ${x(a)} USD credit` : "Choose a higher total", this.el("quote-spots").textContent = i ? `${P(o)} · ${i} of 20 spots at the current bids.` : "Leaderboard placement only. Raise your total to enter the arena.";
        const c = this.el("checkout");
        c.disabled = this.busy || !a || !this.client.available || this.client.board.mode === "disabled" || ((v = this.owned) == null ? void 0 : v.sponsor.status) === "removed", c.textContent = this.busy ? "Working…" : this.client.board.mode === "demo" ? `Preview ${x(a)} payment` : "Continue to payment";
        const p = this.el("map");
        V(p, this.showFullArena, r, t.id), this.el("map-all").setAttribute("aria-pressed", String(this.showFullArena)), this.el("map-mine").setAttribute("aria-pressed", String(!this.showFullArena)), this.el("map-caption").textContent = this.showFullArena ? "Full-arena illustration: #1 has two large end boards, #2 has two smaller lateral boards, and #3–18 each has one ribbon line. This is the layout when 18 sponsors qualify." : `Your bid would occupy ${i} ${i===1?"spot":"spots"}, highlighted in orange. Extra appearances are shared until the arena fills.`, p.setAttribute("aria-label", this.showFullArena ? "Upright arena with rank 1 on two opposite end boards, rank 2 on two lateral boards, and ranks 3 through 18 on sixteen separate ribbon panels." : `Arena preview: estimated rank ${o}, ${i} of 20 spots, ${P(o)}.`)
    }
    renderOwned() {
        var a, t, n;
        this.clearReplacement(), this.imageFeedback(""), this.renderArtwork();
        const e = (a = this.owned) == null ? void 0 : a.sponsor;
        this.el("creative").hidden = !!e, this.formInput("brand").required = !e, this.formInput("website").required = !e, this.el("owned").hidden = !e, this.el("form-title").textContent = e ? "Raise your place" : "Claim your place", this.el("form-note").textContent = e ? "Your previous contributions keep counting." : "Start with $5 USD credit. Raise your total whenever you like.", this.el("owned").textContent = e ? `${e.name} · ${x(e.totalCents)} contributed${e.status==="removed"?" · Removed":""}` : "", this.formInput("amount").min = String(e != null && e.totalCents ? Math.ceil(e.totalCents / 100) + 1 : 5), this.el("recovery").value = this.access.token, this.el("access-owned").hidden = !e, this.el("restore-form").hidden = !!e, this.el("cancel-restore").hidden = !e, this.el("restore-other").hidden = !1, this.el("restore-code").value = e ? "" : this.access.token, this.el("restore-feedback").hidden = !0;
        const s = this.el("orders");
        if (s.replaceChildren(), s.setAttribute("role", "list"), !((t = this.owned) != null && t.orders.length)) {
            const o = document.createElement("p");
            o.className = "sponsor-manage-note", o.textContent = "No payments yet. Your payments and refund options will appear here.", s.removeAttribute("role"), s.append(o)
        }
        for (const o of ((n = this.owned) == null ? void 0 : n.orders) ?? []) {
            const r = document.createElement("div");
            r.className = "sponsor-payment", r.setAttribute("role", "listitem");
            const i = document.createElement("div");
            i.className = "sponsor-payment-heading";
            const c = document.createElement("span");
            c.className = "sponsor-payment-amount";
            const p = document.createElement("strong");
            p.textContent = x(o.amount);
            const f = document.createElement("span");
            f.textContent = "USD credit", c.append(p, f);
            const u = document.createElement("span");
            u.className = "sponsor-payment-status";
            const g = o.status.replaceAll("_", " ");
            u.textContent = g.charAt(0).toUpperCase() + g.slice(1), i.append(c, u), r.append(i);
            const d = document.createElement("p");
            d.className = "sponsor-payment-meta";
            const v = new Date(o.paid_at ?? o.created_at ?? "");
            if (!Number.isNaN(v.getTime())) {
                const l = document.createElement("time");
                l.dateTime = v.toISOString(), l.textContent = new Intl.DateTimeFormat(void 0, {
                    dateStyle: "medium"
                }).format(v), d.append(l)
            }
            if (o.checkout_currency === "brl" && o.checkout_amount) {
                const l = document.createElement("span");
                l.textContent = `BRL base R$${(o.checkout_amount/100).toFixed(2)}`, d.append(l)
            }
            d.childNodes.length && r.append(d);
            const h = document.createElement("div");
            if (h.className = "sponsor-payment-actions", r.append(h), o.rules_version && /^\d{4}-\d{2}-\d{2}(?:\.\d+)?$/.test(o.rules_version)) {
                const l = document.createElement("a");
                l.href = `/legal/versions/${encodeURIComponent(o.rules_version)}.en.txt`, l.download = "", l.textContent = "Save accepted terms", h.append(l)
            }
            if (o.status === "created") {
                const l = document.createElement("button");
                l.type = "button", l.className = "sponsor-text-button", l.textContent = "Cancel checkout", l.addEventListener("click", () => {
                    this.run(async () => {
                        await C(`/orders/${o.id}/cancel`, this.access.token, {}), this.access.requestId = "", k.save(this.access), await this.restore(this.access.token)
                    })
                }), h.append(l)
            }
            if (o.canWithdraw) {
                const l = document.createElement("button");
                l.type = "button", l.className = "sponsor-text-button sponsor-refund-link", l.textContent = o.withdrawal_requested_at ? "Check / retry refund" : "Refund payment";
                const S = () => {
                    this.run(async () => {
                        const w = await C(`/orders/${o.id}/withdraw`, this.access.token, {});
                        await this.restore(this.access.token), await this.client.refresh(), this.feedback(w.needsAttention ? "Your cancellation request is recorded. The refund needs attention; contact support or retry here." : "Your cancellation request is recorded. The refund status is shown with your payment.")
                    })
                };
                if (o.withdrawal_requested_at) l.addEventListener("click", S);
                else {
                    const w = document.createElement("div");
                    w.className = "sponsor-refund-confirm", w.hidden = !0;
                    const A = document.createElement("p");
                    A.textContent = `This returns the payment to your original payment method and removes ${x(o.amount-o.refunded)} USD credit from your sponsorship.`;
                    const R = document.createElement("div");
                    R.className = "sponsor-code-actions";
                    const E = document.createElement("button");
                    E.type = "button", E.className = "sponsor-refund-confirm-button", E.textContent = "Confirm refund";
                    const L = document.createElement("button");
                    L.type = "button", L.className = "sponsor-text-button", L.textContent = "Keep payment", E.addEventListener("click", S), L.addEventListener("click", () => {
                        w.hidden = !0, l.hidden = !1, l.focus()
                    }), l.addEventListener("click", () => {
                        this.busy || (w.hidden = !1, l.hidden = !0, E.focus())
                    }), R.append(E, L), w.append(A, R), r.append(w)
                }
                h.append(l)
            }
            s.append(r)
        }
    }
    async restore(e) {
        let s;
        try {
            s = await C("/me", e)
        } catch (a) {
            throw a instanceof W && a.status === 401 && e === this.access.token && (this.owned = null, this.access.requestId = "", k.save(this.access), this.formInput("amount").value = "5", this.renderOwned(), this.renderPreview()), a
        }
        this.access.token = e, this.owned = s, s.orders.some(a => a.status === "created") || (this.access.requestId = ""), k.save(this.access), this.formInput("amount").value = String(s.sponsor.totalCents ? Math.ceil(s.sponsor.totalCents / 100) + 1 : 5), this.renderOwned(), this.renderPreview(), s.removalReason && this.feedback(`Removed: ${s.removalReason} See payment status under Manage a sponsorship.`, !0)
    }
    async checkout() {
        var a;
        if (!this.formInput("rules").checked) throw new Error("Accept the sponsorship rules before continuing.");
        if (!this.owned && !this.imageFile) throw new Error("Choose artwork before continuing.");
        this.access.token || (this.access.token = z()), k.save(this.access);
        const e = Number(this.formInput("amount").value) * 100;
        if (!this.owned) {
            const t = new FormData;
            t.set("name", this.formInput("brand").value), t.set("website", this.formInput("website").value), t.set("rulesVersion", I), t.set("image", this.imageFile, "artwork"), this.feedback("Uploading and preparing your artwork…");
            const n = await C("", this.access.token, t);
            this.owned = {
                sponsor: n.sponsor,
                orders: []
            }, this.renderOwned()
        }(a = this.access).requestId || (a.requestId = crypto.randomUUID()), k.save(this.access);
        const s = await C(`/${this.owned.sponsor.id}/checkout`, this.access.token, {
            targetCents: e,
            requestId: this.access.requestId,
            rulesVersion: I
        });
        if (s.mode === "demo") this.demoOrder = s, this.el("demo-checkout").hidden = !1, this.el("form").hidden = !0, this.el("demo-summary").textContent = `${x(s.amountCents)} added to ${this.owned.sponsor.name}. This updates the local demo leaderboard and the arena.`, this.el("simulate").focus();
        else if (s.url && new URL(s.url).origin === "https://checkout.stripe.com") this.downloadCode(!1), location.assign(s.url);
        else if (s.status === "paid") await this.restore(this.access.token), await this.client.refresh();
        else throw new Error("Checkout could not be opened. Please retry.")
    }
    async simulate() {
        this.demoOrder && (await C(`/orders/${this.demoOrder.orderId}/simulate`, this.access.token, {}), this.demoOrder = null, this.access.requestId = "", k.save(this.access), this.el("demo-checkout").hidden = !0, this.el("form").hidden = !1, await this.restore(this.access.token), await this.client.refresh(), this.feedback("Simulated payment confirmed. Your artwork is in the arena. Save your recovery code to manage it later."), this.el("checkout").focus())
    }
    async cancel() {
        this.demoOrder && (await C(`/orders/${this.demoOrder.orderId}/cancel`, this.access.token, {}), this.demoOrder = null, this.access.requestId = "", k.save(this.access), this.el("demo-checkout").hidden = !0, this.el("form").hidden = !1, await this.restore(this.access.token), this.feedback("Checkout canceled. Nothing was charged."))
    }
    async copyCode() {
        var s;
        if (!this.access.token) {
            this.codeFeedback("Create a sponsorship or restore your existing code first.");
            return
        }
        const e = this.el("copy-code");
        clearTimeout(this.copyReset), e.disabled = !0, e.textContent = "Copying…";
        try {
            if (!((s = navigator.clipboard) != null && s.writeText)) throw new Error("Clipboard unavailable");
            await navigator.clipboard.writeText(this.access.token), e.innerHTML = `${b("check",17)} Copied!`, this.codeFeedback("Recovery code copied to your clipboard. Keep it somewhere private.")
        } catch {
            this.showCode(!0);
            const a = this.el("recovery");
            a.value = this.access.token, a.focus(), a.select(), e.innerHTML = `${b("copy",17)} Copy my code`, this.codeFeedback("Clipboard access is unavailable. Your code is shown and selected; copy it manually or choose Download .txt.", !0)
        } finally {
            e.disabled = !1, this.copyReset = window.setTimeout(() => {
                e.innerHTML = `${b("copy",17)} Copy my code`
            }, 3e3)
        }
    }
    downloadCode(e = !0) {
        var n;
        if (!this.access.token) {
            e && this.codeFeedback("Create a sponsorship or restore your existing code first.");
            return
        }
        const s = new Blob([`Car Soccer sponsorship recovery code
${((n=this.owned)==null?void 0:n.sponsor.name)??""}

${this.access.token}

Keep this private. Open Sponsors > Manage a sponsorship to restore it.
`], {
                type: "text/plain"
            }),
            a = URL.createObjectURL(s),
            t = document.createElement("a");
        t.href = a, t.download = "car-soccer-sponsor-recovery.txt", t.hidden = !0, document.body.appendChild(t), t.click(), t.remove(), setTimeout(() => URL.revokeObjectURL(a), 3e4), e && this.codeFeedback("Recovery file requested: car-soccer-sponsor-recovery.txt. Check your downloads; if it does not appear, use Copy my code.")
    }
}
export {
    le as SponsorsPanel
};