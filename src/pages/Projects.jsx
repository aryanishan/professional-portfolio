import { useState } from 'react';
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
          <SectionIntro eyebrow="My Work" title="Projects">
            A selection of projects built to solve real product and machine-learning problems.
          </SectionIntro>
        </ScrollReveal>
        <div className="toolbar">
          <div className="filter-list">
            {filters.map((x) => (
              <button className={filter === x ? 'selected' : ''} key={x} onClick={() => setFilter(x)}>
                {x}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={17} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" />
          </label>
        </div>
      </section>
      <div className="grid projects-grid">
        {items.length ? (
          items.map((x) => <ProjectCard key={x.slug} item={x} />)
        ) : (
          <p className="empty">No projects match this search.</p>
        )}
      </div>
    </>
  );
}
