import { section, callout, steps, table, checklist } from '../../components.mjs';

const UPDATED = '2026-10-29';
const sections = [];
const add = (...args) => sections.push(section(...args));

/* ------------------------------------------------------------------ PILLAR */

add(
  'what-you-are-buying',
  'What an IPTV subscription actually includes',
  `<p>A modern subscription bundles five things, and providers rarely price them separately. Understanding each one tells you where the cheap offers are cutting corners.</p>
<ul>
  <li><strong>Live channel line-up.</strong> Usually grouped into country and genre bouquets. Depth matters more than the headline count: 18,000 channels sounds impressive until you find nine duplicates of the same feed.</li>
  <li><strong>Video on demand (VOD).</strong> A film and series library served from the same panel, with its own metadata. This is where most of the storage cost sits.</li>
  <li><strong>EPG data.</strong> The programme guide. Bad EPG is the most common complaint after buffering, and it is usually a configuration problem rather than a service problem.</li>
  <li><strong>Stream capacity.</strong> Bandwidth, transcoding and load balancing at the provider. This is the invisible cost that budget resellers skip.</li>
  <li><strong>Protocol access.</strong> M3U playlist URL, Xtream Codes API credentials, or a locked MAG/Stalker portal. Some providers restrict you to one format to keep support simple.</li>
</ul>
${callout('Why this matters', "<p>If a provider cannot tell you which protocol they support and how many simultaneous connections your plan allows, they are reselling someone else's panel. That is not automatically bad, but support quality and uptime become a lottery.</p>")}`,
);

add(
  'plan-shapes',
  'Monthly, quarterly or annual: the real maths',
  `<p>Almost every provider discounts longer terms. The discount is real, but so is the risk you take by prepaying. The table below shows what a typical ladder looks like and what the effective saving is against a monthly plan.</p>
${table(
  ['Plan length', 'Typical price', 'Effective monthly', 'Saving vs monthly'],
  [
    ['1 month', '$12 - $18', '$12 - $18', 'Baseline'],
    ['3 months', '$30 - $42', '$10 - $14', '15 - 20%'],
    ['6 months', '$50 - $70', '$8.30 - $11.70', '30 - 35%'],
    ['12 months', '$70 - $110', '$5.80 - $9.20', '45 - 55%'],
  ],
  'Indicative market pricing for a single-connection plan. Multi-screen tiers add roughly 30-60% per extra connection.',
)}
<p>The break-even is simple: an annual plan only beats four quarterly renewals if the service survives the year. Our rule is to run at least one full month of paid service, through a major live event, before converting to an annual term.</p>
${callout('The 30-day rule', '<p>If a provider pushes a 12-month plan before you have seen a single stream, treat that as a sales tactic rather than a deal. A confident operator will happily sell you one month first.</p>', 'warn')}`,
);

add(
  'connections',
  'Connections and devices: the mistake behind "it stops working when the second TV is on"',
  `<p>A <strong>connection</strong> is a simultaneous stream. A <strong>device</strong> is hardware that can hold your credentials. Those are not the same number, and confusing them is the single most common buying error.</p>
<p>With a one-connection plan you can install the app on five devices. You can only watch one at a time. Start a second stream and one of two things happens: the provider kicks the older session, or the player throws an authorisation error mid-programme.</p>
${table(
  ['Household setup', 'Connections needed', 'Notes'],
  [
    ['One TV, one viewer', '1', 'Leave room for a phone or tablet session'],
    ['Living room plus bedroom', '2', 'Two adults watching different things'],
    ['Family with children', '3 - 4', 'Kids streams are usually the extra one'],
    ['Sports bar or shared house', 'Custom', 'Ask about business terms, not consumer plans'],
  ],
)}
<p>If you need more screens later, most panels let you add a connection for a small monthly fee rather than forcing a full upgrade. Ask before you buy, because some resellers cannot modify a plan after activation.</p>
<p>The full maths, including a household worksheet, is in <a href="/iptv-subscription/multi-device/">multi-device subscriptions</a>.</p>`,
);

add(
  'resolution-claims',
  'What "4K" and "FHD" on a sales page really mean',
  `<p>Resolution labels are marketing until you check three things: source bitrate, codec and whether the stream is native or upscaled.</p>
${table(
  ['Label', 'Realistic bitrate', 'Bandwidth per stream', 'What to expect'],
  [
    ['SD', '1 - 2 Mbps', '3 Mbps', 'Legacy feeds, some regional channels'],
    ['HD / FHD', '4 - 8 Mbps', '10 Mbps', 'The realistic default for most live TV'],
    ['4K UHD', '18 - 25 Mbps', '30 Mbps', 'Selected events and VOD, not every channel'],
  ],
)}
<p>A 4K channel that spikes to 25 Mbps needs headroom. On a 100 Mbps line with three streams running, the maths gets tight fast, especially over Wi-Fi. If your device only supports H.264, a provider pushing H.265 will either fall back to a lower quality feed or refuse to play.</p>
${callout('Test, do not assume', "<p>Open the same channel on two devices and compare the stream info panel in your player. If one shows 1920x1080 at 5 Mbps and the other shows 3840x2160 at 1.8 Mbps, the second is upscaled.</p>", 'tip')}
<p>For the bitrate tables and device matrix, read <a href="/iptv-subscription/4k-premium/">4K premium subscriptions</a>.</p>`,
);

add(
  'test-protocol',
  'A seven-day test protocol before you commit',
  `<p>You cannot judge a service from a five-minute look at the channel list. This is the sequence we run, and it fits inside a trial plus a first paid month.</p>
${steps([
  ['Day 1 - Baseline', 'Install one player (IPTV Smarters Pro or TiviMate), load the credentials and note channel load time on ten channels you actually watch. Anything above four seconds is a warning sign.'],
  ['Day 2 - Peak hours', 'Test between 20:00 and 22:30 local time. This is when contention shows up. Note buffering, pixelation and audio drift.'],
  ['Day 3 - Live sport', 'Watch a full live match, not highlights. Pay attention to the last ten minutes, when everyone else is also watching.'],
  ['Day 4 - EPG and catch-up', 'Check that the guide is populated for tomorrow, and that timeshift works on at least three channels.'],
  ['Day 5 - Second screen', 'Start a second stream on another device to confirm your connection count is what you paid for.'],
  ['Day 6 - VOD', 'Open five films and five series episodes. Check subtitles, audio tracks and resume playback.'],
  ['Day 7 - Support', 'Send one technical question and time the response. This is the number you will live with for a year.'],
])}`,
);

