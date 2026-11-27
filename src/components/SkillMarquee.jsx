import { Link } from 'react-router-dom';
import SkillIcon from './SkillIcon';
import { skills } from '../data/portfolio';

export default function SkillMarquee() {
  // Pick the top skills for the marquee
  const marqueeSkills = skills.filter((s) => s.usages.length > 0 || ['cpp', 'kotlin', 'mysql', 'dsa', 'git'].includes(s.slug));
  const doubled = [...marqueeSkills, ...marqueeSkills];

  return (
    <div className="skill-marquee-container">
      <div className="skill-marquee-track">
        {doubled.map((s, i) => (
          <Link to={`/skills/${s.slug}`} key={`${s.slug}-${i}`} className="skill-marquee-item">
            <SkillIcon skill={s} size={22} />
            <span>{s.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
