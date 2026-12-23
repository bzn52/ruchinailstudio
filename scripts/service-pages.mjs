// Builds the service landing pages (nail extensions, gel nails, nail art) as plain HTML.
// Prices, hours, address and the services themselves come from src/config.js, so the pages
// can never disagree with the rest of the site. The explanations are general information
// about each service and make no claims about the studio beyond what the config says.
import { layout, esc, a } from "./legal.mjs";
import { SERVICE_PAGES } from "../src/service-pages.js";

const money = (n) => `Rs. ${n.toLocaleString("en-US")}`;
const nums = (price) =>
  String(price).replace(/,/g, "").match(/\d+/g)?.map(Number) ?? [];
const minPrice = (items) => Math.min(...items.flatMap((i) => nums(i.price)));
const priceText = (i) => `${i.price}${i.unit ? ` ${i.unit}` : ""}`;
const item = (c, name) =>
  c.SERVICE_CATEGORIES.flatMap((k) => k.items).find((i) => i.name === name);
const category = (c, title) =>
  c.SERVICE_CATEGORIES.find((k) => k.title === title)?.items ?? [];
const hoursText = (c) =>
  c.OPENING_HOURS.map((h) => `${h.days}, ${h.time}`).join("; ");
const link = (slug) => SERVICE_PAGES.find((p) => p.slug === slug);

const table = (items) =>
  `<table><thead><tr><th scope="col">Service</th><th scope="col">Price</th></tr></thead><tbody>${items
    .map(
      (i) =>
        `<tr><td>${esc(i.name)}${i.note ? `<br /><span class="note">${esc(i.note)}</span>` : ""}</td><td class="price">${esc(priceText(i))}</td></tr>`,
    )
    .join("")}</tbody></table>`;

const ul = (rows) =>
  `<ul>${rows
    .filter(Boolean)
    .map((r) => `<li>${r}</li>`)
    .join("")}</ul>`;

function offerOf(i) {
  const n = nums(i.price);
  const o = {
    "@type": "Offer",
    priceCurrency: "NPR",
    itemOffered: { "@type": "Service", name: i.name },
  };
  if (n.length === 1) o.price = String(n[0]);
  else if (n.length > 1)
    o.priceSpecification = {
      "@type": "PriceSpecification",
      priceCurrency: "NPR",
      minPrice: Math.min(...n),
      maxPrice: Math.max(...n),
    };
  return o;
}

