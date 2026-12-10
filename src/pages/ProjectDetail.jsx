import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Github, ExternalLink, ChevronRight, X,
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { projects, getSkillsForProject } from '../data/portfolio';
import { Tag, Eyebrow, CheckList, ProjectImage } from '../components/UI';
import SkillIcon from '../components/SkillIcon';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

const CHART_PALETTE = ['#E4E4E7', '#A1A1AA', '#6B8E7B', '#52525B', '#3F3F46'];

function NotFound() {
  return (
    <section className="not-found">
      <h1>Project not found.</h1>
      <p>The project you requested does not exist.</p>
      <Link className="button" to="/projects">Back to projects</Link>
    </section>
  );
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: 'var(--paper)',
          border: '1px solid var(--line)',
          borderRadius: 8,
          padding: '8px 14px',
          boxShadow: 'var(--shadow)',
          fontSize: 13,
          color: 'var(--ink)',
        }}
      >
        <strong>{payload[0].name}</strong>: {payload[0].value}%
      </div>
    );
  }
  return null;
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const [lightbox, setLightbox] = useState(null);
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;

  const i = projects.indexOf(p);
  const usedSkills = getSkillsForProject(p.slug);
  const prev = projects[i - 1];
  const next = projects[i + 1];

  return (
    <>
      <Seo title={p.title} description={p.description} />

      <section className="detail-head">
        <Link className="back" to="/projects"><ArrowLeft size={16} /> Back to projects</Link>
        <ScrollReveal>
          <div className="detail-hero">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Eyebrow>{p.category}</Eyebrow>
                {p.date && <span className="card-date">{p.date}</span>}
              </div>
              <h1>{p.title}</h1>
              <p className="lead">{p.tagline}</p>
              <div className="link-row">
                <a className="button button--secondary" href={p.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={16} /> Source code
                </a>
                {p.liveUrl && (
                  <a className="button" href={p.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink size={16} /> Live demo
                  </a>
                )}
              </div>
            </div>
            <ProjectImage
              src={p.thumbnail}
              alt={`${p.title} preview`}
              title={p.title}
              category={p.category}
              variant="detail"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* ── Screenshots Gallery ── */}
      {p.screenshots.length > 1 && (
        <ScrollReveal>
          <section>
            <h2>Screenshots</h2>
            <div className="screenshot-gallery">
              {p.screenshots.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`${p.title} screenshot ${idx + 1}`}
                  loading="lazy"
                  onClick={() => setLightbox(src)}
                />
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* ── Lightbox Modal ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button className="lightbox-close" aria-label="Close preview" onClick={() => setLightbox(null)}>
              <X size={20} />
            </button>
            <motion.img
              src={lightbox}
              alt={`${p.title} fullscreen preview`}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Overview + Tech sidebar ── */}
      <ScrollReveal>
        <section className="detail-grid">
          <article>
            <h2>Project overview</h2>
            <p>{p.overview}</p>
            <h3>Problem statement</h3>
            <p>{p.problem}</p>
            <h3>Solution</h3>
            <p>{p.solution}</p>
            <h3>Key features</h3>
            <CheckList items={p.features} />
          </article>
          <aside className="side-card">
            <h3>Technology stack</h3>
            {p.techStack ? (
              Object.entries(p.techStack).map(([group, techs]) => (
                <div key={group} style={{ marginBottom: 12 }}>
                  <small className="side-group-label">{group}</small>
                  <div className="tags">
                    {techs.map((x) => <Tag key={x}>{x}</Tag>)}
                  </div>
                </div>
              ))
            ) : (
              <div className="tags">
                {p.technologies.map((x) => <Tag key={x}>{x}</Tag>)}
              </div>
            )}
            {usedSkills.length > 0 && (
              <>
                <h3 style={{ marginTop: 18 }}>Skills used</h3>
                {usedSkills.map((s) => (
                  <Link className="text-link" to={`/skills/${s.slug}`} key={s.slug}>
                    <SkillIcon skill={s} size={16} /> {s.name} <ChevronRight size={15} />
                  </Link>
                ))}
              </>
            )}
          </aside>
        </section>
      </ScrollReveal>

      {/* ── Technology Usage Chart ── */}
      <ScrollReveal>
        <section>
          <h2>Technology usage distribution</h2>
          <p className="muted">Estimated contribution by technology for this project; these values are not measured codebase statistics.</p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={p.distribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={110}
                  paddingAngle={3}
                  dataKey="value"
                  nameKey="name"
                  stroke="var(--paper)"
                  strokeWidth={2}
                >
                  {p.distribution.map((entry, idx) => (
                    <Cell key={idx} fill={CHART_PALETTE[idx % CHART_PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="middle"
                  align="right"
                  layout="vertical"
                  iconType="circle"
                  iconSize={10}
                  formatter={(value, entry) => (
                    <span style={{ color: 'var(--ink)', fontSize: 13, fontWeight: 500 }}>
                      {value} — {entry.payload.value}%
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Architecture ── */}
      <ScrollReveal>
        <section>
          <h2>Architecture / Workflow</h2>
          <div className="workflow">
            {p.architecture.map((step, idx) => (
              <div key={step}>
                <span>{String(idx + 1).padStart(2, '0')}</span>
                {step}
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ── Challenges & Learnings ── */}
      <ScrollReveal>
        <section className="two-column detail-bottom">
          <article>
            <h2>Challenges</h2>
            <CheckList items={p.challenges} />
          </article>
          <article>
            <h2>Learnings</h2>
            <CheckList items={p.learnings} />
          </article>
        </section>
      </ScrollReveal>

      {/* ── Project Links ── */}
      <ScrollReveal>
        <section>
          <h2>Project Links</h2>
          <div className="link-row" style={{ marginBottom: 16 }}>
            <a className="button button--secondary" href={p.githubUrl} target="_blank" rel="noreferrer">
              <Github size={16} /> GitHub Repository
            </a>
            {p.liveUrl && (
              <a className="button" href={p.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink size={16} /> Live Deployment
              </a>
            )}
          </div>
        </section>
      </ScrollReveal>

      {/* ── Pager ── */}
      <div className="pager">
        {prev && (
          <Link to={`/projects/${prev.slug}`}><ArrowLeft size={15} /> {prev.title}</Link>
        )}
        {next && (
          <Link to={`/projects/${next.slug}`} style={{ marginLeft: 'auto' }}>{next.title} <ArrowRight size={15} /></Link>
        )}
      </div>
    </>
  );
}
