import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronRight, Code, Trophy, GraduationCap, ArrowDown, Eye } from 'lucide-react';
import {
  profile, stats, skills, projects, certifications, achievements,
} from '../data/portfolio';
import { Button, Eyebrow, SectionIntro, ProjectCard } from '../components/UI';
import SkillIcon from '../components/SkillIcon';
import SkillMarquee from '../components/SkillMarquee';
import ScrollReveal, { TextMaskReveal, SpotlightCard } from '../components/ScrollReveal';
import Seo from '../components/Seo';

const achievementIcons = { code: Code, trophy: Trophy, graduation: GraduationCap };
const EASE = [0.22, 1, 0.36, 1];

export default function Home() {
  const [scrolled, setScrolled] = useState(() => (typeof window !== 'undefined' ? window.scrollY > 30 : false));
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 30;
      if (next) hasScrolledRef.current = true;
      setScrolled(next);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const topSkills = skills.filter(
    (s) => [
      'cpp', 'go', 'python', 'javascript', 'typescript', 'react',
      'nextjs', 'node-js', 'postgresql', 'mysql', 'docker', 'tailwind-css',
    ].includes(s.slug)
  );

  return (
    <>
      <Seo title="Home" description="Portfolio of Aryan Gupta — engineer and full-stack developer." />

      {/* ── Architectural Hero Stage ── */}
      <section className="hero-stage">
        <div className="hero-statement">
          <motion.div
            className="hero-name"
            initial={{ opacity: 0, y: 12, letterSpacing: '0.22em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.36em' }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            ARYAN GUPTA
          </motion.div>

          <div className="hero-headline" aria-label="Engineer ~ Developer">
            <div className="hero-line hero-line--top">
              <h1>
                <TextMaskReveal delay={0.12}>Engineer</TextMaskReveal>
              </h1>
              <motion.span
                className="hero-rule"
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
              />
            </div>
            <div className="hero-line hero-line--bottom">
              <motion.span
                className="hero-tilde"
                aria-hidden="true"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
              >
                ~
              </motion.span>
              <span className="hero-dev">
                <TextMaskReveal delay={0.26}>Developer</TextMaskReveal>
              </span>
            </div>
          </div>

          <motion.div
            className="hero-sub"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5, ease: EASE }}
          >
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <Button to="/projects">View Projects</Button>
              <Button secondary to="/contact">Get In Touch</Button>
              <a
                className="button button--secondary"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Eye size={15} /> View CV
              </a>
            </div>
            <div className="stats hero-stats">
              {stats.map((x) => (
                <div key={x.label}>
                  <strong>{x.value}</strong>
                  <span>{x.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {!scrolled && (
            <motion.a
              href="#selected-work"
              className="scroll-cue"
              initial={{ opacity: 0, y: 6 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: hasScrolledRef.current ? 0 : 0.85, duration: 0.45, ease: EASE },
              }}
              exit={{ opacity: 0, y: 10, transition: { duration: 0.22, ease: EASE } }}
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={14} />
            </motion.a>
          )}
        </AnimatePresence>
      </section>

      {/* ── Skill Marquee Bar ── */}
      <ScrollReveal>
        <SkillMarquee />
      </ScrollReveal>

      {/* ── Featured Projects ── */}
      <section id="selected-work">
        <ScrollReveal>
          <SectionIntro
            eyebrow="01 / Selected Work"
            title="Featured Projects"
            action={<Button secondary to="/projects">All Projects ({projects.length})</Button>}
          >
            A few systems built to turn complex product workflows into fast, reliable experiences.
          </SectionIntro>
        </ScrollReveal>
        <div className="grid projects-grid">
          {projects.slice(0, 3).map((x, i) => (
            <ProjectCard key={x.slug} item={x} index={i} />
          ))}
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section>
        <ScrollReveal>
          <div className="split-heading">
            <div>
              <Eyebrow>02 / Tech Stack</Eyebrow>
              <h2>Tools I build with.</h2>
            </div>
            <Button secondary to="/skills">Explore All {skills.length} Skills</Button>
          </div>
        </ScrollReveal>
        <div className="tech-row">
          {topSkills.map((s, i) => (
            <ScrollReveal key={s.slug} delay={i * 0.035}>
              <Link to={`/skills/${s.slug}`} className="tech-item">
                <SkillIcon skill={s} size={20} />
                <span>{s.name}</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Achievements ── */}
      <section>
        <ScrollReveal>
          <SectionIntro eyebrow="03 / Milestones" title="Achievements">
            Key accomplishments reflecting consistency in competitive programming and engineering.
          </SectionIntro>
        </ScrollReveal>
        <div className="grid achievements-grid">
          {achievements.map((a, i) => {
            const Icon = achievementIcons[a.icon] || Trophy;
            return (
              <ScrollReveal key={a.title} delay={i * 0.08}>
                <SpotlightCard className="achievement-card">
                  <div className="achievement-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── Certifications ── */}
      <section>
        <ScrollReveal>
          <SectionIntro
            eyebrow="04 / Credentials"
            title="Certifications"
            action={<Button secondary to="/certifications">All Certifications</Button>}
          >
            Verified technical credentials across AI, cloud platforms, and data systems.
          </SectionIntro>
          <div className="mini-list">
            {certifications.slice(0, 3).map((x) => (
              <Link to={`/certifications/${x.slug}`} key={x.slug}>
                <Award size={18} />
                <span>
                  <b>{x.name}</b>
                  <small>{x.organization} · {x.issueDate}</small>
                </span>
                <ChevronRight size={16} />
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ── About Preview ── */}
      <ScrollReveal>
        <section>
          <SpotlightCard className="about-card">
            <img src={profile.photo} alt="Aryan Gupta" />
            <div>
              <Eyebrow>05 / About Me</Eyebrow>
              <h2>A builder focused on clean architecture & craft.</h2>
              <p>{profile.intro}</p>
              <Button secondary to="/about">More About Me</Button>
            </div>
          </SpotlightCard>
        </section>
      </ScrollReveal>

      {/* ── Contact CTA ── */}
      <ScrollReveal>
        <section className="cta">
          <Eyebrow>06 / Connect</Eyebrow>
          <h2>Have a project or role in mind?</h2>
          <p>Always open to discussing full-stack engineering, systems, and new opportunities.</p>
          <Button to="/contact">Get In Touch</Button>
        </section>
      </ScrollReveal>
    </>
  );
}
