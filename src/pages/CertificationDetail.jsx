import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { certifications, getProject } from '../data/portfolio';
import { Tag, Eyebrow, CheckList, ProjectImage } from '../components/UI';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

export default function CertificationDetail() {
  const { slug } = useParams();
  const c = certifications.find((x) => x.slug === slug);

  if (!c) {
    return (
      <section className="not-found">
        <h1>Certification not found.</h1>
        <p>The certification you requested does not exist.</p>
        <Link className="button" to="/certifications">Back to certifications</Link>
      </section>
    );
  }

  const relatedProjects = c.relatedProjects
    .map((slug) => getProject(slug))
    .filter(Boolean);

  return (
    <>
      <Seo title={c.name} description={`Details for ${c.name}.`} />

      <section className="detail-head">
        <Link className="back" to="/certifications"><ArrowLeft size={16} /> Back to certifications</Link>
        <ScrollReveal>
          <div className="certificate-detail">
            <div>
              <Eyebrow>{c.category}</Eyebrow>
              <h1>{c.name}</h1>
              <p className="lead">{c.organization} · Completed {c.issueDate}</p>
              {c.credentialId && <p>Credential ID: {c.credentialId}</p>}
              {c.verificationUrl && (
                <a className="text-link" href={c.verificationUrl} target="_blank" rel="noreferrer">
                  Verify credential <ExternalLink size={15} />
                </a>
              )}
            </div>
            <a href={c.image} target="_blank" rel="noopener noreferrer">
              <ProjectImage
                src={c.image}
                alt={`${c.name} certificate`}
                title={c.name}
                category={c.organization}
                variant="detail"
              />
            </a>
          </div>
        </ScrollReveal>
      </section>

      <ScrollReveal>
        <section className="detail-grid">
          <article>
            <h2>What I learned</h2>
            {c.learningOutcomes.length > 0 ? (
              <CheckList items={c.learningOutcomes} />
            ) : (
              <p className="muted">
                Detailed learning outcomes were not supplied with this certificate and can be added to the centralized certification data.
              </p>
            )}
          </article>
          <aside className="side-card">
            <h3>Skills acquired</h3>
            <div className="tags">
              {c.skills.map((x) => <Tag key={x}>{x}</Tag>)}
            </div>
          </aside>
        </section>
      </ScrollReveal>

      {/* ── Related Projects ── */}
      {relatedProjects.length > 0 && (
        <ScrollReveal>
          <section>
            <h2>Related Projects</h2>
            <div className="usage-list">
              {relatedProjects.map((p) => (
                <Link to={`/projects/${p.slug}`} key={p.slug} className="usage-item">
                  <ProjectImage src={p.thumbnail} alt="" title={p.title} variant="thumb" />
                  <div>
                    <Eyebrow>{p.title}</Eyebrow>
                    <p>{p.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}
    </>
  );
}
