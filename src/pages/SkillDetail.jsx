import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { skills, getProjectsForSkill, getSkill } from '../data/portfolio';
import { Tag, Eyebrow, ProjectImage } from '../components/UI';
import SkillIcon from '../components/SkillIcon';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

export default function SkillDetail() {
  const { slug } = useParams();
  const s = getSkill(slug);

  if (!s) {
    return (
      <section className="not-found">
        <h1>Skill not found.</h1>
        <p>The skill you requested does not exist.</p>
        <Link className="button" to="/skills">Back to skills</Link>
      </section>
    );
  }

  const projectUsages = getProjectsForSkill(slug);
  const related = skills.filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 5);

  return (
    <>
      <Seo title={s.name} description={s.description} />

      <section className="detail-head">
        <Link className="back" to="/skills"><ArrowLeft size={16} /> Back to skills</Link>
        <ScrollReveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
            <SkillIcon skill={s} size={40} />
            <div>
              <Eyebrow>{s.category}</Eyebrow>
              <h1>{s.name}</h1>
            </div>
          </div>
          <p className="lead">{s.description}</p>
        </ScrollReveal>
      </section>

      <ScrollReveal>
        <section className="detail-grid">
          <article>
            <h2>What I know</h2>
            <p>{s.description}</p>
            <h3>Concepts I've worked with</h3>
            <div className="tags">
              {s.concepts.map((x) => <Tag key={x}>{x}</Tag>)}
            </div>
          </article>
          <aside className="side-card">
            <h3>Related technologies</h3>
            <div className="related-skills-list">
              {related.map((r) => (
                <Link to={`/skills/${r.slug}`} key={r.slug} className="related-skill-item">
                  <SkillIcon skill={r} size={18} />
                  <span>{r.name}</span>
                </Link>
              ))}
            </div>
          </aside>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section>
          <h2>Project usage</h2>
          {projectUsages.length > 0 ? (
            <div className="usage-list">
              {projectUsages.map(({ project, detail }) => (
                <Link to={`/projects/${project.slug}`} key={project.slug} className="usage-item">
                  <ProjectImage
                    src={project.thumbnail}
                    alt={`${project.title} thumbnail`}
                    title={project.title}
                    variant="thumb"
                  />
                  <div>
                    <Eyebrow>{project.title}</Eyebrow>
                    <p>{detail}</p>
                  </div>
                  <ChevronRight />
                </Link>
              ))}
            </div>
          ) : (
            <p className="muted">No linked project is recorded yet for this foundational skill.</p>
          )}
        </section>
      </ScrollReveal>
    </>
  );
}
