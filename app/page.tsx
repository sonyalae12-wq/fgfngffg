"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import {
  missingAssets,
  projects,
  services,
  testimonials,
} from "@/lib/content";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback">Loading cinematic scene...</div>,
});

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
};

export default function HomePage() {
  const reduceMotion = useReducedMotion();

  return (
    <main>
      <section className="missing-assets shell">
        <p className="eyebrow">Pre-Build Asset Audit</p>
        <h2>Missing assets/information to finalize production launch</h2>
        <ul>
          {missingAssets.map((asset) => (
            <li key={asset}>{asset}</li>
          ))}
        </ul>
      </section>

      <section className="hero shell" id="hero">
        <motion.div
          className="hero-copy"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
        >
          <p className="eyebrow">Alaa Jawhar / علاء جوهر</p>
          <h1>Creative systems that turn content into authority and growth.</h1>
          <p>
            Educational creator, designer, and AI automation specialist helping brands and
            creators build a premium digital presence and sustainable audience growth.
          </p>
          <div className="cta-row">
            <a href="#contact" className="btn btn-primary">
              Book a consultation
            </a>
            <a href="#projects" className="btn btn-secondary">
              View projects
            </a>
          </div>
          <div className="proof">16K+ Instagram followers • Trusted by creators and growth-focused brands</div>
        </motion.div>
        <div className="hero-scene" aria-hidden="true">
          <HeroScene />
        </div>
      </section>

      <section className="shell section" id="about">
        <p className="eyebrow">About Alaa</p>
        <h2>Not just design. Strategic creative direction powered by systems.</h2>
        <div className="about-grid glass">
          <p>
            I help brands and creators build a digital presence that looks elite and performs with
            intention. My approach combines visual storytelling, educational content architecture,
            and AI-assisted systems to scale impact without losing authenticity.
          </p>
          <p>
            Mission: build clear, premium, and high-conversion brand experiences that teach,
            inspire, and convert. From design to automation to growth strategy, every element is
            engineered to serve business outcomes.
          </p>
        </div>
      </section>

      <section className="shell section" id="services">
        <p className="eyebrow">Services</p>
        <h2>Premium services for creators, startups, and growth-focused brands.</h2>
        <div className="cards-grid">
          {services.map((service, index) => (
            <motion.article
              className="card"
              key={service.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ delay: reduceMotion ? 0 : index * 0.06 }}
            >
              <h3>{service.title}</h3>
              <p>
                <strong>What:</strong> {service.what}
              </p>
              <p>
                <strong>For:</strong> {service.forWho}
              </p>
              <p>
                <strong>Outcome:</strong> {service.result}
              </p>
              <p>
                <strong>Why Alaa:</strong> {service.diff}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="shell section" id="projects">
        <p className="eyebrow">Featured Projects / Case Studies</p>
        <h2>Selected high-impact transformations.</h2>
        <div className="cards-grid projects">
          {projects.map((project) => (
            <article key={project.title} className="card project-card">
              <h3>{project.title}</h3>
              <p className="tag">{project.niche}</p>
              <p>
                <strong>Challenge:</strong> {project.challenge}
              </p>
              <p>
                <strong>Solution:</strong> {project.solution}
              </p>
              <p>
                <strong>Tools:</strong> {project.tools}
              </p>
              <p className="impact">{project.impact}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section" id="social-proof">
        <p className="eyebrow">Content & Social Proof</p>
        <h2>Educational influence with proven audience trust.</h2>
        <div className="social-strip glass">
          <div>
            <h3>Instagram Presence</h3>
            <p>16K+ followers, educational reels, strategic design breakdowns, and AI tips.</p>
          </div>
          <div>
            <h3>Teaching Topics</h3>
            <p>Visual identity, content systems, automation workflows, and social growth tactics.</p>
          </div>
          <div>
            <h3>Authority Signal</h3>
            <p>Consistent creator education with practical, result-driven frameworks.</p>
          </div>
        </div>
      </section>

      <section className="shell section" id="testimonials">
        <p className="eyebrow">Testimonials</p>
        <h2>Trusted by teams that care about premium quality and measurable results.</h2>
        <div className="cards-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="card testimonial">
              <p>“{testimonial.quote}”</p>
              <div>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section" id="why-me">
        <p className="eyebrow">Why Work With Me</p>
        <h2>A rare blend of design excellence, strategic thinking, and automation intelligence.</h2>
        <div className="bullet-grid">
          <p>Creative quality that reflects a premium market position.</p>
          <p>Strategic execution based on audience behavior and business goals.</p>
          <p>Deep understanding of educational content and creator economy mechanics.</p>
          <p>Automation systems that increase consistency and reduce operational friction.</p>
          <p>Holistic approach to design, growth, and digital brand authority.</p>
        </div>
      </section>

      <section className="shell section contact" id="contact">
        <p className="eyebrow">Let&apos;s Build Your Next Growth Layer</p>
        <h2>Ready for premium design, smarter systems, and stronger social impact?</h2>
        <form className="glass contact-form">
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@brand.com" />
          </label>
          <label>
            Project Goal
            <textarea placeholder="Tell me about your brand, goals, and timeline." rows={4} />
          </label>
          <button type="submit" className="btn btn-primary">
            Send inquiry
          </button>
        </form>
        <div className="social-links">
          <a href="https://www.instagram.com/alaejawhar1?igsh=M3FtamJrMGU1dnRy" target="_blank">
            Instagram
          </a>
          <a href="mailto:hello@alaajawhar.com">Email</a>
        </div>
      </section>
    </main>
  );
}
