import {
    a as c
} from "./privacy-CLgtYh8Y.js";
import "./persisted-sODZFpJB.js";
const l = "40560532f2c943d3b9679198f89bb963",
    p = ["car-soccer.com", "www.car-soccer.com"].includes(location.hostname) && c();

function r(t) {
    try {
        const s = new URL(t, location.href);
        return s.origin === "https://cloudflareinsights.com" && s.pathname === "/cdn-cgi/rum"
    } catch {
        return !1
    }
}

function f() {
    const t = new WeakMap,
        s = XMLHttpRequest.prototype.open,
        a = XMLHttpRequest.prototype.send;
    if (XMLHttpRequest.prototype.open = function(e, n, o = !0, d, u) {
            return t.set(this, r(n)), s.call(this, e, n, o, d, u)
        }, XMLHttpRequest.prototype.send = function(e) {
            if (!(t.get(this) && !c())) return a.call(this, e)
        }, navigator.sendBeacon) {
        const e = navigator.sendBeacon.bind(navigator);
        navigator.sendBeacon = (n, o) => r(n) && !c() ? !0 : e(n, o)
    }
    const i = window.fetch.bind(window);
    window.fetch = (e, n) => {
        const o = e instanceof Request ? e.url : e;
        return r(o) && !c() ? Promise.resolve(new Response(null, {
            status: 204
        })) : i(e, n)
    }
}
if (p) try {
    f();
    const t = document.createElement("script");
    t.src = "https://static.cloudflareinsights.com/beacon.min.js", t.defer = !0, t.dataset.cfBeacon = JSON.stringify({
        token: l,
        spa: !1
    }), t.onerror = () => t.remove(), document.head.appendChild(t)
} catch {}