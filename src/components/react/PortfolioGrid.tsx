import { useMemo, useState } from 'react';

export interface PortfolioItem {
  slug: string;
  href: string;
  title: string;
  category: string;
  location: string;
  year: number;
  image: { src: string; srcset?: string; width: number; height: number; alt: string };
}

interface Props {
  items: PortfolioItem[];
  allLabel?: string;
  filterLabel?: string;
}

export default function PortfolioGrid({ items, allLabel = 'Todos', filterLabel = 'Filtrar proyectos por categoría' }: Props) {
  const ALL = allLabel;
  const categories = useMemo(() => [ALL, ...new Set(items.map((i) => i.category))], [items, ALL]);
  const [active, setActive] = useState(ALL);
  const visible = active === ALL ? items : items.filter((i) => i.category === active);

  return (
    <div className="portfolio">
      <div className="filters" role="group" aria-label={filterLabel}>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className="filter"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="grid">
        {visible.map((item, idx) => (
          <li key={item.slug} className="card">
            <a href={item.href} className="card__link">
              <figure className="card__media">
                <img
                  src={item.image.src}
                  srcSet={item.image.srcset}
                  sizes="(min-width: 900px) 50vw, 100vw"
                  width={item.image.width}
                  height={item.image.height}
                  alt={item.image.alt}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </figure>
              <div className="card__meta">
                <h3 className="card__title">{item.title}</h3>
                <p className="card__info">
                  {item.category} · {item.location} · {item.year}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
