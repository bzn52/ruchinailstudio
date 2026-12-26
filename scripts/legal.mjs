// Builds the Privacy Policy, Terms and Cancellations/Refunds pages as plain HTML.
// All business details come from src/config.js, so there is nothing to keep in sync by hand.
// These are drafts for the business owner to read and confirm. They are not legal advice.

import { SERVICE_PAGES } from "../src/service-pages.js";

export const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export const LEGAL_PAGES = [
  { slug: "privacy", nav: "Privacy Policy" },
  { slug: "terms", nav: "Terms" },
  { slug: "refunds", nav: "Cancellations & Refunds" },
];
export const LEGAL_PATHS = LEGAL_PAGES.map((p) => p.slug);

export const a = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;

function content(c) {
  const name = esc(c.BUSINESS_NAME);
  const legalName =
    c.LEGAL_NAME && c.LEGAL_NAME !== c.BUSINESS_NAME ? c.LEGAL_NAME : "";
  const operator = legalName ? `, operated by ${esc(legalName)}` : "";
  const wa = a(`https://wa.me/${c.WHATSAPP_NUMBER}`, "WhatsApp");
  const phone = a(`tel:${c.PHONE.replace(/[^+\d]/g, "")}`, c.PHONE);
  const reach = `${wa} or by phone on ${phone}`;
  const analytics = /^G-/i.test(c.GA_MEASUREMENT_ID || "");
  const hours = c.CANCELLATION_NOTICE_HOURS;

  const privacy = {
    title: "Privacy Policy",
    description: `How ${c.BUSINESS_NAME} handles your information: bookings, cookies and analytics.`,
    sections: [
      {
        h: "Who we are",
        html: [
          `<p>${name}${operator} is a nail studio at ${esc(c.ADDRESS)}, ${esc(c.ADDRESS_PARTS.country)}. This policy explains what information we collect through this website and how we use it.</p>`,
          `<p>You can contact us on ${reach}.</p>`,
        ],
      },
      {
        h: "What we collect and why",
        html: [
          `<ul>
            <li><strong>Booking details.</strong> In the booking form you choose a service, a date and a time. You can also add your name and notes. The website does not store these and does not send them to us. It opens WhatsApp on your device with a ready-made message. We only receive it if you press send in WhatsApp.</li>
            <li><strong>Your WhatsApp details.</strong> When you message us, WhatsApp shows us your phone number and profile name.</li>
            ${analytics ? `<li><strong>Analytics, only if you accept cookies.</strong> Pages visited, links clicked (WhatsApp, call, Instagram, directions, Book), the service chosen when the booking form is used, your device and browser type, and your approximate location. We never send your name or notes to Google Analytics.</li>` : ""}
            <li><strong>Technical logs.</strong> Our hosting provider, Cloudflare, records standard technical data such as your IP address and browser when you load the site.</li>
          </ul>`,
        ],
      },
      {
        h: "How we use it",
        html: [
          `<p>We use your booking details to confirm and manage your appointment. ${analytics ? "We use analytics to understand how the site is used and to improve it. " : ""}We do not sell your information and we do not run advertising on this site.</p>`,
        ],
      },
      {
        h: "Where your booking details are kept",
        html: [
          `<p>We keep booking details only in our WhatsApp chats. We do not copy them into other systems. We keep them for as long as the chat exists. You can ask us to delete your details at any time.</p>`,
        ],
      },
      {
        h: "Cookies and storage",
        id: "cookies",
        html: analytics
          ? [
              `<p>We use Google Analytics, a service of Google, but only if you press Accept on the cookie notice. If you press Decline, or do not answer, no analytics cookies are set and no analytics data is sent.</p>`,
              `<ul>
                <li><code>_ga</code> and <code>_ga_</code> followed by our measurement ID: set by Google Analytics to tell visitors apart. Google's default lifetime is up to two years.</li>
                <li><code>rns-consent</code>: saved in your browser's local storage to remember your cookie choice.</li>
                <li><code>rns-intro-seen</code>: saved in your browser's session storage so the opening animation plays once per visit.</li>
              </ul>`,
              `<p>You can change your choice at any time in ${a("/#cookie-settings", "Cookie settings")}. Declining after you accepted removes the analytics cookies.</p>`,
            ]
          : [
              `<p>This site does not use analytics or tracking cookies. It saves one small item in your browser's session storage (<code>rns-intro-seen</code>) so the opening animation plays once per visit.</p>`,
            ],
      },
      {
        h: "Other services on this site",
        html: [
          `<ul>
            <li><strong>Google Maps.</strong> The map in the Contact section loads only when you press Show map. Google may then set cookies and receive your IP address. You can use the Open in Google Maps link instead.</li>
            <li><strong>Google Fonts.</strong> The site's fonts are loaded from Google, so Google receives your IP address when a page loads.</li>
            <li><strong>WhatsApp and Instagram.</strong> Links to these services take you to their apps or sites, where their own policies apply.</li>
            <li><strong>Cloudflare.</strong> Hosts and delivers this website.</li>
          </ul>`,
        ],
      },
      {
        h: "Your choices",
        html: [
          `<p>You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Message us on ${reach}. We will reply as soon as we can.</p>`,
        ],
      },
      {
        h: "Changes to this policy",
        html: [
          `<p>We may update this policy. The date at the top of the page shows the latest version.</p>`,
        ],
      },
    ],
  };

  const terms = {
    title: "Terms and Conditions",
    description: `Terms for using the ${c.BUSINESS_NAME} website and booking appointments.`,
    sections: [
      {
        h: "About these terms",
        html: [
          `<p>These terms apply when you use this website and book an appointment with ${name}${operator}, at ${esc(c.ADDRESS)}. By using the site you agree to them.</p>`,
        ],
      },
      {
        h: "Booking an appointment",
        html: [
          `<p>The booking form creates a WhatsApp message asking for an appointment. It is a request, not a confirmed booking. Your appointment is confirmed when we reply to you on WhatsApp. We may suggest a different time if the one you picked is not available.</p>`,
        ],
      },
      {
        h: "Prices and opening hours",
        html: [
          `<p>Prices on this site are in Nepali rupees. For nail art and stones, the price depends on the design and the type of stone. We may change prices and opening hours. The current ones are shown on this site.</p>`,
        ],
      },
      {
        h: "Payment",
        html: [
          `<p>You pay at the studio. Nothing is charged online through this website.</p>`,
        ],
      },
      {
        h: "Cancelling and rescheduling",
        html: [
          `<p>Please give us at least ${hours} hours' notice by message on ${wa}, so we can offer your time to someone else. See ${a("/refunds/", "Cancellations and Refunds")} for more.</p>`,
        ],
      },
      {
        h: "If you are not happy",
        html: [
          `<p>Tell us as soon as you can by message on ${wa}. We look at each case on its own. See ${a("/refunds/", "Cancellations and Refunds")}.</p>`,
        ],
      },
      {
        h: "Photos and content",
        html: [
          `<p>The photos, text and design of this site belong to ${name}. Please do not copy or reuse them without our permission.</p>`,
        ],
      },
      {
        h: "Links to other sites",
        html: [
          `<p>This site links to WhatsApp, Instagram and Google Maps. We are not responsible for those services. Their own terms apply.</p>`,
        ],
      },
      {
        h: "Our responsibility",
        html: [
          `<p>We try to keep this site accurate and working, but we cannot promise it will always be free of errors. To the extent the law allows, we are not responsible for any loss caused by using the site. Nothing in these terms limits your rights under the law.</p>`,
        ],
      },
      {
        h: "Changes and governing law",
        html: [
          `<p>We may update these terms. The date at the top of the page shows the latest version. These terms are governed by the laws of ${esc(c.ADDRESS_PARTS.country)}.</p>`,
        ],
      },
      { h: "Contact", html: [`<p>You can contact us on ${reach}.</p>`] },
    ],
  };

  const refunds = {
    title: "Cancellations and Refunds",
    description: `How cancellations, rescheduling and problems are handled at ${c.BUSINESS_NAME}.`,
    sections: [
      {
        h: "Payment",
        html: [
          `<p>You pay at the studio after your service. Nothing is paid or charged online through this website, so there is nothing to refund online.</p>`,
        ],
      },
      {
        h: "Cancelling or rescheduling",
        html: [
          `<p>Please give us at least ${hours} hours' notice. Message us on ${wa} or call ${phone}. This lets us offer your time to someone else.</p>`,
        ],
      },
      {
        h: "If you are not happy with your nails",
        html: [
          `<p>Message us on ${wa} as soon as you can and tell us what the problem is. We look at each case on its own and reply to you there.</p>`,
        ],
      },
      {
        h: "Your rights",
        html: [
          `<p>Nothing on this page limits any rights you have under the law.</p>`,
        ],
      },
    ],
  };

  return { privacy, terms, refunds };
}