add(
  'red-flags',
  'Red flags on IPTV sales pages',
  `<p>None of these proves a service is bad on its own. Three or more together is a pattern.</p>
${checklist(
  [
    'Channel counts above 25,000 with no way to browse the list before paying.',
    'No trial of any kind, or a "trial" that requires a 12-month purchase first.',
    'Prices far below market for a multi-connection plan (under $5/month for four screens).',
    'Support only through a Telegram channel with no ticketing or email address.',
    'No mention of the protocol, the player app or the device requirements.',
    'Payment by gift card, crypto only, or a personal bank transfer with no invoice.',
    'A domain registered less than three months ago and no company name anywhere.',
  ],
  'bad',
)}
${callout('Not a red flag', '<p>A reseller operating under a different brand than the upstream panel is normal in this market. What matters is whether the reseller discloses what they control - billing and support - and what they do not control, which is stream quality.</p>')}`,
);

add(
  'fair-price',
  'What a fair price looks like in 2026',
  `<p>Prices move, but the structure is stable. Single-connection plans cluster between $8 and $18 per month depending on VOD depth and regional bouquets. Multi-screen plans add roughly 30-60% per extra connection. Anything dramatically cheaper is usually a panel trial being resold short-term, and it will disappear.</p>
<p>The more useful question is cost per viewing hour. A $90 annual plan used for two hours a night costs about $0.12 per hour. A $40 plan that buffers through every match costs more than that in aggravation. Judge the plan by how much of it you can actually watch.</p>
<p>When you are ready to compare specific tiers, start with <a href="/iptv-subscription/plans-and-pricing/">plans and pricing</a>, then sanity-check the term length in <a href="/iptv-subscription/monthly-vs-yearly/">monthly vs yearly</a>. If billing terms are your concern, the <a href="/iptv-subscription/billing-and-refunds/">billing and refunds guide</a> covers renewals, chargebacks and cancellation.</p>`,
);


export const pillar = {
  title: 'IPTV Subscription: How to Choose a Plan That Actually Works',
  seoTitle: 'IPTV Subscription Guide: Plans, Trials & Pricing',
  navTitle: 'IPTV Subscription',
  lede: 'A practical buyer guide to IPTV subscriptions: what you are really paying for, how many connections you need, what 4K claims mean, and the seven-day test that separates a solid provider from a resold playlist.',
  metaDescription:
    'Compare IPTV subscription plans, prices, trials and connection limits. Learn how to test a provider, spot reseller red flags and pay only for the screens you use.',
  excerpt:
    'Plans, connections, 4K claims and the test protocol that tells you whether a provider is worth a year of your money.',
  primaryKeyword: 'iptv subscription',
  keywords: [
    'iptv subscription',
    'iptv subscription plans',
    'iptv subscription price',
    'best iptv subscription',
    'buy iptv subscription',
    'iptv subscription multi device',
  ],
  updated: UPDATED,
  heroImage: {
    slot: 'pillar-iptv-subscription',
    alt: 'Living room television showing an IPTV subscription dashboard with channel categories and a programme guide',
    caption: 'A subscription is only as good as the plan fit, the player behind it and the network carrying it.',
    width: 1200,
    height: 800,
  },
  intro: `<p>Most people buying an <strong>IPTV subscription</strong> for the first time compare the wrong things. They count channel logos, look for the lowest price, then wonder why the stream collapses at 9pm on a Saturday. The plan is not the product. The product is a stable stream, an accurate programme guide and enough simultaneous connections for the people in your house.</p>
<p>This pillar is the map for the whole cluster. Read it once end to end, then jump into the child guide that matches your sticking point: pricing, trials, annual billing, multi-device maths, 4K tiers or refunds.</p>`,
  keyPoints: [
    'Price per screen, not price per month, is the number that matters.',
    'A connection is a simultaneous stream, not a device you own.',
    'Real 4K needs roughly 20-25 Mbps of sustained throughput per stream.',
    'Never pay for 12 months before you have tested peak-hour playback.',
    'An M3U link and an Xtream Codes login are the same service in two formats.',
  ],
  sections,
  faqs: [
    {
      q: 'How much should an IPTV subscription cost in 2026?',
      a: 'Expect $8-$18 per month for a single connection and $20-$40 for a family plan with three or four simultaneous streams. Annual plans usually land 45-55% below the monthly rate. Prices far under $5 per month for multiple screens usually indicate a short-lived reseller panel.',
    },
    {
      q: 'How many connections do I need?',
      a: 'Count simultaneous viewers, not devices. One TV needs one connection; two adults watching different channels need two. Add one spare if someone also watches on a phone or tablet. You can install the app on unlimited devices while still respecting the connection limit.',
    },
    {
      q: 'Is a free trial really enough to judge a provider?',
      a: 'A well-run 24-hour trial is enough to test load times, peak-hour stability and EPG quality, which is what you need before paying for a month. It is not enough to judge long-term uptime, so treat month one as the real evaluation period.',
    },
    {
      q: 'Do I need a VPN with an IPTV subscription?',
      a: 'Not technically, but some ISPs throttle sustained video traffic or block specific domains. A VPN can help with throttling and privacy, at the cost of 5-15% throughput. Test without one first, then compare.',
    },
    {
      q: 'What is the difference between an M3U link and Xtream Codes?',
      a: 'Both point at the same service. M3U is a single playlist URL that a player downloads; Xtream Codes is an API login with username, password and server URL that supports EPG, VOD metadata and catch-up more cleanly. Most modern players prefer Xtream Codes.',
    },
  ],
  images: [
    {
      slot: 'subscription-plan-cards',
      alt: 'Comparison of three IPTV subscription tiers showing monthly price, connection count and included features',
      caption: 'Compare tiers on price per screen and support response time, not on channel counts.',
      width: 900,
      height: 600,
    },
    {
      slot: 'subscription-living-room',
      alt: 'Television in a living room playing a live sports channel through an IPTV subscription',
      caption: 'Peak-hour playback is the only test that matters for live sport.',
      width: 900,
      height: 600,
    },
  ],
  related: [
    '/iptv-subscription/plans-and-pricing/',
    '/iptv-subscription/free-trial/',
    '/iptv-setup/',
    '/blog/iptv-vs-cable-2026/',
  ],
  railCta: {
    title: 'Test before you commit to a year',
    copy: 'A 24-hour trial on your own network, your own device and your own Wi-Fi tells you more than any channel list.',
    href: '/iptv-subscription/free-trial/',
    label: 'How to run a proper trial',
  },
};

