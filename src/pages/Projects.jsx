import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { projects } from '../data/portfolio';
import { SectionIntro, ProjectCard } from '../components/UI';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

const filters = ['All', 'Full Stack', 'Frontend', 'Backend', 'DevOps', 'AI/ML', 'Other'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const items = projects.filter((x) => {
    const matchCategory = filter === 'All' || x.category === filter;
    const matchQuery = `${x.title} ${x.description} ${x.technologies.join(' ')}`.toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <>
      <Seo title="Projects" description="Project work by Aryan Gupta." />
      <section className="page-head">
        <ScrollReveal>
          <SectionIntro eyebrow="Selected Work" title="Projects">
            Systems and applications built across full-stack engineering, AI/ML, and creative tooling.
          </SectionIntro>
        </ScrollReveal>
        <div className="toolbar">
          <div className="filter-list">
            {filters.map((x) => (
              <button
                className={`filter-btn ${filter === x ? 'selected' : ''}`}
                key={x}
                onClick={() => setFilter(x)}
              >
                {filter === x && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="filter-btn-text">{x}</span>
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={16} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" />
          </label>
        </div>
      </section>
      <div className="grid projects-grid">
        {items.length ? (
          items.map((x, idx) => <ProjectCard key={x.slug} item={x} index={idx} />)
        ) : (
          <p className="empty">No projects match this search.</p>
        )}
      </div>
    </>
  );
}
