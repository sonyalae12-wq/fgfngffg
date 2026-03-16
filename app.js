const services = [
  {
    title: "Graphic Design",
    what: "High-impact visual identity and social creative systems.",
    for: "Creators, startups, and businesses.",
    outcome: "Premium first impression and stronger conversions.",
    why: "Design choices are tied to performance, not decoration."
  },
  {
    title: "AI Automation",
    what: "Automated workflows for content, lead routing, and operations.",
    for: "Teams losing time on repetitive tasks.",
    outcome: "Higher output with less manual effort.",
    why: "Automation built around your unique brand voice."
  },
  {
    title: "Social Media Management",
    what: "Strategy, publishing systems, optimization, and engagement plans.",
    for: "Brands and founders seeking consistent growth.",
    outcome: "More qualified reach and stronger authority.",
    why: "Creator instincts combined with data-led execution."
  },
  {
    title: "Content Strategy & Educational Content",
    what: "Topic pillars, scripts, and educational storytelling frameworks.",
    for: "Experts building trust through teaching.",
    outcome: "Better retention and long-term brand authority.",
    why: "Complex ideas become clear and high-performing content."
  },
  {
    title: "Personal Brand Growth Support",
    what: "Positioning, offers, profile optimization, and growth roadmap.",
    for: "Creators and consultants scaling premium positioning.",
    outcome: "Stronger market differentiation and better opportunities.",
    why: "End-to-end blend of creative and systemized growth."
  }
];

const projects = [
  { title: "EduCreator Rebrand", niche: "Educational personal brand", challenge: "Inconsistent visuals and weak authority positioning.", solution: "Built identity + content grid + teaching framework.", tools: "Figma, Adobe Suite, Notion", impact: "+182% profile visits in 60 days" },
  { title: "LeadFlow AI System", niche: "Coaching business", challenge: "Manual lead handling caused delays.", solution: "Automated qualification and CRM routing.", tools: "Make, Airtable, ChatGPT API", impact: "78% faster response time" },
  { title: "Creator Growth Sprint", niche: "Lifestyle creator", challenge: "Growth plateau despite frequent posting.", solution: "Rebuilt strategy around educational reels and hooks.", tools: "Instagram Analytics, CapCut, Notion", impact: "+41% follower growth in 8 weeks" }
];

const testimonials = [
  { quote: "Alaa transformed our content quality and made our marketing system predictable.", name: "Mariam R.", role: "Founder, SkillUp Studio" },
  { quote: "Rare mix of design, strategy, and automation. Better visuals and better business outcomes.", name: "Omar S.", role: "CEO, ScaleBridge" },
  { quote: "Our Instagram now has direction, consistency, and much stronger engagement.", name: "Noor K.", role: "Personal Brand Coach" }
];

const render = (selector, items, template) => {
  const el = document.querySelector(selector);
  el.innerHTML = items.map(template).join("");
};

render("#services-cards", services, (s) => `
<article class="card">
  <h3>${s.title}</h3>
  <p><strong>What:</strong> ${s.what}</p>
  <p><strong>For:</strong> ${s.for}</p>
  <p><strong>Outcome:</strong> ${s.outcome}</p>
  <p><strong>Why Alaa:</strong> ${s.why}</p>
</article>`);

render("#projects-cards", projects, (p) => `
<article class="card">
  <h3>${p.title}</h3>
  <p class="tag">${p.niche}</p>
  <p><strong>Challenge:</strong> ${p.challenge}</p>
  <p><strong>Solution:</strong> ${p.solution}</p>
  <p><strong>Tools:</strong> ${p.tools}</p>
  <p class="impact">${p.impact}</p>
</article>`);

render("#testimonials-cards", testimonials, (t) => `
<article class="card">
  <p>“${t.quote}”</p>
  <strong>${t.name}</strong><br /><span>${t.role}</span>
</article>`);
