import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const STAGES = {
  foundation: {
    label: "1. Foundation",
    risk: "Risk: Groundwater Dampness & Soil Settlement",
    title: "Stage 1: Foundation & Plinth Beam",
    desc: "Your foundation carries the entire weight of a G+1 structure. Moisture rising from soil can corrode reinforcement steel if concrete is porous.",
    action: "Discuss OPC 43/53 or damp-resistant solutions like UltraTech Weather Plus with your engineer.",
    cta: "Book Free Foundation Consultation →",
    caption: "Stage 1: Deep load-bearing footing.",
  },
  columns: {
    label: "2. Columns & Beams",
    risk: "Risk: Structural Load Stress",
    title: "Stage 2: RCC Columns & Beams",
    desc: "Columns and beams form the skeleton of your home and need high compressive strength at 28 days (43 N/mm² or 53 N/mm²).",
    action: "Verify OPC 43 or OPC 53 grade requirements with your structural engineer before pouring.",
    cta: "Book Free RCC Column Consultation →",
    caption: "Stage 2: Reinforced column-beam skeleton.",
  },
  slab: {
    label: "3. Roof Slab (Dhalai)",
    risk: "Risk: Roof Seepage & Thermal Cracks",
    title: "Stage 3: Roof Slab Casting (Dhalai)",
    desc: "Exposed roof slabs face harsh summer heat and heavy monsoons. Without integral waterproofing and 14-day water curing, hairline cracks lead to ceiling leaks.",
    action: "Pair structural concrete with integral waterproofing (such as UltraTech Weather Pro).",
    cta: "Book Free Roof Slab Consultation →",
    caption: "Stage 3: Protected RCC roof slab.",
  },
  brickwork: {
    label: "4. Brickwork",
    risk: "Risk: Mortar Shrinkage & Wall Dampness",
    title: "Stage 4: Brickwork & Masonry",
    desc: "Weak mortar joints cause gaps between bricks and allow rainwater seepage through exterior walls.",
    action: "Use UltraTech PPC for dense mortar bonding and long-term durability.",
    cta: "Book Free Masonry Consultation →",
    caption: "Stage 4: Crack-resistant brick bonding.",
  },
  plaster: {
    label: "5. Wall Plaster",
    risk: "Risk: Hairline Cracks & Paint Peeling",
    title: "Stage 5: Wall Plastering & Finishing",
    desc: "Poor workability during plastering causes hollow sounds, shrinkage cracks, and damp patches on interior walls.",
    action: "Choose PPC or specialist plaster systems like Readiplast Pro for a smooth, durable wall finish.",
    cta: "Book Free Plastering Consultation →",
    caption: "Stage 5: Protected interior and exterior plaster.",
  },
} as const;

