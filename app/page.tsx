'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Instagram,
  Mail,
  X,
  ChevronLeft,
  ChevronRight,
  Pin,
  BookOpen,
  Film,
  Headphones,
  Heart,
  Sparkles,
  ExternalLink
} from 'lucide-react';

/* =========================
   Helpers
========================= */
const cn = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(' ');

/* =========================
   Types
========================= */
type Project = {
  id: string;
  title: string;
  category: string;
  desc: string;
  color: string;
  images: string[];
  description: string;
  challenge: string;
  solution: string;
  tags: string[];
  url?: string;
};

type AboutTile = {
  title: string;
  description: string;
  src?: string;
  year?: string;
  location?: string;
};

type Interest = {
  type: 'article' | 'film' | 'music';
  title: string;
  author: string;
  description: string;
  image: string;
};

/* =========================
   Reveal once on scroll
========================= */
function useInViewOnce<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* =========================
   LinkedIn SVG
========================= */
const LinkedInIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M20.447 20.452H16.89V14.86c0-1.334-.027-3.048-1.859-3.048-1.859 0-2.144 1.45-2.144 2.95v5.69H9.33V9h3.414v1.561h.046c.476-.9 1.637-1.85 3.368-1.85 3.6 0 4.263 2.37 4.263 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.998 20.452H3.675V9H6.998v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.727v20.545C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.273V1.727C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

/* =========================
   Logo
========================= */
const BrandLogo = ({ size = 40 }: { size?: number }) => (
  <div className="inline-flex items-center gap-2 group cursor-pointer">
    <div
      className="relative bg-gradient-to-br from-gray-900 to-black flex items-center justify-center ring-1 ring-black/10 shadow-lg transition-all duration-500 group-hover:scale-105 group-hover:shadow-xl group-hover:rotate-3"
      style={{ width: size, height: size, borderRadius: size * 0.22 }}
    >
      <span className="text-white font-medium relative z-10" style={{ fontSize: size * 0.52 }}>
        R
      </span>
      <span
        className="absolute bg-purple-500 rounded-full"
        style={{
          width: size * 0.18,
          height: size * 0.20,
          top: -size * 0.08,
          right: -size * 0.08,
          animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/0 via-purple-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[inherit]" />
    </div>
    <span
      className="text-gray-900 font-medium transition-all duration-500 group-hover:text-purple-700 group-hover:translate-x-0.5"
      style={{ fontSize: size * 0.70 }}
    >
      Rick.
    </span>
  </div>
);

/* =========================
   Project Modal
========================= */
const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const images = project.images ?? [];
  const hasImages = images.length > 0;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setCurrent(0);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [project.id]);

  const next = () => hasImages && setCurrent((p) => (p + 1) % images.length);
  const prev = () => hasImages && setCurrent((p) => (p - 1 + images.length) % images.length);

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
      style={{ 
        animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl ring-1 ring-black/10 shadow-2xl"
        style={{
          animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xl border-b border-gray-100 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl text-gray-900 font-semibold">{project.title}</h2>
            <p className="text-sm text-gray-600 mt-0.5">{project.category}</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-110 active:scale-95" 
            aria-label="Close"
          >
            <X className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        <div className="p-6">
          <div className="relative group">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-gray-50 ring-1 ring-black/5 shadow-sm">
              {hasImages ? (
                <img
                  src={images[current]}
                  alt={`${project.title} - image ${current + 1}`}
                  className="w-full h-full object-contain bg-white transition-transform duration-700 group-hover:scale-[1.02]"
                  draggable={false}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm px-6 text-center">
                  Images not found. Add files to{' '}
                  <span className="mx-1 font-medium text-gray-700">/public/projects/{project.id}/</span>
                  from <span className="mx-1 font-medium text-gray-700">1.png</span> to{' '}
                  <span className="mx-1 font-medium text-gray-700">8.png</span>.
                </div>
              )}
            </div>

            {hasImages && images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white p-3 rounded-full shadow-xl ring-1 ring-black/5 transition-all duration-300 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-900" />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white p-3 rounded-full shadow-xl ring-1 ring-black/5 transition-all duration-300 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100"
                  aria-label="Next"
                >
                  <ChevronRight className="w-5 h-5 text-gray-900" />
                </button>
              </>
            )}
          </div>

          {hasImages && images.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className={cn(
                    'h-2 rounded-full transition-all duration-500',
                    i === current ? 'w-8 bg-gray-900' : 'w-2 bg-gray-300 hover:bg-gray-400 hover:w-4'
                  )}
                />
              ))}
            </div>
          )}
        </div>

        {hasImages && (
          <div className="px-6 pb-6 grid grid-cols-4 gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  'aspect-[16/10] rounded-lg overflow-hidden bg-white ring-1 ring-black/5 transition-all duration-300',
                  i === current ? 'ring-2 ring-gray-900 scale-95' : 'hover:ring-gray-300 hover:scale-105'
                )}
                aria-label={`Thumbnail ${i + 1}`}
              >
                <img
                  src={img}
                  alt={`${project.title} thumbnail ${i + 1}`}
                  className="w-full h-full object-contain bg-white"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        )}

        <div className="px-6 pb-8 space-y-8">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-6 border border-gray-200/50 shadow-sm">
            <h3 className="text-sm text-gray-900 font-semibold mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-gray-900 rounded-full" />
              Description
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">{project.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="group">
              <h3 className="text-sm text-gray-900 font-semibold mb-2 transition-colors group-hover:text-gray-700">Challenge</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{project.challenge}</p>
            </div>

            <div className="group">
              <h3 className="text-sm text-gray-900 font-semibold mb-2 transition-colors group-hover:text-gray-700">Solution</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm text-gray-900 font-semibold mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-medium bg-white text-gray-700 rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300 hover:-translate-y-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
            >
              Visit website
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="h-6" />
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

