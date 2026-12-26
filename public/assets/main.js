(function () {
  const cfg = window.site;
  const params = new URLSearchParams(location.search);
  const host = location.hostname.replace(/^www\./, "").toLowerCase();
  const preview = params.has("preview") || /\.github\.io$/.test(host)
    || /^deploy-preview-\d+--.+\.netlify\.app$/.test(host)
    || ["localhost", "127.0.0.1", "[::1]", ""].includes(host);
  const base = location.origin + location.pathname.replace(/index\.html$/, "");
  const headline = "Practical AI for " + cfg.region + " " + cfg.audience;
  const values = {
    ...cfg,
    title: cfg.brand + " — AI consulting for " + cfg.region + " " + cfg.audience,
    ogTitle: headline + " | " + cfg.brand,
    ogImageAbs: new URL(cfg.ogImage, location.href).href,
    canonical: base,
  };

  document.head.querySelectorAll("[data-bind]").forEach(function (el) {
    const value = values[el.dataset.bind];
    if (value == null) return;
    if (el.tagName === "META") el.content = value;
    else if (el.tagName === "LINK") el.href = value;
    else el.textContent = value;
  });
  document.querySelector('[data-bind="year"]').textContent = new Date().getFullYear();
  const menu = document.querySelector(".menu-toggle");
  if (menu) {
    menu.addEventListener("click", () => {
      menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true"));
    });
    document.addEventListener("click", event => {
      if (!menu.contains(event.target)) menu.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        menu.setAttribute("aria-expanded", "false");
        menu.focus();
      }
    });
  }

  const mail = document.querySelector("a.contact-email");
  if (mail) mail.href = "mailto:" + cfg.privacyEmail;

  // Carry preview selections through the privacy and confirmation pages.
  function localLink(path) {
    const url = new URL(path, location.href);
    if (params.has("site")) url.searchParams.set("site", cfg.theme);
    if (params.has("preview")) url.searchParams.set("preview", "1");
    return url.href;
  }
  // Netlify rewrites .html links to clean paths in production.
  document.querySelectorAll('a[href]:not([href^="#"])').forEach(function (a) {
    if (a.origin === location.origin) a.href = localLink(a.href);
  });
  if (preview) {
    document.querySelector('meta[name="robots"]').content = "noindex,nofollow";
    const bar = document.createElement("aside");
    bar.className = "preview-banner";
    bar.setAttribute("aria-label", "Preview controls");
    bar.append("Preview · Submissions disabled");
    for (const key of Object.keys(window.ALIASES)) {
      const link = document.createElement("a");
      const url = new URL(location.href);
      url.searchParams.set("site", key);
      link.href = url.href;
      link.textContent = key === "cary" ? "Cary" : key.toUpperCase();
      if (cfg.theme === key) link.setAttribute("aria-current", "page");
      bar.append(link);
    }
    document.body.append(bar);
    const confirmation = document.querySelector(".confirmation");
    if (confirmation) {
      confirmation.querySelector(".eyebrow").textContent = "Preview";
      confirmation.querySelector("h1").textContent = "Confirmation page";
      confirmation.querySelector(".subhead").textContent = "No request was sent. On the live site, visitors see the next steps for scheduling their audit here.";
    }
  }

  const ld = document.getElementById("ld-json");
  if (ld) {
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: cfg.brand,
      description: cfg.description,
      url: base,
      image: values.ogImageAbs,
      areaServed: { "@type": "AdministrativeArea", name: cfg.areaServed },
      address: {
        "@type": "PostalAddress",
        addressLocality: cfg.addressLocality,
        addressRegion: "NC",
        addressCountry: "US",
      },
      knowsAbout: [
        "AI and LLM integration", "Forward deployed engineering", "AI automation",
        "Customer support automation", "Document drafting", "Internal knowledge search", "Data extraction",
      ],
    });
  }

  const form = document.getElementById("audit-form");
  if (!form) return;

  // Keep the landing source when a visitor reads the privacy policy and returns.
  const adKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
  let attribution = adKeys.filter(key => params.has(key)).map(key => key + "=" + params.get(key)).join("&");
  try {
    if (attribution) sessionStorage.setItem("ad_attribution", attribution);
    else attribution = sessionStorage.getItem("ad_attribution") || "";
  } catch { /* Storage may be unavailable. Keep the current URL's attribution. */ }
  document.getElementById("source-site").value = location.hostname + (attribution ? " | " + attribution : "");

  const button = form.querySelector('button[type="submit"]');
  const label = button.querySelector("span");
  const status = document.getElementById("audit-status");
  if (preview) {
    status.textContent = "Preview only. This form won’t send your information.";
    label.textContent = "Preview confirmation";
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (preview) {
      location.href = localLink("thanks.html");
      return;
    }
    if (button.disabled) return;
    const originalLabel = label.textContent;
    button.disabled = true;
    label.textContent = "Sending…";
    status.textContent = "";
    const data = new FormData(form);
    data.append("pageHistory", "0,1");
    try {
      await fetch("https://docs.google.com/forms/d/e/1FAIpQLSct09jEm7KFgqazRBSHuSHnVtyFLjKHujhhD452P3IpsdXMZw/formResponse", {
        method: "POST", body: data, mode: "no-cors",
      });
    } catch {
      button.disabled = false;
      label.textContent = originalLabel;
      status.textContent = "We couldn’t send your request. Check your connection and try again.";
      return;
    }
    // The cross-origin response is opaque. This signals a completed request only.
    try { sessionStorage.setItem("lead_submitted", "1"); } catch { /* Optional conversion tracking. */ }
    location.href = localLink("thanks.html");
  });
})();
