// Demo knowledge base for the fictional brand "Lumen Bikes" (concept data, not a real company).

export const TPL_DOCS: { id: number; title: string; source_type: string; content: string }[] = [
  {
    id: 1,
    title: "Shipping & delivery",
    source_type: "text",
    content: `We ship to the United States, Canada, the United Kingdom and every EU country. Orders placed before 2 pm (local warehouse time) on a business day leave the warehouse the same day.

Standard shipping is free on all e-bikes. Accessories ship free on orders over $75; below that, standard accessory shipping costs $6.90.

Delivery times: United States and Canada 3 to 6 business days. United Kingdom and EU 4 to 8 business days. Express shipping (1 to 3 business days) is available for $49 on e-bikes and $14 on accessories.

E-bikes arrive 90% assembled in a recyclable box. You only need to attach the handlebar, pedals and front wheel. A multi-tool is included and assembly takes about 20 minutes.

Customs and import duties for UK and EU deliveries are already included in the price you pay at checkout. There are no extra fees on delivery.`,
  },
  {
    id: 2,
    title: "Order tracking & changes",
    source_type: "faq",
    content: `How do I track my order? As soon as your order ships you receive an email with a tracking link. You can also enter your order number and email on the Track Order page.

Can I change or cancel my order? You can change the colour, size or shipping address, or cancel completely, for free until the order ships. After it ships, the order can no longer be changed, but you can return it under our 30-day return policy.

My tracking has not updated for several days. Carriers sometimes only scan the parcel at the final depot. If there has been no update for 5 business days, contact us and we will open an investigation with the carrier and send a replacement if the parcel is lost.

My order arrived damaged. Take photos of the box and the damage within 48 hours of delivery and send them to us. We will ship replacement parts or a new bike at no cost.`,
  },
  {
    id: 3,
    title: "Returns, refunds & warranty",
    source_type: "text",
    content: `You can return any e-bike or accessory within 30 days of delivery for a full refund. The bike must have fewer than 50 miles (80 km) on the odometer and no damage. Return shipping is free: we send a prepaid label and a pickup box.

Refunds are issued to the original payment method within 5 business days after the warehouse inspects the return. Your bank may take a few extra days to show the money.

Warranty: the frame is covered for 5 years. The motor, battery and display are covered for 2 years. Wear parts such as tyres, brake pads, chains and grips are not covered by the warranty.

To make a warranty claim, send your order number, a short description and a photo or video of the problem. Most claims are approved within 2 business days and parts ship for free.`,
  },
  {
    id: 4,
    title: "Battery, charging & range",
    source_type: "faq",
    content: `How long does a full charge take? The 500 Wh battery charges from empty to full in about 4.5 hours with the included 4 A charger. It reaches 80% in about 3 hours.

What range can I expect? Between 40 and 80 miles (65 to 130 km) per charge. Range depends on assist level, rider weight, hills, tyre pressure and temperature. Eco mode gives the longest range.

How should I store the battery in winter? Store it indoors between 10 and 20 °C at a 50 to 70% charge. Top it up every 2 months. Do not charge a battery that is below 0 °C; let it warm up to room temperature first.

Can I buy a second battery? Yes. Spare 500 Wh batteries cost $449 and a range-extender 250 Wh battery costs $279. They are compatible with every Lumen model built from 2023 onward.

Can I take the battery on a plane? No. Airlines do not allow e-bike batteries above 160 Wh in the cabin or in checked luggage.`,
  },
  {
    id: 5,
    title: "Sizing & models",
    source_type: "text",
    content: `Lumen City: an upright commuter with a step-through frame, integrated lights, rack and fenders. Sizes S (riders 4'11" to 5'5" / 150 to 165 cm) and M (5'5" to 6'3" / 165 to 190 cm). Price $1,890.

Lumen Trail: a hardtail with 120 mm front suspension and wider tyres for gravel and forest paths. Sizes S, M and L (up to 6'6" / 198 cm). Price $2,390.

Lumen Fold: a folding e-bike for apartments and trains. One size fits riders 5'0" to 6'2" (152 to 188 cm). Folded size 33 x 28 x 15 inches. Price $1,590.

All models have a 250 W motor in the EU and UK, limited to 25 km/h assistance, and a 500 W motor in the US and Canada with assistance up to 20 mph (Class 1 and 2). The maximum rider weight is 300 lb (136 kg) including cargo.

Not sure about your size? Book a free 15-minute video fitting from the product page.`,
  },
  {
    id: 6,
    title: "Payments & financing",
    source_type: "faq",
    content: `Which payment methods do you accept? Visa, Mastercard, American Express, PayPal, Apple Pay and Google Pay. In the EU we also accept iDEAL, Bancontact and SEPA bank transfer.

Do you offer financing? Yes, in the US and UK you can pay in 12 or 24 monthly instalments with 0% APR, subject to approval. In the EU you can pay in 3 interest-free instalments.

Is there a student or employee discount? Students receive 10% off accessories with a verified student email. We also partner with cycle-to-work schemes in the UK and Germany; ask your employer for their scheme code.

Do you price match? We do not price match, but if we lower the price of your bike within 14 days of purchase, we refund the difference automatically.`,
  },
];