export const CSS = `
:root{color-scheme:dark}*{box-sizing:border-box}
html{background:#300206;color:#f0ddcb;-webkit-text-size-adjust:100%}
body{margin:0;font-family:Jost,system-ui,sans-serif;font-weight:300;font-size:1.05rem;line-height:1.75}
a{color:#f0ddcb;text-underline-offset:3px}
a:focus-visible{outline:2px solid #f0ddcb;outline-offset:3px;border-radius:2px}
header,main,footer{max-width:46rem;margin:0 auto;padding-left:1.25rem;padding-right:1.25rem}
header{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding-top:1.25rem;padding-bottom:1.25rem;border-bottom:1px solid rgba(240,221,203,.15)}
header img{height:3.25rem;width:auto;display:block}
h1,h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;line-height:1.1}
h1{font-size:clamp(2.4rem,7vw,3.6rem);margin:2.5rem 0 .5rem}
h2{font-size:1.75rem;margin:2.5rem 0 .75rem}
.updated{opacity:.8;font-size:.9rem;margin:0 0 1.5rem}
ul{padding-left:1.25rem}li{margin:.5rem 0}
code{font-size:.9em;background:rgba(240,221,203,.1);padding:.1em .35em;border-radius:4px}
footer{margin-top:4rem;padding-top:1.5rem;padding-bottom:3rem;border-top:1px solid rgba(240,221,203,.15);font-size:.9rem}
footer nav a{display:inline-block;margin:0 1.25rem .25rem 0;padding:.25rem 0}
.skip{position:absolute;left:-999px;top:0}.skip:focus{left:1rem;top:1rem;background:#f0ddcb;color:#300206;padding:.5rem 1rem;border-radius:999px;z-index:10}
.btn{display:inline-block;background:#f0ddcb;color:#300206;text-decoration:none;font-weight:500;letter-spacing:.12em;text-transform:uppercase;font-size:.8rem;padding:.85rem 1.5rem;border-radius:999px;border:1px solid #f0ddcb;margin:0 .75rem .75rem 0}
.btn.ghost{background:transparent;color:#f0ddcb}.btn:focus-visible{outline:2px solid #f0ddcb;outline-offset:3px}
.lead{font-size:1.2rem}.note{opacity:.8;font-size:.9rem}.crumbs{font-size:.9rem;opacity:.85;margin:2rem 0 0}
table{width:100%;border-collapse:collapse;margin:1rem 0}th,td{text-align:left;padding:.75rem .5rem;border-bottom:1px solid rgba(240,221,203,.15);vertical-align:top}
th{font-weight:400;opacity:.85;font-size:.8rem;letter-spacing:.1em;text-transform:uppercase}td.price{white-space:nowrap}
details{border-bottom:1px solid rgba(240,221,203,.15);padding:.9rem 0}summary{cursor:pointer;font-family:'Cormorant Garamond',Georgia,serif;font-size:1.35rem;font-weight:500;line-height:1.3}
details p{margin:.75rem 0 .25rem}footer nav{margin-bottom:.5rem}
`.replace(/\n/g, "");

