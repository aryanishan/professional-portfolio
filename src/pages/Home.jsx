import { Link } from 'react-router-dom';
import { ArrowRight, Award, ChevronRight, Code, Trophy, GraduationCap } from 'lucide-react';
import {
  profile, stats, skills, projects, certifications, achievements,
} from '../data/portfolio';
import { Button, Eyebrow, SectionIntro, ProjectCard, CertificateCard, Tag } from '../components/UI';
import SkillIcon from '../components/SkillIcon';
import SkillMarquee from '../components/SkillMarquee';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

const achievementIcons = { code: Code, trophy: Trophy, graduation: GraduationCap };

export default function Home() {
  const topSkills = skills.filter(
    (s) => ['cpp', 'go', 'python', 'javascript', 'typescript', 'react', 'nextjs', 'node-js', 'postgresql', 'docker', 'tailwind-css', 'mongodb'].includes(s.slug)
  );

  return (
    <>
      <Seo title="Home" description="Portfolio of Aryan Gupta — full-stack developer and problem solver." />

      {/* ── Hero ── */}
      <section className="hero">
        <ScrollReveal className="hero-copy">
          <Eyebrow filled>Hey, I'm</Eyebrow>
          <h1>Aryan <em>Gupta</em></h1>
          <h2>{profile.role}</h2>
          <p>{profile.intro}</p>
          <div className="hero-actions">
            <Button to="/projects">View My Projects</Button>
            <Button secondary to="/contact">Contact Me</Button>
          </div>
          <div className="stats">
            {stats.map((x) => (
              <div key={x.label}>
                <strong>{x.value}</strong>
                <span>{x.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal className="portrait" delay={0.2}>
          <img src={profile.photo} alt="Aryan Gupta" />
        </ScrollReveal>
      </section>

      {/* ── Skill Marquee Bar ── */}
      <ScrollReveal>
        <SkillMarquee />
      </ScrollReveal>

      {/* ── Tech Stack ── */}
      <section>
        <ScrollReveal>
          <div className="split-heading">
            <div>
              <Eyebrow>Tech Stack</Eyebrow>
              <h2>Tools I use to build.</h2>
            </div>
            <Button secondary to="/skills">Explore Skills</Button>
          </div>
        </ScrollReveal>
        <div className="tech-row">
          {topSkills.map((s, i) => (
            <ScrollReveal key={s.slug} delay={i * 0.05}>
              <Link to={`/skills/${s.slug}`} className="tech-item">
                <SkillIcon skill={s} size={22} />
                {s.name}
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Featured Projects ── */}
      <section>
        <ScrollReveal>
          <SectionIntro
            eyebrow="Selected work"
            title="Featured Projects"
            action={<Button secondary to="/projects">All Projects</Button>}
          >
            A few projects that reflect how I turn ideas into working experiences.
          </SectionIntro>
        </ScrollReveal>
        <div className="grid projects-grid">
          {projects.slice(0, 3).map((x) => (
            <ProjectCard key={x.slug} item={x} />
          ))}
        </div>
      </section>

      {/* ── Achievements ── */}
      <section>
        <ScrollReveal>
          <SectionIntro eyebrow="Milestones" title="Achievements">
            Key accomplishments that reflect my dedication to growth and learning.
          </SectionIntro>
        </ScrollReveal>
        <div className="grid achievements-grid">
          {achievements.map((a, i) => {
            const Icon = achievementIcons[a.icon] || Trophy;
            return (
              <ScrollReveal key={a.title} delay={i * 0.1}>
                <div className="achievement-card">
                  <div className="achievement-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── Certifications ── */}
      <section>
        <ScrollReveal>
          <SectionIntro eyebrow="Credentials" title="Certifications">
            A collection of completed learning milestones.
          </SectionIntro>
          <div className="mini-list">
            {certifications.slice(0, 3).map((x) => (
              <Link to={`/certifications/${x.slug}`} key={x.slug}>
                <Award />
                <span>
                  <b>{x.name}</b>
                  <small>{x.organization} · {x.issueDate}</small>
                </span>
                <ChevronRight />
              </Link>
            ))}
          </div>
          <Button secondary to="/certifications">All Certifications</Button>
        </ScrollReveal>
      </section>

      {/* ── About Preview ── */}
      <ScrollReveal>
        <section>
          <div className="about-card">
            <img src={profile.photo} alt="Aryan Gupta" />
            <div>
              <Eyebrow>About me</Eyebrow>
              <h2>A developer with a passion for <em>building.</em></h2>
              <p>I enjoy solving complex problems, creating useful products, and continuously learning new skills.</p>
              <Button secondary to="/about">More About Me</Button>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Contact CTA ── */}
      <ScrollReveal>
        <section className="cta">
          <Eyebrow>Let's connect</Eyebrow>
          <h2>Have a project in mind?</h2>
          <p>I'd love to hear from you.</p>
          <Button to="/contact">Get In Touch</Button>
        </section>
      </ScrollReveal>
    </>
  );
}
