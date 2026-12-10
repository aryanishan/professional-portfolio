import { GraduationCap, MapPin, Target, BookOpen } from 'lucide-react';
import { profile, stats, education, training, achievements, softSkills } from '../data/portfolio';
import { Tag, Eyebrow, Button } from '../components/UI';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

export default function About() {
  return (
    <>
      <Seo title="About" description="About Aryan Gupta." />

      {/* ── Hero ── */}
      <ScrollReveal>
        <section className="about-page">
          <div className="portrait">
            <img src={profile.photo} alt="Aryan Gupta" />
          </div>
          <div>
            <Eyebrow>About me</Eyebrow>
            <h1>A developer building useful, thoughtful software.</h1>
            <p>
              I'm Aryan Gupta, a Computer Science (Data Science) student at Lovely Professional University.
              I work across full-stack web development, machine learning, and practical problem solving.
            </p>
            <p>
              I enjoy the process of turning a complex idea into a clear experience — whether that
              means a full-stack learning platform, a career analytics tool, or a machine-learning pipeline.
              My goal is to keep building reliable products and contributing to teams solving meaningful problems.
            </p>
            <div className="stats compact">
              {stats.map((x) => (
                <div key={x.label}>
                  <strong>{x.value}</strong>
                  <span>{x.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Education ── */}
      <ScrollReveal>
        <section>
          <h2>Education</h2>
          <div className="education-list">
            {education.map((e, i) => (
              <div className="info-card" key={i}>
                <GraduationCap />
                <div>
                  <h3>{e.institution}</h3>
                  <p>{e.degree}{e.field ? ` — ${e.field}` : ''}</p>
                  <p>{e.score}</p>
                  {e.coursework && (
                    <p style={{ fontSize: 13, marginTop: 6 }}>
                      <strong>Relevant Coursework:</strong> {e.coursework}
                    </p>
                  )}
                  <small>
                    <MapPin size={12} style={{ display: 'inline', verticalAlign: -1 }} /> {e.location} · {e.period}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ── Training ── */}
      <ScrollReveal>
        <section>
          <h2>Training</h2>
          <div className="education-list">
            {training.map((t, i) => (
              <div className="info-card" key={i}>
                <BookOpen />
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.organization}</p>
                  <p>{t.summary}</p>
                  <small>
                    <MapPin size={12} style={{ display: 'inline', verticalAlign: -1 }} /> {t.location} · {t.period}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ── Soft Skills ── */}
      <ScrollReveal>
        <section>
          <h2>Soft Skills</h2>
          <div className="tags" style={{ marginTop: 10 }}>
            {softSkills.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ── Interests & Goals ── */}
      <ScrollReveal>
        <section className="two-column">
          <article>
            <h2>Technical Interests</h2>
            <div className="tags" style={{ marginTop: 10 }}>
              <Tag>Full-stack Development</Tag>
              <Tag>AI / Machine Learning</Tag>
              <Tag>Cloud & DevOps</Tag>
              <Tag>Data-driven Products</Tag>
              <Tag>Open Source</Tag>
              <Tag>Problem Solving</Tag>
            </div>
          </article>
          <article>
            <h2>Career Goals</h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.75, fontSize: 15 }}>
              My goal is to keep building reliable products, deepen my engineering practice,
              and contribute to teams solving meaningful problems. I'm passionate about creating
              software that makes a real difference in people's lives.
            </p>
          </article>
        </section>
      </ScrollReveal>

      {/* ── Achievements ── */}
      <ScrollReveal>
        <section>
          <h2>Achievements</h2>
          <div className="education-list">
            {achievements.map((a, i) => (
              <div className="info-card" key={i}>
                <Target />
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ── Personal Interests ── */}
      <ScrollReveal>
        <section>
          <h2>Beyond Code</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.75, fontSize: 15, maxWidth: 650 }}>
            When I'm not coding, I enjoy exploring new technologies, participating in hackathons,
            and solving algorithmic challenges on LeetCode and GeeksforGeeks. I believe in continuous
            learning and actively pursue certifications to stay current with industry trends.
          </p>
        </section>
      </ScrollReveal>
    </>
  );
}
