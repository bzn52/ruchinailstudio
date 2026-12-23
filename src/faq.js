// Questions and answers for the FAQ section and the FAQ structured data.
// Everything is built from config.js (address, hours, services, prices), so nothing is typed twice.

export function buildFaq(c) {
  const a = c.ADDRESS_PARTS;
  const hours = c.OPENING_HOURS.map((h) => `${h.days}, ${h.time}`).join("; ");
  const services = c.SERVICE_CATEGORIES.map(
    (cat) => `${cat.title} (${cat.items.map((i) => i.name).join(", ")})`,
  ).join("; ");
  const prices = c.SERVICE_CATEGORIES.flatMap((cat) => cat.items)
    .map((i) => `${i.name} ${i.price}${i.unit ? ` ${i.unit}` : ""}`)
    .join("; ");
  const notes = [
    ...new Set(
      c.SERVICE_CATEGORIES.flatMap((cat) => cat.items)
        .map((i) => i.note)
        .filter(Boolean),
    ),
  ];

  return [
    {
      q: "Where is your nail studio in Kathmandu?",
      a: `${c.BUSINESS_NAME} is a nail studio and nail salon in ${a.city}, ${a.country}. We are in ${a.area} (also written Naya Bazar), ${a.landmark}. The map and directions are in the Contact section of this page.`,
    },
    {
      q: "What are your opening hours?",
      a: `We are open ${hours}.`,
    },
    {
      q: "What nail services do you offer in Kathmandu?",
      a: `Our nail salon offers: ${services}.`,
    },
    {
      q: "How much do gel nails and nail extensions cost?",
      a: `Our prices: ${prices}.${notes.length ? ` ${notes.join(". ")}.` : ""} Prices are in Nepali rupees.`,
    },
    {
      q: "How do I book an appointment?",
      a: `Choose a service, a date and a time in the booking form on this page and send it to us on WhatsApp, or call ${c.PHONE}. We reply on WhatsApp to confirm your appointment.`,
    },
    {
      q: "Can I cancel or reschedule, and where do I pay?",
      a: `Please give at least ${c.CANCELLATION_NOTICE_HOURS} hours' notice by message on WhatsApp. You pay at the studio after your service. Nothing is charged online.`,
    },
  ];
}