export const children = [];



/* --------------------------------------------------------------- CHILD 1 */

const plansPricing = {
  slug: 'plans-and-pricing',
  title: 'IPTV Subscription Plans and Pricing: What Each Tier Really Costs',
  seoTitle: 'IPTV Subscription Plans & Pricing Explained',
  navTitle: 'Plans & pricing',
  lede: 'A tier-by-tier breakdown of what you pay for, why two providers quote wildly different prices for the same channel count, and how to calculate price per screen before you buy.',
  metaDescription:
    'Understand IPTV subscription plans and pricing: single vs multi-connection tiers, hidden costs, price per screen and how to spot an underpriced reseller panel.',
  excerpt: 'Tier anatomy, hidden costs and the price-per-screen calculation that exposes bad deals.',
  primaryKeyword: 'iptv subscription plans',
  keywords: ['iptv subscription plans', 'iptv subscription price', 'iptv plans comparison', 'cheap iptv subscription'],
  updated: UPDATED,
  keyPoints: [
    'Two plans with the same channel count can differ 3x in real cost per screen.',
    'Support, EPG and VOD depth are where budget tiers cut corners.',
    'Always price a plan per simultaneous stream, not per household.',
  ],
  intro: `<p>Every IPTV price list looks similar at a glance: a monthly number, a channel count and a connection count. The differences hide in what the tier excludes. This guide breaks down the anatomy of a plan so you can compare quotes that were designed to be incomparable.</p>`,
  sections: [],
  faqs: [
    {
      q: 'Is a cheaper IPTV plan always worse?',
      a: 'No, but cheap plans remove something: support hours, VOD depth, bitrate or connection headroom. If you only watch one screen in HD and never contact support, a starter plan is rational. The problem is paying starter prices and expecting premium stability.',
    },
    {
      q: 'Why do two providers charge different prices for the same channel list?',
      a: 'They are often reselling the same upstream panel with different margins, payment costs and support levels. Comparing channel counts tells you nothing about which stream is more stable at peak time.',
    },
    {
      q: 'Should I pay extra for a 4K tier?',
      a: 'Only if your device, network and viewing habits support it. Most live channels are 1080p; 4K is concentrated in selected sports events and VOD. Test a 4K stream during your trial before paying the premium.',
    },
    {
      q: 'Can I upgrade a plan mid-term?',
      a: 'Most panels allow adding a connection or extending the term, sometimes with a small admin fee. Ask before purchase, because some resellers cannot modify an activated plan and will sell you a second subscription instead.',
    },
  ],
  images: [
    {
      slot: 'subscription-plans-pricing',
      alt: 'Table comparing IPTV subscription tiers with monthly prices and simultaneous connection counts',
      caption: 'The right comparison is cost per active screen, not the headline monthly price.',
      width: 900,
      height: 600,
    },
  ],
  related: [
    '/iptv-subscription/monthly-vs-yearly/',
    '/iptv-subscription/free-trial/',
    '/iptv-subscription/multi-device/',
  ],
};

children.push(plansPricing);

plansPricing.sections.push(
  section(
    'price-anatomy',
    'What is actually inside the monthly price',
    `<p>A provider's cost base has four parts, and each one shows up in your invoice:</p>
<ul>
  <li><strong>Panel and bandwidth.</strong> The upstream service plus the egress cost of every stream. This scales with viewing hours, which is why providers care about connection counts.</li>
  <li><strong>VOD storage and metadata.</strong> Films and series need disk, CDN capacity and scraping to keep descriptions and artwork current.</li>
  <li><strong>Support.</strong> A real ticketing desk costs more than a Telegram group. It also correlates with how long the service survives.</li>
  <li><strong>Payments and refunds.</strong> Card processing, currency conversion and chargeback risk are priced in.</li>
</ul>
<p>A $4 monthly plan cannot cover all four. One of them is missing, and it is usually support or bandwidth headroom.</p>`,
  ),
  section(
    'tiers',
    'The four tiers you will actually see',
    table(
      ['Tier', 'Typical monthly', 'Connections', 'What it suits'],
      [
        ['Starter', '$8 - $11', '1', 'Single TV, HD only, casual viewing'],
        ['Standard', '$12 - $18', '2', 'Couple, living room plus bedroom'],
        ['Family', '$20 - $32', '3 - 4', 'Households with children or flatmates'],
        ['Premium / 4K', '$28 - $45', '2 - 4', 'Sport fans and home-cinema setups'],
      ],
      'Street pricing in Q4 2026 for consumer plans. Commercial use is licensed separately.',
    ) +
      `<p>Note what is absent: no tier is defined by channel count. Any provider selling "30,000 channels" as a premium feature is using volume to avoid talking about bitrate and stability.</p>`,
  ),
  section(
    'per-screen',
    'The price-per-screen calculation',
    `<p>Divide the monthly price by the number of simultaneous streams you will genuinely use, not the number the plan allows. A $24 plan with four connections that only ever runs two streams costs $12 per active screen, worse than a $16 two-connection plan.</p>
${table(
  ['Plan', 'Monthly', 'Connections', 'Streams you use', 'Cost per used screen'],
  [
    ['A', '$11', '1', '1', '$11.00'],
    ['B', '$24', '4', '2', '$12.00'],
    ['C', '$18', '2', '2', '$9.00'],
  ],
)}
<p>Run this once before you renew and again when your household changes. It is the quickest way to spot a plan that has drifted out of fit.</p>`,
  ),
  section(
    'hidden-costs',
    'Costs that are not on the price list',
    checklist([
      'Extra connections: $3-$8 per month each when you add one later.',
      'A player licence: TiviMate Premium is around $20 per year per device family.',
      'A VPN: $3-$10 per month if your ISP throttles video or blocks domains.',
      'Hardware: a Fire TV Stick 4K or Android box if your TV app is weak.',
      'Payment fees and FX: 2-4% on foreign currency cards.',
    ]) + `<p>Add these before you compare two providers, otherwise the cheaper plan can easily become the more expensive setup.</p>`,
  ),
  section(
    'choose',
    'Five questions that settle the choice',
    `<ol>
  <li>How many screens are on at the same time in peak evening hours?</li>
  <li>Do you need 4K for sport, or is stable 1080p enough?</li>
  <li>Which devices must be supported, and do they handle H.265?</li>
  <li>Is catch-up and a populated EPG part of your routine?</li>
  <li>What happens on renewal: same price, or a jump after month one?</li>
</ol>
<p>Write the answers down. Providers design pricing pages to answer the questions they want you to ask; yours are the ones that decide whether the plan fits.</p>`,
  ),
  section(
    'renewal',
    'Renewals, discounts and the honest price',
    `<p>Introductory pricing is common. A plan advertised at $9 often renews at $14. Ask for the renewal price in writing, and check whether the annual rate applies to the first year only.</p>
<p>If a provider offers a large discount for paying 12 months up front, treat it as a credit risk rather than a bargain. The safest approach is monthly until you have watched one full month, then annual once uptime and support have proven themselves. The full break-even maths lives in <a href="/iptv-subscription/monthly-vs-yearly/">monthly vs yearly subscriptions</a>.</p>`,
  ),
);


