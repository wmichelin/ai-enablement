/* One site, three local identities. The page resolves the theme before first paint. */
window.SITE_CONFIG = {
  "ncartificialintelligence.com": {
    brand: "NC Artificial Intelligence",
    region: "North Carolina",
    audience: "businesses",
    theme: "nc",
    themeColor: "#101d33",
    subhead: "We help small businesses across the state use AI to handle routine emails, draft documents and find answers in their own files.",
    locationLine: "Serving businesses across North Carolina",
    description: "Work with a local forward deployed engineer in North Carolina to automate everyday tasks with AI. Start with a free workflow audit in person or by phone.",
    keywords: "forward deployed engineer, forward deployed engineer North Carolina, forward deployed AI engineer, AI consulting North Carolina, LLM integration, AI for small business NC, ChatGPT for business, AI automation North Carolina",
    areaServed: "North Carolina",
    addressLocality: "Raleigh",
    ogImage: "assets/og-nc.png",
    privacyEmail: "wmichelin+nc@gmail.com",
  },
  "caryncai.com": {
    brand: "Cary AI",
    region: "Cary",
    audience: "businesses",
    theme: "cary",
    themeColor: "#0d2427",
    subhead: "We meet with teams in Cary and across the Triangle to build AI tools for everyday tasks, from sorting emails to drafting proposals.",
    locationLine: "Based in Cary, NC and serving the Triangle",
    description: "Meet a forward deployed engineer in Cary, NC. Get a free AI workflow audit and hands-on help with email, documents and data entry for your small business.",
    keywords: "forward deployed engineer, forward deployed engineer Cary NC, forward deployed AI engineer, AI consultant Cary NC, AI for small business Cary, LLM integration Cary, AI automation Triangle NC, ChatGPT consultant Cary",
    areaServed: "Cary, North Carolina",
    addressLocality: "Cary",
    ogImage: "assets/og-cary.png",
    privacyEmail: "wmichelin+cary@gmail.com",
  },
  "rtpaisolutions.com": {
    brand: "RTP AI Solutions",
    region: "Research Triangle",
    audience: "teams",
    theme: "rtp",
    themeColor: "#1a1932",
    subhead: "We work on site with RTP teams to connect AI to the tools they already use, from internal search to document processing.",
    locationLine: "Serving Research Triangle Park and nearby communities",
    description: "Bring a forward deployed engineer to your Research Triangle team. Start with a free workflow audit and get hands-on AI integration help in RTP, NC.",
    keywords: "forward deployed engineer, forward deployed engineer RTP, forward deployed AI engineer Research Triangle, AI solutions RTP, LLM integration Research Triangle, AI consulting Durham NC, enterprise AI Triangle NC, AI automation RTP",
    areaServed: "Research Triangle Park, North Carolina",
    addressLocality: "Durham",
    ogImage: "assets/og-rtp.png",
    privacyEmail: "wmichelin+rtp@gmail.com",
  },
};

window.SITE_CONFIG_DEFAULT = window.SITE_CONFIG["ncartificialintelligence.com"];
window.ALIASES = { nc: "ncartificialintelligence.com", cary: "caryncai.com", rtp: "rtpaisolutions.com" };

window.resolveSiteConfig = function () {
  var override = (new URLSearchParams(window.location.search).get("site") || "").toLowerCase();
  var host = window.location.hostname.replace(/^www\./, "").toLowerCase();
  var key = window.ALIASES[override] || override;
  if (Object.hasOwn(window.SITE_CONFIG, key)) return window.SITE_CONFIG[key];
  return window.SITE_CONFIG[host] || window.SITE_CONFIG_DEFAULT;
};

var site = window.resolveSiteConfig();
document.documentElement.dataset.theme = site.theme;
document.querySelector('meta[name="theme-color"]').content = site.themeColor;
