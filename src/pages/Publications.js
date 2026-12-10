import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { personal }     from '../data/personal';
import { publications } from '../data/publications';
import { media }        from '../data/media';

const stripMark = name => name.replace(/\*+$/, '');
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function Publications() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <div className="container">
        <h2>Publications</h2>
        <div className="publications-grid">
            {[...publications]
            .sort((a, b) => {
                const d = new Date(b.date) - new Date(a.date);
                if (d !== 0) return d;
                const af = stripMark(a.authors[0]) === personal.name ? -1 : 1;
                const bf = stripMark(b.authors[0]) === personal.name ? -1 : 1;
                return af - bf;
            })
            .map(pub => {
                const anchor = pub.project ? slugify(pub.project) : undefined;
                const coverage = pub.project
                  ? media.filter(m => (m.projects || (m.project ? [m.project] : [])).includes(pub.project))
                  : [];
                const featured = coverage.filter(m => m.featured);
                const extraCount = coverage.length - featured.length;
                const mediaSummary = featured.length > 0
                  ? `${featured.map(m => m.outlet.replace(/\s*\(News\)$/i, '')).join(', ')}${extraCount > 0 ? ` + ${extraCount} more` : ''}`
                  : coverage.map(m => m.outlet.replace(/\s*\(News\)$/i, '')).join(', ');

                return (
                <div className="publication-card" id={anchor} key={pub.id}>
                <h3>
                    <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                    {pub.title}
                    </a>
                </h3>
                <p className="pub-authors">
                    {pub.authors.map((author, idx) => (
                    <span key={idx}>
                        {stripMark(author) === personal.name
                        ? <strong>{author}</strong>
                        : author}
                        {idx < pub.authors.length - 1 && ', '}
                    </span>
                    ))}
                </p>
                {pub.authors.some(a => a.endsWith('*')) && (
                  <p className="pub-meta" style={{ fontSize: '0.85em', opacity: 0.75 }}>
                    * Equal contribution
                  </p>
                )}
                <p className="pub-meta">
                    {pub.conf} — {pub.id}
                </p>
                <p className="pub-meta">
                    <strong><a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                    Paper
                    </a></strong>
                    {pub.github && (
                      <> / <strong><a href={pub.github} target="_blank" rel="noopener noreferrer">Github</a></strong></>
                    )}
                    {pub.website && (
                      <> / <strong><a href={pub.website} target="_blank" rel="noopener noreferrer">Website</a></strong></>
                    )}
                    {pub.hf && (
                      <> / <strong><a href={pub.hf} target="_blank" rel="noopener noreferrer">HuggingFace</a></strong></>
                    )}
                </p>
                {coverage.length > 0 && (
                  <p className="pub-media">
                    <strong>Media:</strong>{' '}
                    <Link to={`/media#${anchor}`}>{mediaSummary}</Link>
                  </p>
                )}
                </div>
                );
            })}
        </div>
    </div>
  );
}