/* --------------------------------------------------------------- CHILD 2 */

const freeTrial = {
  slug: 'free-trial',
  title: 'IPTV Free Trial: How to Test a Service Properly in 24 Hours',
  seoTitle: 'IPTV Free Trial: A 24-Hour Test Plan That Works',
  navTitle: 'Free trial test plan',
  lede: 'A trial is not a preview. It is a load test. Here is the exact 24-hour sequence we use to decide whether a provider deserves a paid month.',
  metaDescription:
    'How to use an IPTV free trial properly: what to check in 24 hours, the bandwidth and EPG tests that matter, fake trial red flags and when to walk away.',
  excerpt: 'What to check in a 24-hour IPTV trial, from load times to peak-hour bitrate.',
  primaryKeyword: 'iptv free trial',
  keywords: ['iptv free trial', 'iptv trial', 'free iptv test', 'iptv test account'],
  updated: UPDATED,
  keyPoints: [
    'Test at 21:00 local time, not at 11am when the network is empty.',
    'Measure channel load time and bitrate, not just whether the picture appears.',
    'A trial that requires a year-long purchase is not a trial.',
  ],
  intro: `<p>Most trials are handed out as a URL and a 24-hour clock. That is barely enough time to install a player, let alone judge stability, so the order of tests matters. Run them in this sequence and you will have a defensible answer by the time the clock runs out.</p>`,
  sections: [],
  faqs: [
    {
      q: 'How long should an IPTV free trial last?',
      a: '24 hours is the practical minimum because it includes one full evening peak period. Anything shorter than a few hours cannot reveal contention, and anything longer is usually a paid trial rather than a free one.',
    },
    {
      q: 'Do legit IPTV trials require a credit card?',
      a: 'Most do not. A card requirement is sometimes used to prevent abuse, but it should never auto-convert into a subscription without an explicit confirmation step.',
    },
    {
      q: 'Can I test 4K during a trial?',
      a: 'Only if the trial plan matches the 4K tier. Ask explicitly. Many trials serve the standard HD line-up, which will not tell you how the 4K feeds behave at peak time.',
    },
    {
      q: 'What internet speed do I need for a trial?',
      a: 'For HD, plan on 10 Mbps per simultaneous stream with headroom; for 4K, 30 Mbps per stream. Measure at the device rather than at the router.',
    },
  ],
  images: [
    {
      slot: 'subscription-free-trial',
      alt: 'Streaming app on a tablet showing a trial playlist with channel load times and bitrate details',
      caption: 'Note the bitrate during peak hours, not just whether the channel opens.',
      width: 900,
      height: 600,
    },
  ],
  related: [
    '/iptv-subscription/plans-and-pricing/',
    '/iptv-subscription/monthly-vs-yearly/',
    '/m3u-playlist/fix-buffering/',
  ],
};

children.push(freeTrial);


freeTrial.sections.push(
  section(
    'what-a-trial-should-include',
    'What a legitimate trial includes',
    `<p>A real trial gives you the same service a paying customer gets, for a short window. That means full channel access, EPG data, VOD and the protocol you intend to use after paying. It should not be a separate demo server with ten channels.</p>
${checklist([
  'Credentials for M3U or Xtream Codes, matching the paid plan format.',
  'At least one full evening of access, ideally 24 hours.',
  'The same channel bouquets you plan to watch after paying.',
  'No payment details required for the trial itself.',
])}`,
  ),
  section(
    'the-24-hour-plan',
    'The 24-hour test plan',
    steps([
      ['Hour 0 - Install and load', 'Install your chosen player, add the trial credentials and time how long ten channels take to appear. Anything over four seconds suggests weak load balancing.'],
      ['Hour 2 - Guide and metadata', 'Check that the EPG is populated for the next 24 hours, that channel names match the logos and that VOD artwork loads.'],
      ['Hour 6 - Off-peak playback', 'Watch ten minutes of your main channel. Note resolution and bitrate from the player info panel. This is your baseline.'],
      ['Hour 20 - Peak-hour playback', 'Repeat the same channel between 20:30 and 22:00. Compare bitrate and buffering against the baseline. This single test is the most predictive.'],
      ['Hour 21 - Multi-screen', 'Open a second stream and confirm whether your trial includes more than one connection.'],
      ['Hour 23 - Support response', 'Send a technical question with a screenshot. Measure the reply time and whether the answer is specific.'],
    ]),
  ),
  section(
    'bandwidth-checks',
    'Bandwidth: what your line can actually sustain',
    table(
      ['Stream type', 'Bitrate', 'Line needed for 2 streams', 'Notes'],
      [
        ['SD', '1 - 2 Mbps', '6 Mbps', 'Rarely a constraint'],
        ['HD 1080p', '5 - 8 Mbps', '20 Mbps', 'The realistic baseline'],
        ['4K UHD', '18 - 25 Mbps', '55 Mbps', 'Wired or Wi-Fi 6 recommended'],
      ],
    ) +
      `<p>Measure at the device, not at the router. A 500 Mbps fibre line feeding a TV over 2.4 GHz Wi-Fi can deliver 25 Mbps at the screen when the microwave is on. If your player reports buffering while a laptop speed test shows 300 Mbps, the problem is the local hop, not the provider.</p>`,
  ),
  section(
    'fake-trial-red-flags',
    'Fake trials and how to spot them',
    checklist(
      [
        'The trial requires a card and auto-converts to a paid plan without notice.',
        'The trial playlist has a different channel set from the paid one.',
        'The trial works at 2pm and fails at 9pm, then support blames your internet.',
        'No EPG in the trial because "the guide is added after purchase".',
        'The trial URL exposes a raw panel address that resolves to an unrelated domain.',
      ],
      'bad',
    ) + `<p>One of these can be an operational quirk. Two is a business model.</p>`,
  ),
  section(
    'after-the-trial',
    'Turning the trial into a decision',
    `<p>Score the trial on four criteria: peak-hour stability, load time, EPG accuracy and support response. If three of the four are good, buy one month. Do not jump to an annual plan, even with a large discount: the trial proves the service works today, not that it will work in month eleven.</p>
<p>If the trial fails, say so with evidence. Screenshots with timestamps and bitrate readings get better responses than "it does not work", and a provider that engages with that detail is worth a second trial later. If they deflect, move on and compare <a href="/iptv-subscription/plans-and-pricing/">plan pricing</a> at the next provider.</p>`,
  ),
);