type StageKey = keyof typeof STAGES;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Which Cement Is Best for House Construction | NeevSetu" },
      {
        name: "description",
        content:
          "Find out which cement is best for house construction in India. Compare UltraTech OPC 43, OPC 53 and PPC by stage, use our G+1 visualizer, and book an expert.",
      },
      { property: "og:title", content: "Which Cement Is Best for House Construction | NeevSetu" },
      {
        property: "og:description",
        content:
          "Interactive G+1 house-building cement guide and stage visualizer for first-time home builders.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "author", content: "UltraTechCement_TeamP" },
    ],
    links: [
      { rel: "stylesheet", href: "/styles.css" },
      { rel: "canonical", href: "/" },
    ],
  }),
  component: NeevSetuHome,
});
function NeevSetuHome() {
  const [activeStage, setActiveStage] = useState<StageKey>("foundation");
  const current = STAGES[activeStage];

  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "NeevSetu (UltraTechCement_TeamP Concept)",
        sameAs: [
          "https://wikipedia.org",
          "https://linkedin.com",
          "https://youtube.com",
          "https://instagram.com",
        ],
      },
      {
        "@type": "WebSite",
        name: "NeevSetu Home Building Guide",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which is the best UltraTech Cement product for building a house in India?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "UltraTech OPC 43 is commonly used in residential construction, while PPC offers durability and long-term strength. The right choice depends on the construction requirements. Consult a structural engineer before selecting cement for your house.",
            },
          },
          {
            "@type": "Question",
            name: "Is UltraTech Cement suitable for house construction?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, UltraTech offers a wide range of cement products for house construction. Its products cater to different construction needs, including foundations, slabs, columns and masonry. Its online Product Predictor helps homeowners identify suitable products for different construction stages.",
            },
          },
          {
            "@type": "Question",
            name: "What is the price of a 50 kg bag of UltraTech Cement?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The price of a 50 kg bag of UltraTech Cement varies depending on the cement grade, location and dealer. For the latest price, contact an authorised UltraTech dealer or visit a nearby UltraTech Building Solutions store.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />

      <div className="concept-bar">
        Student Concept Website (UltraTechCement_TeamP) for Educational Purposes Only — Not the Official UltraTech Cement Website.
      </div>

      <header>
        <div className="nav-wrap">
          <a href="/" className="brand-mark">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-label="NeevSetu home icon">
              <rect width="32" height="32" rx="7" fill="#162436" />
              <path d="M7 22L16 10L25 22H20L16 16.5L12 22H7Z" fill="#C85A32" />
            </svg>
            <span>NeevSetu</span>
          </a>
          <nav aria-label="Primary Navigation">
            <a href="/" className="active">Home</a>
            <a href="/waterproofing.html">Slab Waterproofing</a>
            <a href="/opc-vs-ppc.html">OPC vs PPC Guide</a>
            <a href="/faqs.html">Builder FAQs</a>
            <a href="/about.html">About</a>
          </nav>
          <a href="/consultation.html" className="btn">Book Free Expert Visit</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid">
          <div>
            <h1>Which Cement Is Best for House Construction in India?</h1>
            <p>
              Ghar Ek, Mauka Ek — you build your family&apos;s G+1 home once. Choose engineer-backed cement by stage so your walls stay crack-free and your roof stays leak-free.
            </p>
            <div className="hero-btns">
              <a href="/consultation.html" className="btn">Book Free Expert Consultation</a>
              <a href="#visualizer" className="btn btn-outline">Try G+1 Stage Visualizer</a>
            </div>
          </div>
          <figure style={{ margin: 0, background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.18)" }}>
            <svg width="100%" height="190" viewBox="0 0 320 190" role="img" aria-label="G+1 residential house cross-section showing foundation, columns, slab and walls">
              <rect x="45" y="152" width="230" height="18" rx="3" fill="#C85A32" />
              <rect x="65" y="102" width="190" height="50" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
              <rect x="55" y="92" width="210" height="10" rx="2" fill="#C85A32" />
              <rect x="65" y="42" width="190" height="50" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
              <rect x="50" y="32" width="220" height="10" rx="2" fill="#C85A32" />
              <text x="160" y="22" fill="#FFFFFF" fontSize="12" fontWeight="bold" textAnchor="middle">Roof Slab (Waterproofing + RCC)</text>
              <text x="160" y="72" fill="#FFFFFF" fontSize="12" textAnchor="middle">First Floor Masonry &amp; Plaster</text>
              <text x="160" y="132" fill="#FFFFFF" fontSize="12" textAnchor="middle">Ground Floor Columns &amp; Beams</text>
              <text x="160" y="184" fill="#CBD5E1" fontSize="12" textAnchor="middle">Foundation &amp; Plinth</text>
            </svg>
            <figcaption style={{ color: "#cbd5e1" }}>Structural anatomy of a G+1 family home.</figcaption>
          </figure>
        </div>
      </section>

      <section className="stats-band">
        <div className="stats-grid">
          <div>
            <div className="stat-num">India&apos;s No. 1</div>
            <div className="stat-label">Largest cement maker (Aditya Birla Group)</div>
          </div>
          <div>
            <div className="stat-num">33 to 53-S</div>
            <div className="stat-label">OPC strength grades plus PPC, PSC &amp; PCC</div>
          </div>
          <div>
            <div className="stat-num">5 Stages</div>
            <div className="stat-label">Foundation to plaster covered in our visualizer</div>
          </div>
          <div>
            <div className="stat-num">1800 210 3311</div>
            <div className="stat-label">UltraTech official toll-free helpline</div>
          </div>
        </div>
      </section>

      <main className="container">
        <div className="short-answer">
          <strong>Short Answer:</strong> When deciding <strong>which cement is best for house construction</strong>, use UltraTech OPC 43 or 53 for structural RCC slabs and columns, and PPC for long-term durability and crack-free brickwork and plastering.
          <details>
            <summary>Read full engineer-backed summary</summary>
            <p style={{ marginTop: "8px" }}>
              UltraTech Cement (&quot;The Engineer&apos;s Choice&quot;) offers both Ordinary Portland Cement (OPC 33, 43, 53, 53-S) and blended cements (PPC, PSC, PCC). Always confirm structural grades with your engineer or UltraTech&apos;s Product Predictor.
            </p>
          </details>
        </div>

        <div className="byline">
          By <strong>UltraTechCement_TeamP</strong> &bull; Facts checked against{" "}
          <a href="https://ultratechcement.com" target="_blank" rel="noopener noreferrer">ultratechcement.com</a> &bull; Published: Dec 1, 2026 &bull; Updated: Dec 3, 2026
        </div>

        <section id="visualizer" className="visualizer-box">
          <h2 style={{ marginTop: 0 }}>Interactive G+1 House-Building Stage Visualizer</h2>
          <p>
            Click any construction stage below to see the main structural risk (cracks, dampness, or weak load-bearing) and jump directly to an expert consultation for that stage:
          </p>

          <div className="stage-tabs" role="tablist">
            {(Object.keys(STAGES) as StageKey[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`stage-tab ${activeStage === key ? "active" : ""}`}
                onClick={() => setActiveStage(key)}
              >
                {STAGES[key].label}
              </button>
            ))}
          </div>

          <div className="stage-panel active">
            <div>
              <span className="risk-badge">{current.risk}</span>
              <h3 style={{ marginTop: 0 }}>{current.title}</h3>
              <p>{current.desc}</p>
              <p><strong>Recommended Action:</strong> {current.action}</p>
              <a href={`/consultation.html?stage=${activeStage}`} className="btn">
                {current.cta}
              </a>
            </div>
            <figure style={{ margin: 0 }}>
              <svg width="100%" height="130" viewBox="0 0 260 130" role="img" aria-label={current.title}>
                <rect x="30" y="25" width="200" height="80" rx="8" fill="#162436" />
                <rect x="45" y="40" width="170" height="16" rx="3" fill="#C85A32" />
                <text x="130" y="82" fill="#FFFFFF" fontSize="13" fontWeight="bold" textAnchor="middle">
                  {current.label}
                </text>
              </svg>
              <figcaption>{current.caption}</figcaption>
            </figure>
          </div>
        </section>

        <h2>Explore Our Stage-by-Stage Home Builder Guides</h2>
        <div className="card-grid">
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Slab &amp; Roof Waterproofing</h3>
            <p>Stop ceiling dampness before it starts with integral slab admixtures and 14-day curing steps.</p>
            <a href="/waterproofing.html" className="btn">Read Waterproofing Guide</a>
          </div>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>OPC vs PPC Comparison</h3>
            <p>Understand when your engineer specifies OPC 43/53 strength versus PPC long-term durability.</p>
