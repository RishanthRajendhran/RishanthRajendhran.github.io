import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { media, mediaProjectOrder } from '../data/media';
import { publications } from '../data/publications';

const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function Media() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  const groups = media.reduce((acc, item) => {
    const keys = item.projects || (item.project ? [item.project] : ['Other']);
    keys.forEach(key => {
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
    });
    return acc;
  }, {});

  const orderedGroups = Object.entries(groups).sort(([a], [b]) => {
    const ia = mediaProjectOrder.indexOf(a);
    const ib = mediaProjectOrder.indexOf(b);
    return (ia === -1 ? Infinity : ia) - (ib === -1 ? Infinity : ib);
  });

  return (
    <div className="container">
      <h2>Media</h2>
      {orderedGroups.map(([project, items]) => {
        const pub = publications.find(p => p.project === project);
        const featured = items.filter(m => m.featured);
        const additional = items.filter(m => !m.featured);
        const anchor = slugify(project);

        return (
          <section className="media-group" id={anchor} key={project}>
            <div className="media-group-header">
              <h3>{project}</h3>
              {pub && (
                <Link to={`/publications#${anchor}`} className="media-paper-link">
                  View paper →
                </Link>
              )}
            </div>
            {pub && <p className="media-paper-subtitle">{pub.title}</p>}

            {featured.length > 0 && (
              <div className="media-featured-list">
                {featured.map(m => (
                  <article className="media-card" key={`${m.outlet}-${m.title}`}>
                    <div className="media-card-top">
                      <span className="media-outlet">{m.outlet}</span>
                      <span className="media-badge">{m.kind}</span>
                      <span className="media-date">{m.date}</span>
                    </div>
                    <h4>
                      {m.link ? (
                        <a href={m.link} target="_blank" rel="noopener noreferrer">
                          {m.title}
                        </a>
                      ) : (
                        m.title
                      )}
                    </h4>
                    {(m.author || m.archiveLink) && (
                      <p className="media-author">
                        {m.author}
                        {m.author && m.archiveLink && ' · '}
                        {m.archiveLink && (
                          <a href={m.archiveLink} target="_blank" rel="noopener noreferrer">
                            no paywall
                          </a>
                        )}
                      </p>
                    )}
                    {m.audio && (
                      <audio controls preload="none" src={m.audio} className="media-audio" />
                    )}
                    {m.audioNotice && <p className="media-audio-notice">{m.audioNotice}</p>}
                  </article>
                ))}
              </div>
            )}

            {additional.length > 0 && (
              <>
                <p className="media-more-label">Additional coverage</p>
                <ul className="media-compact-list">
                  {additional.map(m => (
                    <li key={`${m.outlet}-${m.title}`}>
                      <span className="media-compact-outlet">{m.outlet}</span>
                      {' — '}
                      {m.link ? (
                        <a href={m.link} target="_blank" rel="noopener noreferrer">
                          {m.title}
                        </a>
                      ) : (
                        m.title
                      )}
                      <span className="media-compact-meta">
                        {' '}
                        ({[m.author, m.date].filter(Boolean).join(' · ')}
                        {m.archiveLink && (
                          <>
                            {' · '}
                            <a href={m.archiveLink} target="_blank" rel="noopener noreferrer">
                              no paywall
                            </a>
                          </>
                        )}
                        )
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