/* --------------------------------------------------------------- CHILD 3 */

const monthlyYearly = {
  slug: 'monthly-vs-yearly',
  title: 'Monthly vs Yearly IPTV Subscription: The Break-Even Maths',
  seoTitle: 'Monthly vs Yearly IPTV Subscription: Break-Even',
  navTitle: 'Monthly vs yearly',
  lede: 'Annual plans are 45-55% cheaper per month and carry all of the risk. Here is the break-even calculation, the three questions that decide it, and a hybrid approach that limits exposure.',
  metaDescription:
    'Compare monthly and yearly IPTV subscriptions with real break-even maths, renewal traps, risk factors and a hybrid strategy that protects your money.',
  excerpt: 'The break-even table, renewal traps and a hybrid strategy that limits your exposure.',
  primaryKeyword: 'yearly iptv subscription',
  keywords: ['monthly iptv subscription', 'yearly iptv subscription', 'iptv annual plan', 'iptv subscription cost'],
  updated: UPDATED,
  keyPoints: [
    'An annual plan pays off after roughly 6-7 months of equivalent monthly billing.',
    'Prepaying a year is an unsecured loan to a supplier you just met.',
    'Quarterly plans are the usual sweet spot for unproven providers.',
  ],
  intro: `<p>Every IPTV provider discounts longer terms, because prepaid revenue is better than monthly churn. That does not make the discount a good deal for you. The question is how many months you need to stay before the annual plan wins, and how much you lose if the service disappears in month three.</p>`,
  sections: [],
  faqs: [
    {
      q: 'Is a yearly IPTV subscription cheaper?',
      a: 'Almost always per month, typically 45-55% less than monthly billing. Whether it is cheaper overall depends on how long the provider stays operational, which is why we recommend a trial month and a quarterly term first.',
    },
    {
      q: 'How many months until an annual plan pays off?',
      a: 'Divide the annual price by the monthly price. On typical 2026 pricing that is between 5.8 and 6.4 months. If you stay longer than that, prepaying wins.',
    },
    {
      q: 'Can I get a refund if I cancel an annual plan?',
      a: 'Policies vary and many providers offer no refunds at all. Ask before paying, pay by card so you retain chargeback rights, and get the refund terms in writing.',
    },
    {
      q: 'Do quarterly plans exist?',
      a: 'Yes, and they are usually the best compromise: 15-20% below monthly pricing with only three months of exposure.',
    },
  ],
  images: [
    {
      slot: 'subscription-monthly-yearly',
      alt: 'Chart comparing the cumulative cost of monthly, quarterly and annual IPTV subscription billing over twelve months',
      caption: 'The annual plan wins after month six, but only if the service is still running.',
      width: 900,
      height: 600,
    },
  ],
  related: [
    '/iptv-subscription/plans-and-pricing/',
    '/iptv-subscription/billing-and-refunds/',
    '/iptv-subscription/free-trial/',
  ],
};

children.push(monthlyYearly);


monthlyYearly.sections.push(
  section(
    'break-even',
    'The break-even table',
    table(
      ['Monthly price', 'Annual price', 'Break-even point', 'Saving if you stay 12 months'],
      [
        ['$12', '$70', '5.8 months', '$74'],
        ['$15', '$90', '6.0 months', '$90'],
        ['$18', '$110', '6.1 months', '$106'],
        ['$25', '$160', '6.4 months', '$140'],
      ],
      'Break-even = annual price divided by monthly price. Below that point you lose money by prepaying.',
    ) +
      `<p>In practice, add the switching cost. If you abandon an annual plan in month four, you paid six months of value for four months of service. A quarterly plan gives you most of the discount without the full-year commitment.</p>`,
  ),
  section(
    'risk',
    'What you are actually risking',
    `<p>IPTV resellers come and go. A panel can be shut down, a payment processor can drop the merchant, or a reseller can simply stop answering messages. When that happens, an annual plan has no recourse unless you paid by a method with chargeback rights.</p>
${checklist(
  [
    'Provider age under a year and domain privacy enabled.',
    'No company name on the invoice or checkout page.',
    'Support only through a chat group with no archive or ticket history.',
    'Discounts above 60% for annual payment, which usually signals a cash-flow grab.',
  ],
  'bad',
)}`,
  ),
  section(
    'when-annual-wins',
    'When the annual plan is the right call',
    `<p>Annual makes sense when three conditions are all true: you have used the service for at least one full month with stable peak-hour performance, the provider has a verifiable trading history, and the saving matters more to you than the exposure. For a $90 annual plan that saves $90 against monthly billing, most households accept the risk after a good trial month.</p>
<p>If any condition fails, buy quarterly. It captures most of the discount and caps your loss at three months.</p>`,
  ),
  section(
    'hybrid',
    'The hybrid approach we recommend',
    steps([
      ['Month 1', 'Pay monthly. Test one major live event and one full weekend of viewing.'],
      ['Month 2', 'Renew monthly once. Ask support a technical question and note how it is handled.'],
      ['Month 3', 'Move to a 3-month term if performance held.'],
      ['Month 6', 'Convert to annual only if uptime stayed consistent through a busy period such as a tournament or holiday season.'],
    ]) +
      `<p>This costs slightly more in the first six months and protects you against the failure mode that hurts most: paying for a year and getting two months of service. The extra spend is usually under $20.</p>`,
  ),
  section(
    'renewal-traps',
    'Renewal traps to check before you pay',
    `<p>Two things catch people out. First, introductory rates that renew higher: confirm the renewal price in writing. Second, auto-renew with no reminder, which can charge you while you are away or after you have stopped watching.</p>
<p>Keep the invoice, the plan term and the exact renewal date in a note. If you cancel, cancel before the renewal window opens and get written confirmation. Our <a href="/iptv-subscription/billing-and-refunds/">billing and refunds guide</a> covers chargebacks and cancellation in detail.</p>`,
  ),
);


