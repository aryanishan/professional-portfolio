import { useState } from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../data/portfolio';
import { SectionIntro, CertificateCard } from '../components/UI';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

const filters = ['All', 'Cloud & DevOps', 'Programming', 'Web Development', 'Data Science & AI/ML', 'Other'];

export default function Certifications() {
  const [filter, setFilter] = useState('All');

  const items = certifications.filter((x) => filter === 'All' || x.category === filter);

  return (
    <>
      <Seo title="Certifications" description="Certification portfolio of Aryan Gupta." />
      <section className="page-head">
        <ScrollReveal>
          <SectionIntro eyebrow="Credentials" title="Certifications">
            A record of completed technical certifications and learning milestones.
          </SectionIntro>
        </ScrollReveal>
        <div className="filter-list">
          {filters.map((x) => (
            <button
              className={`filter-btn ${filter === x ? 'selected' : ''}`}
              key={x}
              onClick={() => setFilter(x)}
            >
              {filter === x && (
                <motion.span
                  layoutId="certs-filter-pill"
                  className="filter-pill-bg"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="filter-btn-text">{x}</span>
            </button>
          ))}
        </div>
      </section>
      <div className="grid certificates-grid">
        {items.map((x) => (
          <CertificateCard key={x.slug} item={x} />
        ))}
      </div>
    </>
  );
}
