/* Optional first-party interaction measurement. No Google script before consent. */
(() => {
  if (location.hostname !== "thelongevityintel.com") return;
  const id = "G-N3N1DR4FM3", key = "li-measure-v1", disable = "ga-disable-" + id;
  const get = name => document.getElementById("li-" + name);
  const panel = get("choice"), settings = get("settings");
  if (!panel || !settings) return;
  let loaded = false, active = false;
  const tag = function () { (window.dataLayer ||= []).push(arguments); };
  const denied = {ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied", analytics_storage:"denied"};
  function start() {
    if (active) return;
    active = true;
    window[disable] = false;
    if (!loaded) tag("consent", "default", denied);
    tag("consent", "update", {...denied, analytics_storage:"granted"});
    if (loaded) return;
    loaded = true;
    tag("js", new Date());
    tag("config", id, {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_expires:7776000, cookie_update:false, cookie_domain:location.hostname,
      page_title:"Longevity Intel", page_location:location.origin + "/", page_referrer:""
    });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  }
  function stop() {
    active = false;
    window[disable] = true;
    if (loaded) tag("consent", "update", denied);
    for (const name of ["_ga", "_ga_" + id.slice(2)]) {
      for (const suffix of ["", "; Domain=" + location.hostname])
        document.cookie = name + "=; Path=/; Max-Age=0" + suffix;
    }
  }
  function display(choice) {
    panel.hidden = choice === "yes" || choice === "no";
    settings.hidden = !panel.hidden;
    if (choice === "yes") start();
    else if (active || choice === "no") stop();
  }
  function read() {
    try {
      const record = JSON.parse(localStorage.getItem(key));
      if (record && record.until > Date.now()) return record.choice;
    } catch {}
    return null;
  }
  function save(choice) {
    try { localStorage.setItem(key, JSON.stringify({choice, until:Date.now()+15552000000})); } catch {}
    display(choice);
    settings.focus();
  }
  settings.onclick = () => { panel.hidden = false; settings.hidden = true; get("no").focus(); };
  get("yes").onclick = () => save("yes");
  get("no").onclick = () => save("no");
  window.addEventListener("storage", e => { if (!e.key || e.key === key) display(read()); });
  display(read());
  function count(e) {
    if (!active || !e.isTrusted || (e.type === "auxclick" ? e.button !== 1 : e.button !== 0)) return;
    const a = e.target.closest?.('a[rel~="sponsored"]');
    if (!a || a.origin !== location.origin || !/^\/go\/[a-z0-9-]+\/?$/.test(a.pathname)) return;
    tag("event", "affiliate_click", {send_to:id, transport_type:"beacon"});
  }
  document.addEventListener("click", count, true);
  document.addEventListener("auxclick", count, true);
})();