/* --------------------------------------------------------------- CHILD 4 */

const multiDevice = {
  slug: 'multi-device',
  title: 'Multi-Device IPTV Subscriptions: Connections, Screens and Family Setups',
  seoTitle: 'Multi-Device IPTV Subscriptions Explained',
  navTitle: 'Multi-device setups',
  lede: 'How many connections your household really needs, what happens when you exceed them, and how to run four screens without turning your Wi-Fi into the bottleneck.',
  metaDescription:
    'Multi-device IPTV subscriptions explained: connection vs device limits, household sizing, sharing rules, bandwidth maths and how to configure a family setup.',
  excerpt: 'Connection limits, household sizing and the bandwidth maths behind four simultaneous streams.',
  primaryKeyword: 'iptv multi device',
  keywords: ['iptv multi device', 'iptv multiple connections', 'iptv family plan', 'iptv simultaneous streams'],
  updated: UPDATED,
  keyPoints: [
    'Devices are unlimited on most plans; simultaneous streams are not.',
    'Two 4K streams need roughly 60 Mbps at the screen, not at the router.',
    'Extra connections are usually cheaper than a second subscription.',
  ],
  intro: `<p>Family IPTV problems are almost never about the channel list. They are about the third screen starting at 21:15 and knocking the living-room stream offline. Understanding the difference between a device and a connection solves most of it before you spend anything.</p>`,
  sections: [
    section(
      'connection-vs-device',
      'A connection is not a device',
      `<p>You can install your credentials on a TV, a Fire Stick, a phone, a tablet and a laptop - five devices, one subscription. What is limited is how many of those can pull a stream at the same moment. Providers enforce this by counting concurrent sessions from your username, not by counting installs.</p>
<p>When you exceed the limit, behaviour depends on the panel: the newest session may be rejected, or the oldest may be terminated. Either way it looks like a bug to the person watching, which is why it is worth sizing the plan correctly at purchase.</p>`,
    ),
    section(
      'household-maths',
      'Sizing your household',
      table(
        ['Household', 'Typical evening', 'Recommended connections'],
        [
          ['One adult', 'One TV, occasional phone', '1'],
          ['Couple', 'Living room plus bedroom', '2'],
          ['Two adults + two children', 'Two TVs and a tablet', '3'],
          ['Shared house of four', 'Four different channels', '4'],
          ['Home with guests regularly', 'Extra stream in the kitchen', '4 - 5'],
        ],
      ) +
        `<p>Add one to your instinctive answer. The extra connection costs less than the argument that starts when someone cannot watch their match.</p>`,
    ),
    section(
      'sharing',
      'Sharing rules and account safety',
      `<p>Most consumer plans are sold for a single household. Sharing credentials across two addresses is the fastest way to get a line suspended, because panels watch for simultaneous sessions from different IP ranges. If family members live elsewhere, buy them their own subscription rather than splitting one.</p>
${callout('Account safety', '<p>If a provider offers a device-lock or IP-lock option, keep it on. It costs nothing, and it stops a leaked credential from being resold to strangers.</p>')}`,
    ),
    section(
      'network',
      'Bandwidth and Wi-Fi for multiple screens',
      `<p>Plan for the worst simultaneous case: two 4K streams at 20 Mbps, one 1080p at 6 Mbps and one phone at 3 Mbps is about 50 Mbps of sustained throughput, plus overhead. A 100 Mbps line handles that on paper, but only if the TV is not competing with backups and game downloads.</p>
${checklist([
  'Wire the main TV with Ethernet if the router is within reach.',
  'Use 5 GHz or Wi-Fi 6 for secondary screens, never 2.4 GHz for 4K.',
  'Turn off QoS rules that throttle the streaming device.',
  'Schedule large downloads outside peak viewing hours.',
])}`,
    ),
    section(
      'buying',
      'Buying and upgrading',
      `<p>Buy the connection count you need for the next year, not for today. Adding a connection later is usually $3-$8 per month, and some resellers cannot modify an active plan at all. Before checkout, confirm three things in writing: the number of simultaneous streams, the upgrade price, and whether the limit applies per household or per IP address.</p>
<p>If you are still choosing between monthly and annual billing, read <a href="/iptv-subscription/monthly-vs-yearly/">monthly vs yearly subscriptions</a> before you commit to a multi-screen plan for twelve months.</p>`,
    ),
  ],
  faqs: [
    {
      q: 'Can I use one IPTV subscription on two TVs?',
      a: 'Yes, if your plan includes two simultaneous connections. You can install the app on both TVs and watch different channels at the same time. With a single-connection plan, only one stream can run at a time.',
    },
    {
      q: 'How many devices can hold IPTV credentials?',
      a: 'Most providers do not limit installs, only concurrent streams. You can configure five or more devices with the same login as long as only the allowed number streams at once.',
    },
    {
      q: 'Why does the second stream log out the first?',
      a: 'That is the provider enforcing your connection limit by terminating the older session. It is expected behaviour on single-connection plans, not a fault.',
    },
    {
      q: 'Is a VPN counted as a connection?',
      a: 'No. A VPN changes the route your traffic takes, not the number of streams. Some providers block VPN IP ranges, so test before relying on one.',
    },
  ],
  images: [
    {
      slot: 'subscription-multi-device',
      alt: 'Family room setup with a television, tablet and phone each streaming a different IPTV channel',
      caption: 'Install on as many devices as you like; the limit is how many stream at once.',
      width: 900,
      height: 600,
    },
  ],
  related: [
    '/iptv-subscription/plans-and-pricing/',
    '/iptv-setup/smart-tv/',
    '/m3u-playlist/fix-buffering/',
  ],
};


