import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Newspaper, PenLine } from 'lucide-react';
import { posts } from '../data/posts';

// Blog / Noticias — UI editorial inspirada en PPC Land:
// lista densa y limpia, filtros por categoría en chips, artículo
// destacado arriba, metadatos de fecha y tiempo de lectura.

const formatDate = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' });
};

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<string>('Todas');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(posts.map((p) => p.category)));
    return ['Todas', ...cats];
  }, []);

  const filtered = useMemo(
    () =>
      [...posts]
        .sort((a, b) => (a.date < b.date ? 1 : -1))
        .filter((p) => activeCategory === 'Todas' || p.category === activeCategory),
    [activeCategory]
  );

  const featured = activeCategory === 'Todas' ? filtered.find((p) => p.featured) ?? filtered[0] : null;
  const rest = featured ? filtered.filter((p) => p.slug !== featured.slug) : filtered;

  return (
    <div className="min-h-screen bg-space-950 text-frost">
      {/* Header de sección */}
      <header className="border-b border-star-light/15 bg-space-900/60">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <span className="eyebrow">Blog · Noticias curadas</span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-5 mb-3 leading-tight">
            Señal, no <span className="glow">ruido</span>.
          </h1>
          <p className="text-ice max-w-2xl">
            Noticias curadas, resúmenes y análisis sobre paid media, IA, data y desarrollo web.
            Lo que vale la pena leer, en minutos.
          </p>
        </div>
      </header>

      {/* Filtros por categoría */}
      <div className="sticky top-0 z-20 bg-space-950/85 backdrop-blur-md border-b border-star-light/15">
        <div className="max-w-5xl mx-auto px-6 py-4 flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-colors border ${
                activeCategory === cat
                  ? 'bg-star text-frost border-star shadow-star'
                  : 'text-muted border-star-light/15 hover:border-star-light/45 hover:text-ice'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Destacado */}
        {featured && (
          <Link
            to={`/blog/${featured.slug}`}
            className="card-galaxy block p-8 md:p-10 mb-10 relative overflow-hidden group"
          >
            <div
              className="absolute inset-0 opacity-60 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 70% 60% at 80% -10%, rgba(27,46,102,.8), transparent 70%)',
              }}
            />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10.5px] font-bold uppercase tracking-widest text-star-light bg-star/10 border border-star-light/15 rounded-full px-3 py-1">
                  {featured.category}
                </span>
                <span className="text-xs text-muted">{formatDate(featured.date)}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold mb-3 group-hover:text-star-light transition-colors">
                {featured.title}
              </h2>
              <p className="text-ice max-w-3xl mb-4">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {featured.readTime} de lectura
                </span>
                <span>{featured.author}</span>
              </div>
            </div>
          </Link>
        )}

        {/* Lista editorial */}
        <div className="divide-y divide-star-light/10">
          {rest.map((post) => (
            <article key={post.slug} className="py-7 group">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[10.5px] font-bold uppercase tracking-widest text-star-light bg-star/10 border border-star-light/15 rounded-full px-3 py-1">
                  {post.category}
                </span>
                <span className="text-xs text-muted">{formatDate(post.date)}</span>
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  {post.type === 'noticia' ? (
                    <>
                      <Newspaper className="w-3.5 h-3.5" /> Noticia curada
                    </>
                  ) : (
                    <>
                      <PenLine className="w-3.5 h-3.5" /> Artículo
                    </>
                  )}
                </span>
              </div>
              <Link to={`/blog/${post.slug}`}>
                <h3 className="text-xl font-extrabold mb-2 group-hover:text-star-light transition-colors">
                  {post.title}
                </h3>
              </Link>
              <p className="text-muted text-sm max-w-3xl mb-3">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {post.readTime}
                </span>
                {post.sourceUrl && (
                  <a
                    href={post.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-star-light hover:text-star transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Fuente: {post.sourceName ?? 'ver original'}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {rest.length === 0 && !featured && (
          <p className="text-muted text-center py-20">
            Aún no hay entradas en esta categoría. Pronto habrá más.
          </p>
        )}
      </main>
    </div>
  );
}