/** Page definitions. Each returns { slug, h1, description, serviceType, items, lead, sections, faqs }. */
function definitions(c) {
  const name = esc(c.BUSINESS_NAME);
  const { area, city, landmark } = c.ADDRESS_PARTS;
  const wa = (msg) =>
    `https://wa.me/${c.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  const hours = esc(hoursText(c));
  const home = `<a href="/">${name}, nail studio in ${esc(city)}</a>`;
  const cta = (what) =>
    `<p><a class="btn" href="${esc(wa(`Hello ${c.BUSINESS_NAME}! I'd like to book ${what}.`))}">Book on WhatsApp</a><a class="btn ghost" href="/#booking">Use the booking form</a></p>`;
  const bookSection = (what) => ({
    h: "How to book",
    html: [
      `<p>Send us a message on WhatsApp or use the booking form on our home page. We reply on WhatsApp to confirm your appointment.</p>`,
      ul([
        `We are open ${hours}.`,
        `Find us at ${esc(c.ADDRESS)}, ${esc(c.ADDRESS_PARTS.country)}.`,
        `You pay at the studio after your service. Nothing is charged online.`,
        `Please give at least ${c.CANCELLATION_NOTICE_HOURS} hours' notice if you need to cancel or reschedule.`,
      ]),
      cta(what),
    ],
  });
  const related = (current) => ({
    h: `More from ${c.BUSINESS_NAME}`,
    html: [
      ul([
        ...SERVICE_PAGES.filter((p) => p.slug !== current).map((p) =>
          a(`/${p.slug}/`, p.label),
        ),
        home,
      ]),
    ],
  });
  const whereFaq = {
    q: `Where is ${c.BUSINESS_NAME} in Kathmandu?`,
    a: `${c.BUSINESS_NAME} is in ${area}, ${city}, ${landmark}. We are open ${hoursText(c)}.`,
  };
  const bookFaq = {
    q: "How do I book an appointment?",
    a: `Message us on WhatsApp or use the booking form on our home page. We reply on WhatsApp to confirm your appointment. You can also call ${c.PHONE}.`,
  };

  // ── Nail extensions ───────────────────────────────────────────
  const ext = category(c, "Nail Extension");
  const refillItems = category(c, "Refills & Removal");
  const extPrices = ext.map((i) => `${i.name} ${priceText(i)}`).join(", ");
  const extension = {
    slug: "nail-extensions-kathmandu",
    h1: "Nail Extensions in Kathmandu",
    serviceType: "Nail extensions",
    items: [...ext, ...refillItems],
    description: ext.length
      ? `Gel nail extensions and gel overlay in ${area}, ${city}. Prices from ${money(minPrice(ext))}. Book ${c.BUSINESS_NAME} on WhatsApp.`
      : `Gel nail extensions in ${area}, ${city}. Book ${c.BUSINESS_NAME} on WhatsApp.`,
    lead: [
      `<p class="lead">${name} is a nail studio in ${esc(city)}, in ${esc(area)}, ${esc(landmark)}. If you are looking for nail extensions in ${esc(city)}, we offer gel extensions for added length, and gel overlay on natural nails if you want to keep your own length.</p>`,
      `<p>See the prices below, then book on WhatsApp or use the booking form on our home page.</p>`,
      cta("nail extensions"),
    ],
    sections: [
      {
        h: "Nail extension prices",
        html: [
          table(ext),
          refillItems.length
            ? `<p>To keep your nails neat we also offer ${refillItems.map((i) => `${esc(i.name.toLowerCase())} (${esc(priceText(i))})`).join(" and ")}.</p>`
            : "",
          link("nail-art-kathmandu")
            ? `<p class="note">Nail art, stones and cat eye are priced separately. See ${a(`/${link("nail-art-kathmandu").slug}/`, link("nail-art-kathmandu").label.toLowerCase())}.</p>`
            : "",
        ],
      },
      {
        h: "Gel extension or gel overlay?",
        html: [
          `<p>A <strong>gel extension</strong> adds length to your nails. A <strong>gel overlay on natural nail</strong> puts a layer of gel on top of your own nail to add strength and colour, without adding length.</p>`,
          `<p>Not sure which one you want? Tell us in the notes of the booking form, or ask us on WhatsApp.</p>`,
        ],
      },
      {
        h: "Before your appointment",
        html: [
          ul([
            "Tell us the shape and length you want in the notes of the booking form.",
            "Think about whether you want nail art or stones. They are added to your nails and priced separately.",
            `Choose a time within our opening hours: ${hours}.`,
          ]),
        ],
      },
      {
        h: "Looking after your nail extensions",
        html: [
          ul([
            "Do not use your nails as tools to open or scrape things.",
            "Do not pick or peel the gel. Book a removal instead, so your natural nails are not damaged.",
            item(c, "Gel Refill")
              ? `Book a refill when your nails have grown out. A gel refill is ${esc(item(c, "Gel Refill").price)}.`
              : "Book a refill when your nails have grown out.",
          ]),
          `<p class="note">This is general advice. Ask us if you are not sure.</p>`,
        ],
      },
      bookSection("nail extensions"),
      related("nail-extensions-kathmandu"),
    ],
    faqs: [
      {
        q: "How much do nail extensions cost in Kathmandu?",
        a: ext.length
          ? `At ${c.BUSINESS_NAME} the prices are: ${extPrices}. Prices are in Nepali rupees.`
          : `See the price list on our home page.`,
      },
      {
        q: "What is the difference between gel extensions and gel overlay?",
        a: "A gel extension adds length to your nails. A gel overlay is a layer of gel on your natural nail that adds strength and colour without adding length.",
      },
      whereFaq,
      bookFaq,
    ],
  };

  // ── Gel nails ─────────────────────────────────────────────────
  const overlay = item(c, "Gel Overlay on Natural Nail");
  const refill = item(c, "Gel Refill");
  const removal = item(c, "Removing");
  const gelItems = [overlay, refill, removal].filter(Boolean);
  const gel = {
    slug: "gel-nails-kathmandu",
    h1: "Gel Nails in Kathmandu",
    serviceType: "Gel nails",
    items: gelItems,
    description: `Gel overlay, gel refills and gel removal in ${area}, ${city}. Book ${c.BUSINESS_NAME} on WhatsApp.`,
    lead: [
      `<p class="lead">${name} offers gel nails in ${esc(city)}: gel overlay on natural nails, gel refills and gel removal. You can find us in ${esc(area)}, ${esc(landmark)}.</p>`,
      cta("gel nails"),
    ],
    sections: [
      {
        h: "Gel nail services and prices",
        html: [
          table(gelItems),
          link("nail-extensions-kathmandu") && link("nail-art-kathmandu")
            ? `<p class="note">Want extra length? See ${a(`/${link("nail-extensions-kathmandu").slug}/`, link("nail-extensions-kathmandu").label.toLowerCase())}. Want designs or stones? See ${a(`/${link("nail-art-kathmandu").slug}/`, link("nail-art-kathmandu").label.toLowerCase())}.</p>`
            : "",
        ],
      },
      {
        h: "Gel overlay on natural nails",
        html: [
          `<p>A gel overlay is a layer of gel applied on top of your own nail. It adds colour and strength without adding length, so it suits you if you like your natural nail length.</p>`,
        ],
      },
      {
        h: "Gel refills",
        html: [
          `<p>As your natural nails grow, a gap appears at the base of the nail. A gel refill fills that gap and refreshes the gel so your nails look neat again.${refill ? ` A gel refill at ${name} is ${esc(refill.price)}.` : ""}</p>`,
        ],
      },
      {
        h: "Gel removal",
        html: [
          `<p>Please do not peel or pick off gel. Peeling can damage your natural nails. We remove gel for you${removal ? ` for ${esc(removal.price)}` : ""}.</p>`,
        ],
      },
      bookSection("gel nails"),
      related("gel-nails-kathmandu"),
    ],
    faqs: [
      {
        q: "How much do gel nails cost in Kathmandu?",
        a: gelItems.length
          ? `At ${c.BUSINESS_NAME}: ${gelItems.map((i) => `${i.name} ${priceText(i)}`).join(", ")}. Prices are in Nepali rupees.`
          : "See the price list on our home page.",
      },
      {
        q: "How often should I get a gel refill?",
        a: "It depends on how fast your nails grow. Many people book a refill every few weeks, when the gap at the base of the nail starts to show. Tell us when your last appointment was and we can help you choose.",
      },
      {
        q: "Should I peel off my gel nails myself?",
        a: `No. Peeling gel can damage your natural nails. Book a removal instead${removal ? ` (${removal.price})` : ""}.`,
      },
      whereFaq,
      bookFaq,
    ],
  };

  // ── Nail art ──────────────────────────────────────────────────
  const art = category(c, "Nail Art & Design");
  const cat = item(c, "Cat Eye");
  const stones = item(c, "Stones");
  const nailArt = {
    slug: "nail-art-kathmandu",
    h1: "Nail Art in Kathmandu",
    serviceType: "Nail art",
    items: art,
    description: `Nail art designs, stones and cat eye in ${area}, ${city}. Book ${c.BUSINESS_NAME} on WhatsApp.`,
    lead: [
      `<p class="lead">${name} does nail art in ${esc(city)}: custom designs, stones and cat eye nails. We are in ${esc(area)}, ${esc(landmark)}.</p>`,
      cta("nail art"),
    ],
    sections: [
      {
        h: "Nail art prices",
        html: [
          table(art),
          `<p>Prices are per finger, per piece or per nail, as shown above, so your total depends on what you choose.</p>`,
          `<p class="note">Nail art and design prices are listed separately from the nail extension and gel services.</p>`,
        ],
      },
      {
        h: "Planning your nail art",
        html: [
          ul([
            "Describe your idea in the notes of the booking form (design ideas, length, occasion).",
            cat && cat.note
              ? `Cat eye: ${esc(cat.note.charAt(0).toLowerCase() + cat.note.slice(1))}.`
              : "",
            stones && stones.note
              ? `Stones: ${esc(stones.note.charAt(0).toLowerCase() + stones.note.slice(1))}.`
              : "",
            "Not sure what you want? Message us on WhatsApp and we can talk it through before you book.",
          ]),
        ],
      },
      {
        h: "Nail art on extensions and gel nails",
        html: [
          link("nail-extensions-kathmandu") && link("gel-nails-kathmandu")
            ? `<p>Looking for the base service first? See ${a(`/${link("nail-extensions-kathmandu").slug}/`, link("nail-extensions-kathmandu").label.toLowerCase())} or ${a(`/${link("gel-nails-kathmandu").slug}/`, link("gel-nails-kathmandu").label.toLowerCase())}.</p>`
            : "",
        ],
      },
      bookSection("nail art"),
      related("nail-art-kathmandu"),
    ],
    faqs: [
      {
        q: "How much does nail art cost in Kathmandu?",
        a: art.length
          ? `At ${c.BUSINESS_NAME}: ${art.map((i) => `${i.name} ${priceText(i)}`).join(", ")}.${art.some((i) => i.note) ? ` ${[...new Set(art.map((i) => i.note).filter(Boolean))].join(". ")}.` : ""}`
          : "See the price list on our home page.",
      },
      ...(cat
        ? [
            {
              q: "What is cat eye nail art?",
              a: `Cat eye is a gel finish with a shimmering line that seems to move as the light changes. At ${c.BUSINESS_NAME} it costs ${priceText(cat)}${cat.note ? ` and ${cat.note.charAt(0).toLowerCase() + cat.note.slice(1)}` : ""}.`,
            },
          ]
        : []),
      whereFaq,
      bookFaq,
    ],
  };

  return [extension, gel, nailArt];
}