children.push(multiDevice);

/* --------------------------------------------------------------- CHILD 5 */

const fourK = {
  slug: '4k-premium',
  title: '4K IPTV Subscriptions: Bitrates, Codecs and What You Actually Get',
  seoTitle: '4K IPTV Subscriptions: Bitrate & Codec Guide',
  navTitle: '4K premium plans',
  lede: 'Most "4K" IPTV channels are upscaled 1080p. Here is how to verify a real UHD stream, what bitrate to expect, which codecs your device must decode and whether the premium is worth paying.',
  metaDescription:
    'Check a 4K IPTV subscription before you pay: real UHD bitrates, H.264 vs H.265, bandwidth requirements, device support and how to spot upscaled streams.',
  excerpt: 'How to verify real UHD streams, the bitrates to expect and the devices that can decode them.',
  primaryKeyword: '4k iptv subscription',
  keywords: ['4k iptv subscription', 'iptv uhd', 'iptv bitrate', 'iptv h265'],
  updated: UPDATED,
  keyPoints: [
    'A real 4K stream runs at 18-25 Mbps; anything under 6 Mbps labelled 4K is upscaled.',
    'H.265 (HEVC) halves the bandwidth requirement versus H.264.',
    'Only a handful of live channels are native UHD; most are VOD or event feeds.',
  ],
  intro: `<p>Resolution is the easiest specification to fake and the hardest to verify from a sales page. A provider can relabel a 1080p feed as 4K in the EPG and most viewers will not notice until a fast-moving sports scene turns into a blocky mess. This guide gives you the measurements that settle it.</p>`,
  sections: [],
  faqs: [
    {
      q: 'Is 4K IPTV really 4K?',
      a: 'Sometimes. Ask for a trial and check the player statistics panel. Native UHD feeds run at 18-25 Mbps with HEVC. Anything labelled 4K at 3-6 Mbps is an upscaled 1080p source.',
    },
    {
      q: 'How much internet speed do I need for 4K IPTV?',
      a: 'Budget 30 Mbps per 4K stream at the device, plus headroom for other traffic. For two simultaneous 4K streams, plan on 70 Mbps delivered to the screens, ideally over Ethernet or Wi-Fi 6.',
    },
    {
      q: 'Does my TV support 4K IPTV?',
      a: 'Most 4K TVs from 2018 onward decode HEVC, but the app ecosystem matters more. A native TV app may cap at 1080p, in which case an external Fire TV Stick 4K or Android box is the fix.',
    },
    {
      q: 'Why do 4K channels buffer while HD channels are fine?',
      a: 'Bitrate. A 4K feed needs three to five times the bandwidth of HD, so weaknesses in Wi-Fi or router throughput that HD hides become visible immediately at UHD.',
    },
  ],
  images: [
    {
      slot: 'subscription-4k-premium',
      alt: 'Television displaying a 4K sports broadcast with an on-screen player statistics panel showing resolution and bitrate',
      caption: 'Check resolution and bitrate together; either one alone can be faked.',
      width: 900,
      height: 600,
    },
  ],
  related: [
    '/iptv-subscription/plans-and-pricing/',
    '/iptv-channels/4k-uhd/',
    '/iptv-players/best-player-comparison/',
  ],
};

children.push(fourK);


fourK.sections.push(
  section(
    'what-real-4k-needs',
    'What a real 4K stream requires',
    `<p>Three things have to be true at once: the source is 2160p, the encoder is pushing a UHD-grade bitrate, and your playback chain can decode it without dropping frames. Fail any one and you are watching something that merely claims to be 4K.</p>
${table(
  ['Quality', 'Typical bitrate', 'Codec', 'Bandwidth at the screen'],
  [
    ['HD 1080p', '5 - 8 Mbps', 'H.264', '10 Mbps'],
    ['FHD high', '8 - 12 Mbps', 'H.264 / H.265', '15 Mbps'],
    ['4K UHD', '18 - 25 Mbps', 'H.265 / AV1', '30 Mbps'],
  ],
)}`,
  ),
  section(
    'codecs',
    'Codecs decide whether your device can keep up',
    `<p>H.265 (HEVC) delivers the same quality at roughly half the bitrate of H.264, which is why most 4K IPTV feeds use it. The catch is hardware support. Older Fire TV Sticks, budget Android boxes and many smart TV apps decode HEVC in software, which produces dropped frames on high-motion scenes.</p>
${checklist([
  'Fire TV Stick 4K / 4K Max: hardware HEVC, fine for 4K.',
  'Fire TV Stick Lite or 2nd-gen: HD only in practice.',
  'Android TV boxes with Amlogic S905X3 or newer: hardware HEVC.',
  'Samsung and LG TVs from 2018 onward: HEVC in the native player.',
  'Windows PCs: depends on the GPU; check the player codec panel.',
])}
<p>If your device cannot decode HEVC, either buy a newer stick or choose a provider with H.264 4K feeds. Software decoding a 25 Mbps stream on a low-power box is not a workaround; it is a slideshow.</p>`,
  ),
  section(
    'verify',
    'How to verify a 4K stream in two minutes',
    steps([
      ['Open the player statistics overlay', 'TiviMate, IPTV Smarters Pro and most Android players show resolution, bitrate and dropped frames.'],
      ['Check the resolution and bitrate together', '3840x2160 at 18 Mbps or higher is credible. 3840x2160 at 2 Mbps is an upscale.'],
      ['Watch a fast pan or a crowd shot', 'Upscaled feeds smear detail in motion. Native UHD holds texture.'],
      ['Check the audio track', 'Real UHD event feeds usually carry 5.1 or E-AC3. Stereo-only is a hint that the source is a re-encode.'],
    ]),
  ),
  section(
    'is-premium-worth-it',
    'Is the 4K premium worth paying?',
    `<p>For most households, no. Live 4K is concentrated in selected sports events and a small number of documentary channels; the rest of the line-up is 1080p. If you watch films through VOD on a large OLED and your device handles HEVC, the premium is easier to justify.</p>
<p>Use this test: compare the 4K tier price against the standard tier, then ask how many hours a week you will genuinely spend on native UHD content. If the answer is under five, spend the difference on a better player or a wired network connection instead. Wired Ethernet improves perceived quality more than a resolution badge.</p>
${callout('Bandwidth reality check', '<p>Two 4K streams plus a phone on a 50 Mbps line will buffer no matter what the provider promises. Measure what your router actually delivers to the TV, not what your ISP advertises.</p>', 'warn')}`,
  ),
);


