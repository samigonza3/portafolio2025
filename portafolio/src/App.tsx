import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import {
  Megaphone,
  Code2,
  Send,
  Database,
  Linkedin,
  ArrowRight,
  Mail,
  GraduationCap,
} from 'lucide-react';
import BlogPost from './components/BlogPost';
import Blog from './components/Blog';
import GoogleAdsChecklist from './components/GoogleAdsChecklist';
import { posts } from './data/posts';

const services = [
  {
    title: 'Data Science',
    icon: <Database className="w-10 h-10 text-star-light" />,
    tag: 'Data',
    description:
      'Análisis predictivo, Machine Learning y visualización de datos para impulsar decisiones basadas en datos.',
  },
  {
    title: 'Marketing Digital',
    icon: <Megaphone className="w-10 h-10 text-star-light" />,
    tag: 'Marketing',
    description:
      'Estrategias SEM, Social Media Marketing, Growth CRO y análisis de métricas para maximizar tu presencia digital.',
  },
  {
    title: 'Full Stack Development',
    icon: <Code2 className="w-10 h-10 text-star-light" />,
    tag: 'Code',
    description:
      'Desarrollo web end-to-end con las últimas tecnologías, integrando Web3 y blockchain para soluciones innovadoras y descentralizadas.',
  },
];

const experiences = [
  {
    company: 'Smartmuscle Lab',
    position: 'Coord. de Marketing Digital',
    period: '2025',
    description:
      'Lideré la creación del ecosistema digital de Smart Muscle: desarrollamos un e‑commerce enfocado en conversión, activamos redes sociales con enfoque comercial, automatizamos procesos con IA, usamos analítica de datos para decisiones estratégicas y abrimos nuevos canales como marketplaces para diversificar ingresos.',
  },
  {
    company: 'Telefónica Hispam',
    position: 'Paid Media Specialist',
    period: '2022 - 2025',
    description:
      'Optimizé medios pagados en las operaciones de la región Hispanoamérica, maximizando ROI con modelos de atribución, automatización y audiencias first-party.',
  },
  {
    company: 'UNICEF Colombia',
    position: 'Paid Media Specialist',
    period: '2020 - 2022',
    description:
      'Ejecuté la estrategia de adquisición de donantes por el canal digital, superando metas con CRO, A/B testing y segmentación data-driven.',
  },
  {
    company: 'Digital57 - Digital Agency',
    position: 'Sr. Performance Strategist',
    period: '2019 - 2020',
    description:
      'Escalé campañas de performance para grandes marcas, optimizando CAC y ROAS con automatización y segmentación avanzada.',
  },
  {
    company: 'Banco de Occidente',
    position: 'CRO Growth Hacker',
    period: '2018 - 2019',
    description:
      'Mejoré la conversión en Occiauto Digital con Growth Hacking, A/B testing y optimización UX/UI, reduciendo drop-off y aumentando aprobaciones digitales del producto.',
  },
  {
    company: 'Freelance',
    position: 'Full Stack Digital Marketer',
    period: '2012 - Actualidad',
    description:
      'Fusiono Marketing, Data & Code para crear estrategias digitales integrales, optimizando adquisición, automatización y analítica avanzada.',
  },
];

const companies = [
  { name: 'Smartmuscle Lab', logo: '/OIP.webp' },
  { name: 'Telefonica Hispam', logo: '/Telefonica-Logo-500x281.png' },
  { name: 'UNICEF', logo: '/logo-UNICEF-500x281.png' },
  { name: 'Applebees', logo: '/applebees-png-logo-6501.png' },
  { name: 'CarSync', logo: '/logo_black.svg' },
  { name: 'Banco de Occidente', logo: '/Banco_de_Occidente_logo.png' },
  { name: 'El Bardo Bogotá', logo: '/el_bardo.webp' },
  { name: 'Learn English', logo: '/learn_english_international_logo.jpg' },
  { name: 'Tres Cuatro Cinco Bogotá', logo: '/tres_cuatro_cinco.webp' },
  { name: 'Tay Beach', logo: '/tay_beach.jpg' },
];

