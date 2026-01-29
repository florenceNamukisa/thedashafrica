const ADS = [
    {
        kind: "image",
        href: "#",
        alt: "Dash Deals - Weekend Sale",
        src: "assets/images/legacyfli.jpeg",
    },
    {
        kind: "image",
        href: "#",
        alt: "Jumia-style Mega Deals",
        src: "assets/images/nbkfli.jpeg",
    },
    {
        kind: "html",
        href: "#",
        html: `
      <div class="ad-html">
        <div class="ad-pill">Sponsored</div>
        <div class="ad-head">Flash Deals</div>
        <div class="ad-sub">Up to <strong>60% off</strong> today</div>
        <div class="ad-grid">
          <span class="ad-chip">Phones</span>
          <span class="ad-chip">Fashion</span>
          <span class="ad-chip">Gadgets</span>
        </div>
      </div>
    `,
    },
];

const CATEGORIES = [
    { key: "business", label: "Business" },
    { key: "finance", label: "Finance" },
    { key: "technology", label: "Technology" },
    { key: "economy", label: "Economy" },
    { key: "society", label: "Society & Lifestyle" },
    { key: "energy", label: "Energy" },
    { key: "health", label: "Health" },
];

const POSTS = [
    {
        id: "p001",
        title: "Africa’s fintech moment: what changes when rails go real-time",
        excerpt: "Instant settlement is no longer just a banking upgrade—it’s a product strategy shift for every fintech on the continent.",
        category: "finance",
        author: "Desk",
        dateISO: "2026-01-24",
        minutes: 6,
        tags: ["payments", "fintech"],
        hero: { a: "#ff7a18", b: "#111111" },
        image: "assets/images/legacyfli.jpeg",
        content: [
            "<p>Real-time payment rails reduce friction for consumers, but they also force businesses to rethink fraud controls, pricing, and onboarding.</p>",
            "<h2>Why it matters</h2>",
            "<p>When settlement becomes immediate, risk moves from ‘later’ to ‘now’. That changes how fintechs design limits, verification, and customer support.</p>",
            "<h2>What to watch</h2>",
            "<ul><li>Fraud tooling that works at checkout speed</li><li>Interoperability across banks and wallets</li><li>Pricing models that survive lower float</li></ul>",
        ].join(""),
    },
    {
        id: "p002",
        title: "The quiet rebound in logistics: where African trade is actually accelerating",
        excerpt: "Ports, corridors, and last-mile players are investing again—just not in the obvious places.",
        category: "economy",
        author: "Research",
        dateISO: "2026-01-22",
        minutes: 5,
        tags: ["trade", "logistics"],
        hero: { a: "#ff7a18", b: "#2b2b2b" },
        image: "assets/images/nbkfli.jpeg",
        content: [
            "<p>Freight data suggests a rotation toward regional corridors. Growth is uneven, but measurable.</p>",
            "<h2>The signal</h2>",
            "<p>Operators are prioritizing reliability—tracking, ETA accuracy, and customs automation—over pure capacity.</p>",
        ].join(""),
    },
    {
        id: "p003",
        title: "AI policy is becoming industrial policy—here’s how companies should respond",
        excerpt: "Governments are moving faster on AI rules, compute strategy, and data sovereignty. Businesses need a playbook.",
        category: "technology",
        author: "Analysis",
        dateISO: "2026-01-20",
        minutes: 8,
        tags: ["ai", "policy"],
        hero: { a: "#ff7a18", b: "#0b0b0b" },
        image: "assets/images/ai.png",
        content: [
            "<p>AI regulation isn’t only about safety—it’s about competitiveness. Expect incentives for local compute, standards for data, and procurement shifts.</p>",
            "<h2>Three moves</h2>",
            "<ol><li>Map where your data lives</li><li>Document model risk controls</li><li>Track procurement requirements</li></ol>",
        ].join(""),
    },
    {
        id: "p004",
        title: "Small business credit: the underwriting stack is changing again",
        excerpt: "Alternative data isn’t the novelty anymore. The edge now is monitoring, not onboarding.",
        category: "business",
        author: "Desk",
        dateISO: "2026-01-18",
        minutes: 4,
        tags: ["sme", "lending"],
        hero: { a: "#ff7a18", b: "#1a1a1a" },
        image: "assets/images/first.png",
        content: [
            "<p>SME lenders are shifting from ‘approve fast’ to ‘detect early’. That means better cashflow visibility and customer education.</p>",
        ].join(""),
    },
    {
        id: "p005",
        title: "Rwanda and Zimbabwe sign landmark agreements for economic cooperation",
        excerpt: "New strategic partnerships covering agriculture, ICT, and environment signal a major milestone in bilateral relations.",
        category: "business",
        author: "Desk",
        dateISO: "2021-09-28",
        minutes: 10,
        tags: ["trade", "diplomacy", "rwanda", "zimbabwe"],
        hero: { a: "#ff7a18", b: "#101010" },
        image: "assets/images/rwanda.png",
        content: [
            "<p>On 28/09/2021, Rwanda and Zimbabwe signed landmark agreements aimed at strengthening cooperation across multiple strategic sectors.</p>",
            "<h2>Areas of Cooperation</h2>",
            "<ul>",
            "<li><strong>Agriculture and Livestock Development:</strong> Signed by Hon. Vincent Biruta (Rwanda) and Hon. Frederick Shava (Zimbabwe).</li>",
            "<li><strong>Environment and Climate Change:</strong> Signed by Hon. Jeanne d’Arc Mujawamariya (Rwanda) and Hon. N. M. Ndlovu (Zimbabwe).</li>",
            "<li><strong>Tourism and Business Events:</strong> Signed by Zephanie Niyonkuru (RDB) and Hon. N. M. Ndlovu (Zimbabwe).</li>",
            "<li><strong>ICT and e-Government services:</strong> Signed by Hon. Vincent Biruta (Rwanda) and Hon. Frederick Shava (Zimbabwe).</li>",
            "<li><strong>Private Sector Partnership:</strong> MoU between Rwanda’s PSF and Zimbabwe's CZI, signed by Robert Bapfakurera and Mucha Mkanganwi.</li>",
            "</ul>",
            "<h2>Leadership Perspectives</h2>",
            "<blockquote>“Rwanda and Zimbabwe enjoy excellent relations that can be attested by the presence of embassies in the two countries. Indeed, as international trade contributes significantly to our economies, the organisation of such conferences is critical in ensuring business continuity and will facilitate the recovery of our economies from the economic shock of the COVID-19 pandemic.” said <strong>Hon. Biruta</strong>.</blockquote>",
            "<p><strong>Hon. Frederick Shava</strong> added: “The signing of the MoUs is a major milestone for us to begin working together towards the prosperity of both our countries. We need to expeditiously come up with initiatives that propel the growth of our industries and trade. I strongly believe that through cooperation we can grow domestic industries and subsequently increase investments and trade in both countries.”</p>",
            "<p><strong>Zephanie Niyonkuru (RDB)</strong> added: “The Government of Rwanda works very closely with Zimbabwe on a range of opportunities that are mutually beneficial for both our countries. These areas include trade and investments, infrastructure, energy, civil aviation among others.”</p>",
            "<h2>Economic Impact</h2>",
            "<p>Over the last two years (2019 – 2020) Zimbabwe exported goods worth US$ 15.9 million to Rwanda, while exports from Rwanda to Zimbabwe were estimated at US$ 113,607.</p>",
            "<p>Rwanda has over the years striving to expand its economic strength and such partnerships are expected to contribute greatly to its development.</p>",
            "<p>In a recent publication, Rwanda has been ranked fourth in investment attractiveness in Africa according to a latest ranking by the Rand Merchant Bank (RMB). In their 2021 release on top 10 investment attractive countries in Africa, RMB relied on indicators such as operating environments, fiscal score and development plan. Rwanda notably moved up the ranking to be the fourth from the ninth place last year.</p>",
            "<p>As of the end of 2020, Rwanda had registered 172 investment projects, valued at $1.2 billion despite the Covid-19 pandemic, which slowed business activity, Rwanda Development Board statistics show.</p>",
            "<p>Experts say that such continuous economic partnerships shall enhance the growth of Rwanda as a country and continent dominant at large and set self apart from dependence on western and eastern world countries like China, America and Europe.</p>"
        ].join(""),
    },
    {
        id: "p006",
        title: "Health startups are scaling partnerships—not just apps",
        excerpt: "Distribution wins in health. Startups that integrate with employers and clinics are moving fastest.",
        category: "health",
        author: "Desk",
        dateISO: "2026-01-14",
        minutes: 5,
        tags: ["healthtech", "care"],
        hero: { a: "#ff7a18", b: "#222222" },
        content: [
            "<p>Customer acquisition costs are pushing health startups to partner with institutions that already have trust and reach.</p>",
        ].join(""),
    },
    {
        id: "p007",
        title: "The creator economy is professionalizing—brands now want proof, not vibes",
        excerpt: "As budgets tighten, creators that can measure lift and retention will take the spend.",
        category: "society",
        author: "Culture",
        dateISO: "2026-01-12",
        minutes: 6,
        tags: ["media", "marketing"],
        hero: { a: "#ff7a18", b: "#121212" },
        content: [
            "<p>Creators are building small agencies: analysts, editors, and account managers. The market is maturing.</p>",
        ].join(""),
    },
];