/* =========================
   About Lightbox
========================= */
const AboutLightbox = ({
  items,
  index,
  onClose,
  onNext,
  onPrev
}: {
  items: AboutTile[];
  index: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) => {
  const current = items[index];

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, onNext, onPrev]);

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
      style={{ animation: 'fadeIn 0.3s ease-out' }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center ring-1 ring-white/10 transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Close"
      >
        <X className="w-5 h-5 text-white" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center ring-1 ring-white/10 transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Previous"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center ring-1 ring-white/10 transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Next"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      <div
        className="h-full w-full flex flex-col items-center justify-center px-6 py-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-w-6xl flex-1 flex items-center justify-center">
          <img
            src={current.src || ''}
            alt={current.title}
            className="max-h-[78vh] w-auto max-w-full object-contain rounded-2xl ring-1 ring-white/10 shadow-2xl"
            style={{ animation: 'imageZoom 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
            draggable={false}
          />
        </div>

        <div className="pt-6 text-center" style={{ animation: 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both' }}>
          <div className="text-white text-2xl font-semibold tracking-tight">{current.title}</div>
          <div className="mt-1 text-white/60 text-sm">
            {(current.year || '2025')}{current.location ? ` • ${current.location}` : ''}
          </div>
          <div className="mt-2 text-white/40 text-xs">
            {index + 1} / {items.length}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes imageZoom {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

/* =========================
   Page
========================= */
export default function Page() {
  const [page, setPage] = useState<'home' | 'about'>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [aboutIndex, setAboutIndex] = useState<number | null>(null);

  const LINKEDIN_URL = 'https://linkedin.com/';
  const EMAIL = 'faityrickson@gmail.com';

  const photoRef = useRef<HTMLDivElement | null>(null);
  const [photoInView, setPhotoInView] = useState(false);

  useEffect(() => {
    document.body.style.fontFamily = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  }, []);

  useEffect(() => {
    const el = photoRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => entry.isIntersecting && setPhotoInView(true), { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const projects: Project[] = useMemo(() => {
    const buildImages = (id: string) => Array.from({ length: 8 }, (_, i) => `/projects/${id}/${i + 1}.png`);

    return [
      {
        id: 'master-finance',
        title: 'Master Finance',
        category: 'UX/UI • Product Owner',
        desc: 'Mortgage lending platform redesign.',
        color: 'from-gray-50 to-white',
        images: buildImages('master-finance'),
        description: 'Complete website redesign for a mortgage lending company, combining UX strategy, modern UI, and WordPress integration to build trust and drive conversions.',
        challenge: 'Transform a complex financial service into a clear, reassuring experience that converts while maintaining credibility and regulatory compliance.',
        solution: 'User research, streamlined application flow, trust-building elements, modern interface, and seamless CMS integration.',
        tags: ['UX Strategy', 'UI Design', 'Product Owner', 'WordPress', 'Finance'],
        url: 'https://master-finance.eu'
      },
      {
        id: 'moonlie',
        title: 'Moonlie',
        category: 'UX/UI • Product',
        desc: 'Student events platform (tickets, publishing, trust).',
        color: 'from-gray-50 to-white',
        images: buildImages('moonlie'),
        description: 'A product experience designed to help student associations publish events, sell tickets, and centralize communication.',
        challenge: 'Build trust quickly and make the value obvious from the first seconds—especially on mobile.',
        solution: 'Clear hierarchy, product storytelling, proof sections, and a premium UI focused on action.',
        tags: ['UX', 'Product', 'Research', 'Prototype', 'Mobile-first'],
        url: 'https://moonlie.app'
      },
      {
        id: 'doctolib',
        title: 'Doctolib',
        category: 'UX Case Study',
        desc: 'Healthcare booking flow exploration.',
        color: 'from-gray-50 to-white',
        images:  buildImages('doctolib'),
        description: 'A conceptual UX exploration of the medical appointment booking experience, focusing on reducing patient anxiety and improving clarity.',
        challenge: 'Healthcare booking can be stressful. How do we make it faster, clearer, and more reassuring without sacrificing thoroughness?',
        solution: 'Progressive disclosure, clear step indicators, trust signals at key moments, and a simplified information architecture.',
        tags: ['UX Research', 'User Flows', 'Healthcare', 'Concept']
      },
      {
        id: '603h',
        title: '603H',
        category: 'Brand • Visual Design',
        desc: 'Freelance creative signature & partner branding.',
        color: 'from-gray-50 to-white',
        images: buildImages('603h'),
        description: 'My freelance signature — handling all visual aspects: graphic design, social media visuals, teasers, and logo design for various partners.',
        challenge: 'Create a consistent creative identity that works across multiple clients and formats while maintaining brand flexibility.',
        solution: 'Modular design system, clean visual language, and adaptable templates for rapid deployment across partners.',
        tags: ['Brand Design', 'Visual Identity', 'Logo Design', 'Social Media', 'Motion']
      },
      {
        id: 'jn-immobilier',
        title: 'JN Immobilier',
        category: 'Branding • DA • Dev',
        desc: 'Real estate platform, subsidiary of Master Finance.',
        color: 'from-gray-50 to-white',
        images: buildImages('jn-immobilier'),
        description: 'End-to-end creation of the digital presence for JN Immobilier, a real estate transaction subsidiary of Master Finance — from logo and art direction to prototyping, development and WordPress integration.',
        challenge: 'Build a credible, professional brand from scratch for a new real estate subsidiary while ensuring visual consistency with the parent company Master Finance.',
        solution: 'Logo design, full art direction, prototyping, WordPress development and integration — delivering a cohesive brand and functional platform.',
        tags: ['Logo Design', 'Art Direction', 'Prototyping', 'WordPress', 'Dev & Integration'],
        url: 'https://jn-immobilier.fr'
      },
      {
        id: 'lumina',
        title: 'Lumina',
        category: 'Prototype • Dev • Deployment',
        desc: 'Digital creation agency based in Congo.',
        color: 'from-gray-50 to-white',
        images: buildImages('lumina'),
        description: 'Design and full-stack development of Lumina, a digital creation services platform in Congo — from prototype to production deployment.',
        challenge: 'Deliver a modern, performant web presence for a digital agency in a market where trust and professionalism need to be conveyed instantly.',
        solution: 'Prototyping, React development with JavaScript, Next.js architecture, and deployment via Vercel with GitHub CI/CD pipeline.',
        tags: ['Prototype', 'React', 'Next.js', 'JavaScript', 'Vercel', 'GitHub'],
        url: 'https://lumina-cg.com'
      }
    ];
  }, []);

  const aboutTiles: AboutTile[] = useMemo(
    () => [
      { title: 'Hala Madrid y nada mas !', description: 'Annecy canals, soft light, calm mood.', src: '/about/1.webp', year: '2025', location: 'Madrid, Spain' },
      { title: 'THE VIEW', description: 'A fast frame, city blur, movement.', src: '/about/2.webp', year: '2025', location: 'Monaco' },
      { title: 'Africa week 2025', description: 'Summer air, horizon lines, quiet confidence.', src: '/about/3.webp', year: '2025', location: 'Paris' },
      { title: '', description: 'Minimal contrast, strong silhouette.', src: '/about/4.webp', year: '2025', location: 'Musée AP, Paris' },
      { title: 'Locker Room', description: 'Routine, effort, discipline.', src: '/about/5.webp', year: '2025', location: 'Paris' },
      { title: 'W backround', description: 'Between places. Thinking time.', src: '/about/6.webp', year: '2025', location: 'Paris' },
      { title: 'what time TBA', description: 'Art details and perspective.', src: '/about/7.webp', year: '2025', location: 'Camogli, Italia' },
      { title: 'Let me cook :)', description: 'Textures, people, life in motion.', src: '/about/8.webp', year: '2025', location: 'Paris' }
    ],
    []
  );

  const interests: Interest[] = useMemo(
    () => [
      {
        type: 'article',
        title: 'Design systems, done right',
        author: 'Brad Frost',
        description: 'Why component thinking makes teams faster and products cleaner.',
        image: '/interests/article.jpg'
      },
      {
        type: 'film',
        title: 'Memento',
        author: 'Christopher Nolan',
        description: 'My all time favorite movie, a masterpiece.',
        image: '/interests/film.jpg'
      },
      {
        type: 'music',
        title: 'Flawless like me',
        author: 'Lucki',
        description: 'LUCKI, remember the name :).',
        image: '/interests/music.jpg'
      }
    ],
    []
  );

  const ExperienceItem = ({
    exp,
    i,
    last
  }: {
    exp: { role: string; company: string; period: string; desc: string; dot: string };
    i: number;
    last: boolean;
  }) => {
    const { ref, inView } = useInViewOnce<HTMLDivElement>(0.25);

    return (
      <div
        ref={ref}
        className={cn(
          'group flex gap-6 transition-all duration-1000 ease-out',
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}
        style={{ transitionDelay: `${i * 150}ms` }}
      >
        <div className="flex flex-col items-center">
          <div className={cn('w-3 h-3 rounded-full shadow-lg transition-all duration-500', exp.dot, 'group-hover:scale-150 group-hover:shadow-xl')} />
          {!last && (
            <div className="w-px flex-1 bg-gradient-to-b from-gray-200 to-gray-100 mt-2 relative overflow-hidden rounded-full">
              <div
                className={cn(
                  'absolute left-0 top-0 w-full bg-gradient-to-b from-gray-400 to-transparent transition-all duration-1000 ease-out',
                  inView ? 'h-full opacity-100' : 'h-0 opacity-0'
                )}
                style={{ transitionDelay: `${i * 150 + 200}ms` }}
              />
            </div>
          )}
        </div>

        <div className="flex-1 pb-2">
          <h3 className="text-base font-semibold text-gray-900 transition-colors duration-300 group-hover:text-gray-700">
            {exp.role} <span className="text-gray-600 font-normal">at {exp.company}</span>
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-medium">{exp.period}</p>
          <p className="text-sm text-gray-700 mt-3 leading-relaxed">{exp.desc}</p>
        </div>
      </div>
    );
  };

  const goToAbout = () => {
    setPage('about');
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));
  };

  const goToHome = () => {
    setPage('home');
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));
  };

  const mosaicSpans = useMemo(
    () => [
      'lg:col-span-7 lg:row-span-2',
      'lg:col-span-3 lg:row-span-1',
      'lg:col-span-2 lg:row-span-1',
      'lg:col-span-2 lg:row-span-2',
      'lg:col-span-3 lg:row-span-1',
      'lg:col-span-2 lg:row-span-1',
      'lg:col-span-2 lg:row-span-1',
      'lg:col-span-3 lg:row-span-1'
    ],
    []
  );

  const Home = () => (
    <div className="bg-white text-gray-900 font-sans">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <button onClick={goToHome} className="hover:opacity-95 transition-all duration-300" aria-label="Home">
            <BrandLogo size={40} />
          </button>

          <div className="hidden md:flex items-center gap-8 text-sm text-gray-700 font-medium">
            <a href="#work" className="hover:text-gray-900 transition-all duration-300 hover:scale-105 active:scale-95">Work</a>
            <button onClick={goToAbout} className="hover:text-gray-900 transition-all duration-300 hover:scale-105 active:scale-95">About</button>
          </div>
        </div>
      </nav>

      <section className="pt-36 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start gap-16">
            <div className="flex-1 space-y-8">
              <div style={{ animation: 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                <h1 className="text-5xl md:text-7xl font-semibold leading-tight text-gray-900">
                  Hey, I'm{' '}
                  <span className="relative inline-block group/name cursor-default">
                    <span className="relative z-10 transition-all duration-500 group-hover/name:tracking-wider">
                      Rickson
                    </span>
                    <svg 
                      className="absolute -bottom-2 left-0 w-full h-4 text-gray-900 opacity-10 transition-all duration-500 group-hover/name:opacity-20 group-hover/name:scale-105" 
                      viewBox="0 0 200 12" 
                      preserveAspectRatio="none"
                    >
                      <path 
                        d="M0,7 Q50,2 100,7 T200,7" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 -z-10 blur-xl bg-gray-900/5 scale-0 group-hover/name:scale-125 transition-transform duration-700" />
                  </span>
                </h1>
              </div>

              <div style={{ animation: 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both' }}>
                <p className="text-xl text-gray-800 font-medium">
                  Digital Project Manager <span className="text-gray-400">&</span> UX/UI Designer
                </p>

                <p className="mt-4 text-base text-gray-600 leading-relaxed max-w-xl">
                  I craft premium digital experiences by combining clear structure, user-centered thinking, and elegant UI.
                </p>
              </div>

              <div className="flex flex-wrap gap-3" style={{ animation: 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both' }}>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 rounded-xl text-sm transition-all duration-300 font-medium hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
                >
                  View work
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>

                <button
                  onClick={goToAbout}
                  className="inline-flex items-center gap-2 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 px-8 py-4 rounded-xl text-sm transition-all duration-300 text-gray-900 font-medium hover:scale-105 active:scale-95"
                >
                  About me
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-3" style={{ animation: 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both' }}>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 rounded-xl transition-all duration-300 text-sm text-gray-800 font-medium hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn
                </a>

                <a
                  href="https://instagram.com/miistertrue"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 rounded-xl transition-all duration-300 text-sm text-gray-800 font-medium hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 px-5 py-3 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 rounded-xl transition-all duration-300 text-sm text-gray-800 font-medium hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
                >
                  <Mail className="w-4 h-4" />
                  Collab
                </a>
              </div>
            </div>

            <div
              ref={photoRef}
              className={cn(
                'w-80 h-80 md:w-[420px] md:h-[420px] flex-shrink-0 transition-all duration-1200 ease-out',
                photoInView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
              )}
            >
              <div className="relative w-full h-full">
                <div className="absolute -inset-8 opacity-40 blur-3xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-200/60 via-gray-100/40 to-gray-200/60 rounded-[48px] animate-pulse" style={{ animationDuration: '4s' }} />
                </div>

                <div className="group relative w-full h-full rounded-[40px] overflow-hidden ring-1 ring-black/10 shadow-2xl bg-gradient-to-br from-gray-50 via-white to-gray-50 hover:shadow-3xl transition-all duration-700">
                  <div className="pointer-events-none absolute -inset-32 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    <div className="absolute left-1/3 top-0 h-[160%] w-48 rotate-12 bg-gradient-to-r from-transparent via-white/30 to-transparent blur-3xl" />
                  </div>

                  <img
                    src="/me/portrait.jpg"
                    alt="Portrait of Rickson"
                    className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105"
                    draggable={false}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/20" />
                  
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-tr from-gray-500/10 via-transparent to-gray-500/10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
              <svg className="w-3.5 h-3.5 text-gray-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="text-xs font-semibold text-gray-900 tracking-wider">My experience</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent" />
          </div>
          <h2 className="mt-2 text-4xl font-semibold text-gray-900">Where I've worked</h2>

          <div className="mt-16 space-y-12">
            {[
              {
                role: 'Digital Project Manager • UX/UI • Product Owner',
                company: 'Master Finance',
                period: '2024 — Present',
                desc: 'Full website redesign (UX/UI), prototyping, and WordPress integration.',
                dot: 'bg-gradient-to-br from-gray-900 to-gray-700'
              },
              {
                role: 'Digital Project Manager & Communication',
                company: 'AMI Paris',
                period: '2023 — 2024',
                desc: 'Website prototyping, content structure, and multi-channel execution.',
                dot: 'bg-gradient-to-br from-gray-700 to-gray-500'
              },
              {
                role: '360° Communication Assistant',
                company: 'Seine & Yvelines',
                period: '2022 — 2023',
                desc: 'Content production, print design and campaign support across channels.',
                dot: 'bg-gradient-to-br from-gray-500 to-gray-400'
              }
            ].map((exp, i, arr) => (
              <ExperienceItem key={i} exp={exp} i={i} last={i === arr.length - 1} />
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
                <Pin className="w-3.5 h-3.5 text-gray-900 rotate-45" />
                <span className="text-xs font-semibold text-gray-900 tracking-wider">Pinned</span>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent" />
            </div>
            <h2 className="mt-2 text-4xl font-semibold text-gray-900">Featured projects</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {projects.map((project, idx) => (
              <button 
                key={project.id} 
                onClick={() => setSelectedProject(project)} 
                className="text-left group"
                style={{ animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.1}s both` }}
              >
                <div
                  className={cn(
                    'aspect-[16/10] rounded-3xl overflow-hidden ring-1 ring-black/5 bg-gradient-to-br transition-all duration-500 shadow-lg',
                    project.color,
                    'group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:ring-2 group-hover:ring-black/10'
                  )}
                >
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      src={project.images[0]}
                      alt={`${project.title} cover`}
                      className="w-full h-full object-contain bg-white transition-transform duration-700 group-hover:scale-105"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{project.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-gray-100 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-6xl mx-auto text-center text-xs text-gray-500">
          Built by myself with Next.js, React & Tailwind CSS
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );

  const About = () => (
    <div className="bg-white text-gray-900 font-sans">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <button onClick={goToHome} className="hover:opacity-90 transition-all duration-300" aria-label="Home">
            <BrandLogo size={40} />
          </button>

          <button
            onClick={goToHome}
            className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 hover:border-gray-300 rounded-xl transition-all duration-300 hover:bg-gray-50 text-sm group hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4 text-gray-600 transition-transform group-hover:-translate-x-1" />
            <span className="text-gray-800 font-medium">Back</span>
          </button>
        </div>
      </nav>

      <section className="pt-36 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-white text-gray-900 rounded-full text-xs mb-6 border border-gray-200 font-semibold shadow-sm" style={{ animation: 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}>
            About
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold mb-6" style={{ animation: 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both' }}>
            More about{' '}
            <span className="relative inline-block group/name cursor-default">
              <span className="relative z-10 transition-all duration-500 group-hover/name:tracking-wider">
                me
              </span>
              <svg 
                className="absolute -bottom-2 left-0 w-full h-4 text-gray-900 opacity-10 transition-all duration-500 group-hover/name:opacity-20 group-hover/name:scale-105" 
                viewBox="0 0 200 12" 
                preserveAspectRatio="none"
              >
                <path 
                  d="M0,7 Q50,2 100,7 T200,7" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 -z-10 blur-xl bg-gray-900/5 scale-0 group-hover/name:scale-125 transition-transform duration-700" />
            </span>
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed" style={{ animation: 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both' }}>
            Let's talk about me, myself and I :)
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={cn(
              'grid gap-5',
              'grid-cols-2',
              'sm:grid-cols-6',
              'lg:grid-cols-12',
              'auto-rows-[140px] sm:auto-rows-[160px] lg:auto-rows-[200px]'
            )}
          >
            {aboutTiles.map((tile, i) => (
              <button
                key={i}
                onClick={() => setAboutIndex(i)}
                className={cn(
                  'relative overflow-hidden rounded-3xl ring-1 ring-black/5 shadow-md hover:shadow-xl transition-all duration-500',
                  'focus:outline-none focus:ring-2 focus:ring-purple-500/50 hover:scale-[1.02]',
                  mosaicSpans[i] || 'lg:col-span-3 lg:row-span-1'
                )}
                style={{ animation: `fadeInScale 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.05}s both` }}
                aria-label={`Open photo ${i + 1}`}
              >
                <div className="absolute inset-0">
                  {tile.src ? (
                    <img src={tile.src} alt={tile.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" draggable={false} />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200" />
                  )}
                </div>

                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all duration-500" />

                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8">In short</h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>  I’m a simple, passionate person in everything I do. I enjoy bringing laughter and positive energy to the people around me, always driven by curiosity and discovery. Sport and music play an important role in my life. I also have a strong interest in contemporary art, particularly afrofuturism.
</p> 
            <p></p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
              <Heart className="w-3.5 h-3.5 text-gray-900" fill="currentColor" />
              <span className="text-xs font-semibold text-gray-900 tracking-wider">I'm interested!</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent" />
          </div>

          <h2 className="mt-2 text-4xl font-semibold text-gray-900">For the culture</h2>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {interests.map((it, idx) => {
              const Icon = it.type === 'article' ? BookOpen : it.type === 'film' ? Film : Headphones;

              return (
                <div 
                  key={idx} 
                  className="rounded-3xl border border-gray-200 bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden group hover:-translate-y-2"
                  style={{ animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.1}s both` }}
                >
                  <div className="h-52 bg-gray-100 overflow-hidden">
                    <img src={it.image} alt={it.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" draggable={false} />
                  </div>

                  <div className="p-7">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5 text-gray-900" />
                      </div>
                      <div className="text-xs font-semibold text-gray-600">{it.type}</div>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-gray-900">{it.title}</h3>
                    <p className="mt-1 text-xs text-gray-500 font-medium">{it.author}</p>
                    <p className="mt-4 text-sm text-gray-700 leading-relaxed">{it.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-gray-100 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-6xl mx-auto text-center text-xs text-gray-500">
          Built by myself with Next.js, React & Tailwind CSS
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );

  return (
    <div>
      {page === 'home' ? <Home /> : <About />}

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}

      {aboutIndex !== null && (
        <AboutLightbox
          items={aboutTiles}
          index={aboutIndex}
          onClose={() => setAboutIndex(null)}
          onNext={() => setAboutIndex((aboutIndex! + 1) % aboutTiles.length)}
          onPrev={() => setAboutIndex((aboutIndex! - 1 + aboutTiles.length) % aboutTiles.length)}
        />
      )}
    </div>
  );
}