/** Shared page shell (head, header, footer). `mainHtml` is the page content. */
export function layout(
  c,
  {
    path,
    title,
    description,
    mainHtml,
    headExtra = "",
    robots = "index, follow",
  },
) {
  const url = `${c.SITE_URL}/${path}/`;
  const legalNav = LEGAL_PAGES.map((p) => a(`/${p.slug}/`, p.nav)).join("");
  const serviceNav = SERVICE_PAGES.map((p) => a(`/${p.slug}/`, p.label)).join(
    "",
  );
  const cookieLink = /^G-/i.test(c.GA_MEASUREMENT_ID || "")
    ? a("/#cookie-settings", "Cookie settings")
    : "";
  const details = [
    esc(c.BUSINESS_NAME),
    c.LEGAL_NAME && c.LEGAL_NAME !== c.BUSINESS_NAME && esc(c.LEGAL_NAME),
    esc(c.ADDRESS),
    c.PAN_NUMBER && `PAN ${esc(c.PAN_NUMBER)}`,
  ]
    .filter(Boolean)
    .join(" | ");
  const fonts =
    "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&family=Jost:wght@300;400;500&display=swap";

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="dark" />
<title>${esc(title)} | ${esc(c.BUSINESS_NAME)}</title>
<meta name="description" content="${esc(description)}" />
<meta name="robots" content="${robots}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${esc(c.BUSINESS_NAME)}" />
<meta property="og:title" content="${esc(title)} | ${esc(c.BUSINESS_NAME)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${c.SITE_URL}/og-image.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<style>${CSS}</style>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="${fonts}" media="print" onload="this.media='all'" />
<noscript><link rel="stylesheet" href="${fonts}" /></noscript>
${headExtra}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
<a href="/" aria-label="${esc(c.BUSINESS_NAME)}, home"><img src="/logo-320.webp" srcset="/logo-160.webp 160w, /logo-320.webp 320w, /logo-640.webp 640w" sizes="60px" alt="${esc(c.BUSINESS_NAME)} logo" width="640" height="560" /></a>
<a href="/">Back to the website</a>
</header>
<main id="main">
${mainHtml}
</main>
<footer>
<nav aria-label="Services">${serviceNav}</nav>
<nav aria-label="Legal">${legalNav}${cookieLink}</nav>
<p>${details}</p>
</footer>
</body>
</html>
`;
}

function render(c, slug, page) {
  const sections = page.sections
    .map(
      (s) =>
        `<section${s.id ? ` id="${s.id}"` : ""}><h2>${esc(s.h)}</h2>${s.html.join("")}</section>`,
    )
    .join("\n");
  const mainHtml = `<h1>${esc(page.title)}</h1>
<p class="updated">Last updated: ${esc(c.LEGAL_UPDATED)}</p>
${sections}`;
  return layout(c, {
    path: slug,
    title: page.title,
    description: page.description,
    mainHtml,
  });
}

/** → [{ slug, html }] for every legal page */
export function buildLegalHtml(c) {
  const pages = content(c);
  return LEGAL_PAGES.map((p) => ({
    slug: p.slug,
    html: render(c, p.slug, pages[p.slug]),
  }));
}

/** The page shown for addresses that do not exist (served with a real 404 status by the host). */
export function build404Html(c) {
  const links = [
    a("/", `${c.BUSINESS_NAME}, home`),
    ...SERVICE_PAGES.map((p) => a(`/${p.slug}/`, p.label)),
  ]
    .map((l) => `<li>${l}</li>`)
    .join("");
  const mainHtml = `<h1>Page not found</h1>
<p class="lead">We could not find that page. It may have moved, or the address may be typed wrong.</p>
<p><a class="btn" href="/">Go to the home page</a></p>
<p>Or try one of these:</p>
<ul>${links}</ul>`;
  return layout(c, {
    path: "404",
    title: "Page not found",
    description: `This page does not exist. Visit the ${c.BUSINESS_NAME} home page.`,
    mainHtml,
    robots: "noindex, follow",
  });
}
