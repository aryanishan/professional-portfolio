import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import ScrollReveal, { SpotlightCard } from './ScrollReveal';

/* ── Reusable UI atoms ─────────────────────────────────────────────────────── */

export function ProjectImage({ src, alt, title, category, loading, variant = 'card' }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  if (!src || imgError) {
    return (
      <div className={`image-fallback image-fallback--${variant}`} role="img" aria-label={alt || title}>
        {category && <span>{category}</span>}
        <strong>{title}</strong>
      </div>
    );
  }

  return <img src={src} alt={alt} loading={loading} onError={() => setImgError(true)} />;
}

export function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

export function Button({ to, children, secondary = false, href, ...rest }) {
  const cls = `button ${secondary ? 'button--secondary' : ''}`;
  if (href) {
    return (
      <a className={cls} href={href} {...rest}>
        {children} <ArrowRight size={15} />
      </a>
    );
  }
  return (
    <Link to={to} className={cls} {...rest}>
      {children} <ArrowRight size={15} />
    </Link>
  );
}

export function Eyebrow({ children, filled = false }) {
  return <span className={`eyebrow${filled ? ' filled' : ''}`}>{children}</span>;
}

export function SectionIntro({ eyebrow, title, children, action }) {
  return (
    <div className="section-intro">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
        {children && <p>{children}</p>}
      </div>
      {action}
    </div>
  );
}

export function ProjectCard({ item, index }) {
  const num = typeof index === 'number' ? String(index + 1).padStart(2, '0') : null;
  return (
    <ScrollReveal delay={(index || 0) % 3 * 0.08}>
      <SpotlightCard className="card project-card">
        <div className="card-media">
          <ProjectImage
            src={item.thumbnail}
            alt={`${item.title} preview`}
            title={item.title}
            category={item.category}
            loading="lazy"
            variant="card"
          />
          {num && <span className="card-index">{num}</span>}
        </div>
        <div className="card-content">
          <div className="card-meta">
            <Eyebrow>{item.category}</Eyebrow>
            {item.date && <span className="card-date">{item.date}</span>}
          </div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <div className="tags">
            {item.technologies.slice(0, 4).map((x) => (
              <Tag key={x}>{x}</Tag>
            ))}
          </div>
          <Link className="text-link" to={`/projects/${item.slug}`}>
            View case study <ArrowUpRight size={15} />
          </Link>
        </div>
      </SpotlightCard>
    </ScrollReveal>
  );
}

export function CertificateCard({ item }) {
  return (
    <ScrollReveal>
      <SpotlightCard className="card certificate-card">
        <div className="card-media">
          <ProjectImage
            src={item.image}
            alt={`${item.name} certificate`}
            title={item.name}
            category={item.organization}
            loading="lazy"
            variant="card"
          />
        </div>
        <div className="card-content">
          <Eyebrow>{item.category}</Eyebrow>
          <h3>{item.name}</h3>
          <p>{item.organization} · {item.issueDate}</p>
          <Link className="text-link" to={`/certifications/${item.slug}`}>
            View details <ChevronRight size={16} />
          </Link>
        </div>
      </SpotlightCard>
    </ScrollReveal>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="check-list">
      {items.map((x) => (
        <li key={x}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}