// Campo de estrellas animado (firma visual del sistema azul galaxia)
function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars: { x: number; y: number; r: number; a: number; da: number }[] = [];
    let raf = 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const density = (canvas.width * canvas.height) / 9000;
      stars = Array.from({ length: Math.floor(density) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.2,
        a: Math.random(),
        da: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? -1 : 1),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#7FA8FF';
      stars.forEach((s) => {
        s.a += s.da;
        if (s.a < 0 || s.a > 1) s.da *= -1;
        ctx.globalAlpha = Math.max(0, Math.min(1, s.a));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

function NavBar() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-space-950/75 border-b border-star-light/15">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-extrabold tracking-tight text-frost">
          Samuel González <span className="text-star-light">S.</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-semibold text-muted">
          <a href="/#servicios" className="hover:text-frost transition-colors hidden sm:block">
            Servicios
          </a>
          <a href="/#experiencia" className="hover:text-frost transition-colors hidden sm:block">
            Experiencia
          </a>
          <Link to="/blog" className="hover:text-frost transition-colors">
            Blog
          </Link>
          <a href="/#contacto" className="btn-star !px-5 !py-2 text-xs">
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-star-light/15 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} Samuel González · Data · Marketing · Code
        </p>
        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/samuelgonzalez/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-star-light transition-colors inline-flex items-center gap-2"
          >
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a
            href="/#contacto"
            className="hover:text-star-light transition-colors inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" /> Contacto
          </a>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    message: string;
    type: 'success' | 'error' | null;
  }>({ message: '', type: null });

  const latestPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    try {
      if (
        !import.meta.env.VITE_EMAILJS_SERVICE_ID ||
        !import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
        !import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      ) {
        throw new Error('Faltan las credenciales de EmailJS');
      }

      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current!,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setFormStatus({
        message: '¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.',
        type: 'success',
      });

      if (formRef.current) {
        formRef.current.reset();
      }
    } catch (error) {
      console.error('Error al enviar el email:', error);
      setFormStatus({
        message: 'Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.',
        type: 'error',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-space-950 text-frost">
      {/* ===== Hero ===== */}
      <section className="relative min-h-[86vh] flex items-center overflow-hidden">
        <Starfield />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% -10%, #1B2E66, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
          <span className="eyebrow">Paid Media · Data Science · Full Stack</span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] mt-6 mb-6">
            Samuel González S.
            <br />
            <span className="glow">Data</span> · Marketing · Code
          </h1>
          <p className="text-lg text-ice max-w-2xl mb-10">
            Más de 10 años convirtiendo datos en decisiones y campañas en resultados,
            para marcas como UNICEF, Telefónica y Banco de Occidente.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#servicios" className="btn-star">
              Explorar servicios <ArrowRight className="w-4 h-4" />
            </a>
            <Link to="/blog" className="btn-ghost">
              Leer el blog
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Servicios (bento) ===== */}
      <section id="servicios" className="py-24 bg-space-900">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-2">
            01 — Servicios
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12">
            Tres disciplinas, <span className="glow">un solo sistema</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {services.map((service, index) => (
              <div key={index} className="card-galaxy p-8">
                <span className="inline-block text-[10.5px] font-bold uppercase tracking-widest text-star-light bg-star/10 border border-star-light/15 rounded-full px-3 py-1 mb-5">
                  {service.tag}
                </span>
                <div className="mb-5">{service.icon}</div>
                <h3 className="text-xl font-extrabold mb-3">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Experiencia ===== */}
      <section id="experiencia" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-2">
            02 — Trayectoria
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12">
            Experiencia <span className="glow">probada</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {experiences.map((exp, index) => (
              <div key={index} className="card-galaxy p-7">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <h3 className="text-lg font-extrabold">{exp.company}</h3>
                  <span className="font-mono text-xs text-signal-teal whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-star-light text-sm font-bold mb-3">{exp.position}</p>
                <p className="text-muted text-sm leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Docencia ===== */}
      <section className="py-16 bg-space-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="card-galaxy p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 border-star-light/45">
            <GraduationCap className="w-12 h-12 text-star-light shrink-0" />
            <div>
              <h3 className="text-xl font-extrabold mb-2">Docencia universitaria</h3>
              <p className="text-ice text-sm leading-relaxed">
                Profesor de visualización de datos y manejo de plataformas digitales en
                universidades de Cali. No es teoría: es el sistema que aplico todos los días.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Marcas ===== */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-2 text-center">
            03 — Marcas
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-center">
            Marcas que <span className="glow">confiaron</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {companies.map((company, index) => (
              <div
                key={index}
                className="card-galaxy flex items-center justify-center p-6 bg-frost/95 h-24"
                title={company.name}
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-h-12 max-w-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Blog preview ===== */}
      <section className="py-24 bg-space-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
            <div>
              <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-2">
                04 — Blog
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold">
                Últimas <span className="glow">publicaciones</span>
              </h2>
            </div>
            <Link to="/blog" className="btn-ghost !py-2.5 text-xs">
              Ver todo el blog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {latestPosts.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="card-galaxy p-7 block">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10.5px] font-bold uppercase tracking-widest text-star-light bg-star/10 border border-star-light/15 rounded-full px-3 py-1">
                    {post.category}
                  </span>
                  <time className="text-xs text-muted">{post.date}</time>
                </div>
                <h3 className="text-lg font-extrabold mb-3 leading-snug">{post.title}</h3>
                <p className="text-muted text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                <span className="text-star-light text-sm font-semibold inline-flex items-center gap-2">
                  Leer más <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Contacto ===== */}
      <section id="contacto" className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-2 text-center">
            05 — Contacto
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-center">
            Hablemos de tu <span className="glow">proyecto</span>
          </h2>
          <p className="text-muted text-center mb-12">
            Cuéntame qué necesitas y te responderé lo antes posible.
          </p>
          <form ref={formRef} onSubmit={handleSubmit} className="card-galaxy p-8 md:p-10 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="user_name" className="block text-sm font-semibold text-ice mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  id="user_name"
                  name="user_name"
                  required
                  className="w-full rounded-xl bg-space-950 border border-star-light/15 px-4 py-3 text-frost placeholder-muted focus:border-star-light/45 focus:outline-none transition-colors"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="user_email" className="block text-sm font-semibold text-ice mb-2">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="user_email"
                  name="user_email"
                  required
                  className="w-full rounded-xl bg-space-950 border border-star-light/15 px-4 py-3 text-frost placeholder-muted focus:border-star-light/45 focus:outline-none transition-colors"
                  placeholder="tucorreo@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-ice mb-2">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full rounded-xl bg-space-950 border border-star-light/15 px-4 py-3 text-frost placeholder-muted focus:border-star-light/45 focus:outline-none transition-colors resize-y"
                placeholder="Cuéntame sobre tu proyecto..."
              />
            </div>
            <button type="submit" disabled={sending} className="btn-star w-full justify-center disabled:opacity-60">
              {sending ? 'Enviando...' : 'Enviar mensaje'} <Send className="w-4 h-4" />
            </button>
            {formStatus.type && (
              <p
                role="status"
                className={`text-sm text-center font-semibold ${
                  formStatus.type === 'success' ? 'text-signal-teal' : 'text-signal-amber'
                }`}
              >
                {formStatus.message}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/google-ads-checklist" element={<GoogleAdsChecklist />} />
        <Route path="/recursos/google-ads-checklist" element={<GoogleAdsChecklist />} />
      </Routes>
      <Footer />
    </>
  );
}