/* --------------------------------------------------------------- CHILD 6 */

const billing = {
  slug: 'billing-and-refunds',
  title: 'IPTV Billing, Renewals and Refunds: How to Avoid Losing Money',
  seoTitle: 'IPTV Billing, Renewals & Refund Policy Guide',
  navTitle: 'Billing & refunds',
  lede: 'Payment methods, auto-renew traps, refund policies and chargeback rights - the unglamorous part of IPTV that decides whether a bad month costs you $15 or $120.',
  metaDescription:
    'IPTV billing explained: safe payment methods, auto-renew traps, refund and chargeback rights, cancellation steps and the records to keep before you pay.',
  excerpt: 'Payment methods, auto-renew traps, chargebacks and the cancellation checklist.',
  primaryKeyword: 'iptv refund',
  keywords: ['iptv refund', 'iptv billing', 'iptv cancel subscription', 'iptv payment methods'],
  updated: UPDATED,
  keyPoints: [
    'Card payments keep chargeback rights; crypto and gift cards do not.',
    'Confirm the renewal price and date in writing before paying.',
    'Cancel before the renewal window opens, not after you are charged.',
  ],
  intro: `<p>Nobody chooses an IPTV provider based on its billing page, which is exactly why the billing page is where people lose money. These are the terms worth checking before you enter card details, and the steps to take if a charge goes wrong.</p>`,
  sections: [],
  faqs: [
    {
      q: 'Can I get a refund on an IPTV subscription?',
      a: 'Sometimes, usually only within the first week and only if the service never worked. Many providers state a no-refund policy up front. Pay by card so you retain chargeback rights if the service is not delivered at all.',
    },
    {
      q: 'Is it safe to pay for IPTV by card?',
      a: 'Card payment is the safest consumer option because it preserves dispute rights. Use a virtual or single-use card number where available, and avoid saving the card to the provider account.',
    },
    {
      q: 'Why did my IPTV subscription renew without warning?',
      a: 'Most plans auto-renew by default and many providers send no reminder. Check the renewal terms before purchase and set your own calendar reminder a week before expiry.',
    },
    {
      q: 'What can I do if an IPTV provider disappears?',
      a: 'If you paid by card, open a chargeback within the scheme window with evidence of the promised term. If you paid by crypto or gift card, there is usually no recovery path, which is why annual payments should always go on a card.',
    },
  ],
  images: [
    {
      slot: 'subscription-billing-refunds',
      alt: 'Laptop showing an IPTV subscription invoice with the renewal date highlighted beside a bank card',
      caption: 'Know the renewal date and the refund window before you pay.',
      width: 900,
      height: 600,
    },
  ],
  related: [
    '/iptv-subscription/monthly-vs-yearly/',
    '/iptv-subscription/plans-and-pricing/',
    '/legal/terms/',
  ],
};

children.push(billing);


billing.sections.push(
  section(
    'payment-methods',
    'Payment methods and what you give up',
    table(
      ['Method', 'Chargeback rights', 'Risk', 'Notes'],
      [
        ['Credit card', 'Yes', 'Low', 'Best option; dispute window typically 120 days'],
        ['PayPal', 'Yes', 'Low', 'Buyer protection, but some sellers refuse it'],
        ['Debit card', 'Limited', 'Medium', 'Rights vary by bank and country'],
        ['Crypto', 'No', 'High', 'Irreversible; treat it as cash'],
        ['Gift card / voucher', 'No', 'High', 'Common with anonymous resellers'],
      ],
    ) +
      `<p>If a provider only accepts crypto or gift cards, you have no recourse when the service disappears. That may still be a trade you accept for a cheap month, but it should never be how you pay for a year.</p>`,
  ),
  section(
    'auto-renew',
    'Auto-renew: the fine print that costs money',
    checklist(
      [
        'Does the plan renew automatically, and how many days before expiry?',
        'Is the renewal price the same as the introductory price?',
        'Do you get a reminder, or does the charge appear silently?',
        'Is there a grace period after expiry, or is the line deleted immediately?',
      ],
      'bad',
    ) + `<p>Ask for the answers in writing. Screenshots of a chat count. If the provider cannot state the renewal price, assume it increases.</p>`,
  ),
  section(
    'refunds',
    'Refund policies in this market',
    `<p>Most IPTV sellers operate a no-refund policy, often justified by the cost of provisioning. That is legal in many jurisdictions provided it is disclosed before purchase, which makes the pre-purchase disclosure the thing to look for.</p>
<p>A fair policy usually offers a pro-rata refund or credit within the first seven days if the service never worked, and no refund for a working service you simply stopped using. Anything stricter is a warning. Anything promising unconditional refunds is usually a sales script.</p>
${callout('Get it in writing', '<p>Before paying, send one message: "What is your refund policy if the service does not work on my device?" Keep the reply. It is the only version that will matter later.</p>')}`,
  ),
  section(
    'chargeback',
    'Chargebacks: the last resort that works',
    `<p>If you paid by card and the service failed to deliver, your bank can reverse the transaction. Chargebacks are not a substitute for a trial, and they take time, but they are the reason card payment is worth insisting on.</p>
${steps([
  ['Gather evidence', "Invoice, payment receipt, the provider's stated service terms and dated screenshots of the failure."],
  ['Contact the seller first', 'Most card schemes require a documented attempt to resolve with the merchant.'],
  ['Open the dispute', 'Use your bank app or call the card issuer; state "services not rendered" rather than "I changed my mind".'],
  ['Respect the window', 'Typically 120 days from the transaction, sometimes 60 from the statement date.'],
])}`,
  ),
  section(
    'cancellation',
    'Cancellation checklist',
    `<ol>
  <li>Find the exact renewal date and cancel at least 72 hours before it.</li>
  <li>Cancel through the same channel you paid through, not a different chat.</li>
  <li>Ask for written confirmation that auto-renew is off.</li>
  <li>Save the confirmation and a screenshot of the final invoice.</li>
  <li>Check your statement for one more cycle, then remove the saved card.</li>
</ol>
<p>If you are still deciding whether to commit long term, read <a href="/iptv-subscription/monthly-vs-yearly/">monthly vs yearly billing</a> first. The cheapest plan is the one you can leave.</p>`,
  ),
);