function renderPage(c, p) {
  const url = `${c.SITE_URL}/${p.slug}/`;
  const faqHtml = p.faqs
    .map(
      (f) =>
        `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`,
    )
    .join("\n");
  const sections = p.sections
    .map((s) => `<section><h2>${esc(s.h)}</h2>${s.html.join("")}</section>`)
    .join("\n");
  const mainHtml = `<p class="crumbs"><a href="/">Home</a> / ${esc(p.h1)}</p>
<h1>${esc(p.h1)}</h1>
${p.lead.join("\n")}
${sections}
<section><h2>Frequently asked questions</h2>
${faqHtml}
</section>`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: p.h1,
        serviceType: p.serviceType,
        description: p.description,
        url,
        provider: { "@id": `${c.SITE_URL}/#business` },
        areaServed: { "@type": "City", name: c.ADDRESS_PARTS.city },
        offers: p.items.map(offerOf),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${c.SITE_URL}/`,
          },
          { "@type": "ListItem", position: 2, name: p.h1, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  const headExtra = `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2).replace(/</g, "\\u003c")}\n</script>`;
  return layout(c, {
    path: p.slug,
    title: p.h1,
    description: p.description,
    mainHtml,
    headExtra,
  });
}

/** → [{ slug, html }] for every service landing page */
export function buildServicePages(c) {
  return definitions(c).map((p) => ({ slug: p.slug, html: renderPage(c, p) }));
}