type Msg = [role: "customer" | "bot" | "agent", text: string];
export const TPL_CONVERSATIONS: {
  topic?: string; name: string; email: string; channel: string; status: string; csat: number | null;
  resolved_by: string | null; daysAgo: number; msgs: Msg[];
}[] = [
  { topic: "Battery, charging & range", name: "Emma Clarke", email: "emma.c@example.com", channel: "widget", status: "resolved", csat: 5, resolved_by: "bot", daysAgo: 0.2,
    msgs: [["customer", "How long does it take to charge the battery?"], ["bot", "A full charge takes about 4.5 hours with the included 4 A charger, and you reach 80% in about 3 hours."]] },
  { name: "Lukas Weber", email: "lukas.w@example.com", channel: "widget", status: "needs_human", csat: null, resolved_by: null, daysAgo: 0.05,
    msgs: [["customer", "My display shows error E07 after the update, what do I do?"], ["bot", "I couldn't find a confirmed answer to that in our help docs, so I'm passing you to a teammate. Someone will reply here shortly."]] },
  { topic: "Order tracking & changes", name: "Sofia Romano", email: "sofia.r@example.com", channel: "email", status: "human", csat: null, resolved_by: null, daysAgo: 0.4,
    msgs: [["customer", "I want to cancel my order #LB-20418, it hasn't shipped yet."], ["bot", "You can cancel for free until the order ships. I'm handing this to a teammate so they can cancel it for you."], ["agent", "Hi Sofia, I've cancelled order LB-20418. Your refund is on its way and should appear within 5 business days."]] },
  { topic: "Shipping & delivery", name: "James Patel", email: "j.patel@example.com", channel: "widget", status: "resolved", csat: 4, resolved_by: "bot", daysAgo: 1.1,
    msgs: [["customer", "Do you ship to Canada?"], ["bot", "Yes, we ship to Canada. Delivery takes 3 to 6 business days and standard shipping is free on all e-bikes."]] },
  { topic: "Sizing & models", name: "Chloé Martin", email: "chloe.m@example.com", channel: "widget", status: "resolved", csat: 5, resolved_by: "bot", daysAgo: 1.6,
    msgs: [["customer", "I'm 160 cm, which size of the City should I get?"], ["bot", "At 160 cm the Lumen City in size S is the right fit (it covers riders from 150 to 165 cm)."]] },
  { topic: "Order tracking & changes", name: "Noah Fischer", email: "noah.f@example.com", channel: "email", status: "resolved", csat: 3, resolved_by: "agent", daysAgo: 2.3,
    msgs: [["customer", "My box arrived with a dent and the fender is bent."], ["bot", "Sorry about that! Please send photos of the box and the damage within 48 hours of delivery. I'm looping in a teammate."], ["agent", "Thanks for the photos Noah. A new fender ships today, tracking to follow."]] },
  { topic: "Returns, refunds & warranty", name: "Ava Thompson", email: "ava.t@example.com", channel: "widget", status: "resolved", csat: 5, resolved_by: "bot", daysAgo: 3.2,
    msgs: [["customer", "What's the warranty on the motor?"], ["bot", "The motor, battery and display are covered for 2 years, and the frame for 5 years."]] },
  { topic: "Payments & financing", name: "Mateo García", email: "mateo.g@example.com", channel: "widget", status: "resolved", csat: 4, resolved_by: "bot", daysAgo: 4.5,
    msgs: [["customer", "Can I pay in instalments in Spain?"], ["bot", "In the EU you can pay in 3 interest-free instalments at checkout."]] },
  { topic: "Order tracking & changes", name: "Olivia Brown", email: "olivia.b@example.com", channel: "widget", status: "resolved", csat: 2, resolved_by: "agent", daysAgo: 5.4,
    msgs: [["customer", "Tracking hasn't moved in 6 days."], ["bot", "If there's been no update for 5 business days we open an investigation with the carrier. Passing you to a teammate now."], ["agent", "Investigation opened with the carrier. If it isn't found in 48h we'll ship a replacement."]] },
  { topic: "Battery, charging & range", name: "Henrik Larsen", email: "henrik.l@example.com", channel: "widget", status: "resolved", csat: 5, resolved_by: "bot", daysAgo: 6.3,
    msgs: [["customer", "Is a spare battery compatible with my 2023 Trail?"], ["bot", "Yes. Spare 500 Wh batteries ($449) and the 250 Wh range-extender ($279) fit every Lumen model built from 2023 onward."]] },
  { topic: "Returns, refunds & warranty", name: "Grace Kim", email: "grace.k@example.com", channel: "widget", status: "resolved", csat: 5, resolved_by: "bot", daysAgo: 8.1,
    msgs: [["customer", "How do I return my bike?"], ["bot", "You have 30 days from delivery. The bike needs under 50 miles on the odometer. We send a free prepaid label and pickup box."]] },
  { topic: "Shipping & delivery", name: "Tom Becker", email: "tom.b@example.com", channel: "email", status: "resolved", csat: 4, resolved_by: "bot", daysAgo: 10.2,
    msgs: [["customer", "Are import duties extra in Germany?"], ["bot", "No, customs and import duties for EU deliveries are included in the checkout price."]] },
  { topic: "Battery, charging & range", name: "Isabella Rossi", email: "isa.r@example.com", channel: "widget", status: "resolved", csat: 5, resolved_by: "bot", daysAgo: 11.7,
    msgs: [["customer", "How should I store the battery over winter?"], ["bot", "Store it indoors between 10 and 20 °C at 50 to 70% charge and top it up every 2 months."]] },
  { topic: "Payments & financing", name: "Daniel Novak", email: "dan.n@example.com", channel: "widget", status: "resolved", csat: null, resolved_by: "bot", daysAgo: 12.9,
    msgs: [["customer", "Do you offer a student discount?"], ["bot", "Students get 10% off accessories with a verified student email."]] },
];
