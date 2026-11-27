import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { skills, getProject } from '../data/portfolio';
import { SectionIntro, Eyebrow } from '../components/UI';
import SkillIcon from '../components/SkillIcon';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

export default function Skills() {
  const groups = skills.reduce((all, s) => {
    if (!all[s.category]) all[s.category] = [];
    all[s.category].push(s);
    return all;
  }, {});

  return (
    <>
      <Seo title="Skills" description="Technical skills and project usage by Aryan Gupta." />
      <section className="page-head">
        <ScrollReveal>
          <SectionIntro eyebrow="Technical toolkit" title="Skills & Technologies">
            Click a skill to see how it has been applied in actual projects.
          </SectionIntro>
        </ScrollReveal>
      </section>

      {Object.entries(groups).map(([name, list]) => (
        <section className="skill-section" key={name}>
          <ScrollReveal>
            <h2>{name}</h2>
          </ScrollReveal>
          <div className="grid skills-grid">
            {list.map((s, i) => (
              <ScrollReveal key={s.slug} delay={i * 0.05}>
                <Link to={`/skills/${s.slug}`} className="skill-card">
                  <SkillIcon skill={s} size={28} />
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.description}</p>
                    <small>
                      {s.usages.length
                        ? `${s.usages.length} project${s.usages.length > 1 ? 's' : ''} used`
                        : 'Foundation'}
                    </small>
                  </div>
                  <ChevronRight size={18} />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
