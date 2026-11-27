import { useState } from 'react';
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
          <SectionIntro eyebrow="My credentials" title="Certifications">
            A record of completed technical learning milestones.
          </SectionIntro>
        </ScrollReveal>
        <div className="filter-list">
          {filters.map((x) => (
            <button className={filter === x ? 'selected' : ''} key={x} onClick={() => setFilter(x)}>
              {x}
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
