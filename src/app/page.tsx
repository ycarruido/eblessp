"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Heart,
  Sparkles,
  Shirt,
  Coffee,
  Gift,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Crown,
  Send,
  ShieldCheck,
  Feather,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Menu,
  X,
  ZoomIn,
  ChevronDown,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TikTokIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "";
const TIKTOK_URL = process.env.NEXT_PUBLIC_TIKTOK_URL || "";

interface ShowcaseItem {
  id: number;
  title: string;
  category: string;
  verseOrText: string;
  description: string;
  imagePath: string;
  mockupBg: string;
  mockupAccent: string;
  badge: string;
}

const OCCASION_TAGS = [
  "Mensaje de Fe",
  "Nombre Personalizado",
  "Regalo Especial",
  "Cumpleaños / Evento",
];

const FAQ_ITEMS = [
  {
    question: "¿Puedo pedir un diseño con mi propio nombre, frase o versículo?",
    answer:
      "Sí. Cada pieza nace de lo que quieres expresar: nombres, coronas, detalles florales, palabras de fe o ideas especiales para regalar.",
  },
  {
    question: "¿Cómo nos ponemos en contacto si quiero consultar o pedir algo?",
    answer:
      "Puedes escribirnos directo por WhatsApp o visitar nuestras redes sociales para ver más creaciones y conversar sobre tu idea con calma.",
  },
  {
    question: "¿Dónde realizan entregas o envíos?",
    answer:
      "Estamos en Miami, FL y coordinamos entrega local o envío directamente contigo al conversar por mensaje.",
  },
  {
    question: "¿Qué tal dura el diseño con el uso y las lavadas?",
    answer:
      "Trabajamos con sublimación pensada para conservar colores vivos, nitidez y buen acabado con un cuidado diario normal.",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [customIdea, setCustomIdea] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("Mensaje de Fe");
  const [selectedProduct, setSelectedProduct] = useState("Franela Sublimada");
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const [logoError, setLogoError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  const getWhatsAppLink = (message: string) => {
    const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
    if (!cleanNumber) return "#personalizar";
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!zoomedImage) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      lightboxCloseRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setZoomedImage(null);
        return;
      }

      if (event.key === "Tab" && lightboxRef.current) {
        const focusable = lightboxRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      previouslyFocused?.focus();
    };
  }, [zoomedImage]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const menuButton = menuButtonRef.current;

    const focusTimer = window.setTimeout(() => {
      mobileMenuRef.current
        ?.querySelector<HTMLElement>("a[href], button")
        ?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 84;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const showcaseProjects: ShowcaseItem[] = [
    {
      id: 1,
      title: "Franela Sublimada 'Si Dios es por nosotros'",
      category: "Ropa & Fe",
      verseOrText: "Romanos 8:31",
      description:
        "Franela ligera y fresca con diseño lleno de propósito y palabras que acompañan tu día a día.",
      imagePath: "/proyectos/franela-fe.jpg",
      mockupBg: "from-[#FDF2F5] via-[#FFFDFB] to-[#F8E4EA]",
      mockupAccent: "text-[#D87A90]",
      badge: "Favorito de la comunidad",
    },
    {
      id: 2,
      title: "Tumbler Personalizado Floral 'Daimis'",
      category: "Tumblers",
      verseOrText: "Jeremías 29:11",
      description:
        "Tumbler blanco de acabado brillante con corona dorada, flores suaves y un versículo especial.",
      imagePath: "/proyectos/tumbler-daimis.jpg",
      mockupBg: "from-[#FCF6E8] via-[#FFFDFB] to-[#F9E7EC]",
      mockupAccent: "text-[#B38B2D]",
      badge: "Edición Especial",
    },
    {
      id: 3,
      title: "Dúo de Gorras Denim 'Dariel & Jaziel'",
      category: "Gorras",
      verseOrText: "Hijo Amado • Elegido • Apartado",
      description:
        "Gorras estilo mezclilla con nombres y detalles dorados pensadas para regalar con significado.",
      imagePath: "/proyectos/gorras-denim.jpg",
      mockupBg: "from-[#EDF3F8] via-[#FFFDFB] to-[#E2ECF5]",
      mockupAccent: "text-[#4A6B8C]",
      badge: "Idea para regalar",
    },
    {
      id: 4,
      title: "Tumbler 'Hombre de Fe — Firme en Cristo'",
      category: "Tumblers",
      verseOrText: "Firme en Cristo",
      description:
        "Estilo sobrio y actual en tonos oscuros y azul acero con un mensaje claro de fe y firmeza.",
      imagePath: "/proyectos/tumbler-hombre-fe.jpg",
      mockupBg: "from-[#2D3138] via-[#1F2228] to-[#3A4454]",
      mockupAccent: "text-[#93C5FD]",
      badge: "Estilo clásico",
    },
  ];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % showcaseProjects.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + showcaseProjects.length) % showcaseProjects.length
    );
  };

  useEffect(() => {
    if (isPaused || zoomedImage) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % showcaseProjects.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused, zoomedImage, showcaseProjects.length]);

  const products = [
    {
      id: 1,
      category: "Ropa",
      title: "Franelas con Mensajes de Fe",
      subtitle: "Tela ligera • Sublimación nítida y duradera",
      description:
        "Prendas cómodas con versículos, frases inspiradoras y diseños hechos para compartir lo que crees.",
      tag: "Más visto",
      icon: Shirt,
      accent: "bg-[#FBECEF] text-[#C8647B]",
      quote: "“Si Dios es por nosotros, ¿quién contra nosotros?” — Rom. 8:31",
    },
    {
      id: 2,
      category: "Tumblers & Tazas",
      title: "Tumblers y Tazas Personalizadas",
      subtitle: "Nombres, flores, coronas y versículos",
      description:
        "Detalles cotidianos que acompañan tus mañanas o se convierten en un regalo con nombre propio.",
      tag: "Muy pedido",
      icon: Coffee,
      accent: "bg-[#FDF6E7] text-[#B38B2D]",
      quote: "“Porque yo sé los planes que tengo para ti...” — Jeremías 29:11",
    },
    {
      id: 3,
      category: "Gorras & Detalles",
      title: "Gorras Personalizadas",
      subtitle: "Estilo denim y clásicos con nombres",
      description:
        "Diseños con nombres, acentos dorados y mensajes especiales para chicos, jóvenes y adultos.",
      tag: "Con estilo",
      icon: Crown,
      accent: "bg-[#EEF3F8] text-[#4A6B8C]",
      quote: "“Pequeños detalles, grandes historias”",
    },
    {
      id: 4,
      category: "Regalos",
      title: "Regalos y Recuerdos Especiales",
      subtitle: "Fechas especiales, grupos, cumpleaños y detalles",
      description:
        "Ideas pensadas para celebrar momentos importantes con un detalle único y hecho con cariño.",
      tag: "A tu medida",
      icon: Gift,
      accent: "bg-[#FBECEF] text-[#C8647B]",
      quote: "“Personalizamos ideas, creamos recuerdos”",
    },
  ];

  const filteredProducts =
    selectedCategory === "Todos"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleCustomOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `¡Hola Erikabless! ✨ Estuve viendo su página y me gustaría consultar por una idea:\n• Artículo: ${selectedProduct}\n• Estilo / Ocasión: ${selectedOccasion}\n• Mi idea: ${
      customIdea || "Me gustaría conocer opciones y recibir ideas"
    }`;
    const link = getWhatsAppLink(text);
    if (link.startsWith("https://")) {
      window.open(link, "_blank");
    }
  };

  const currentProject = showcaseProjects[activeSlide];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {/* Barra superior */}
      <div className="bg-gradient-to-r from-[#D87A90] via-[#E598A8] to-[#D87A90] text-white text-xs sm:text-sm py-2 px-4 text-center font-medium tracking-wide">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          Personalizamos ideas, creamos recuerdos • Miami, FL
          <Heart className="w-3.5 h-3.5 fill-white" />
        </span>
      </div>

      {/* Navbar Moderno + Barra de Progreso */}
      <header className="sticky top-0 z-50 glass-card border-b border-[#E598A8]/20 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a
            href="#inicio"
            onClick={(e) => scrollToSection(e, "inicio")}
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 rounded-full bg-white border-2 border-[#E598A8] ring-2 ring-[#D4AF37]/40 flex items-center justify-center shadow-sm overflow-hidden group-hover:rotate-6 transition-transform duration-300">
              {!logoError ? (
                <img
                  src="/logo.jpg"
                  alt="Logo Erikabless Perzonalizate"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative flex items-baseline font-serif font-bold text-xl leading-none">
                  <span className="text-[#E598A8]">E</span>
                  <span className="text-[#1F1F1F] -ml-1">B</span>
                  <Heart className="w-2.5 h-2.5 text-[#E598A8] fill-[#E598A8] absolute -top-1 -right-2" />
                </div>
              )}
            </div>
            <div>
              <span className="font-script text-2xl sm:text-3xl text-[#D87A90] block leading-none">
                Erikabless
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#5C5456] font-semibold block">
                Perzonalizate
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm sm:text-[15px] font-medium text-[#4A4446]">
            {[
              { label: "Inspiración", id: "galeria" },
              { label: "Creaciones", id: "productos" },
              { label: "Detalles", id: "calidad" },
              { label: "Dudas", id: "faq" },
              { label: "Explorar Idea", id: "personalizar" },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="relative py-1 hover:text-[#D87A90] transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#D87A90] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={getWhatsAppLink(
                "¡Hola Erikabless! ✨ Me encantó su página y quiero conocer más sobre sus creaciones."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#D87A90] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#D87A90]/25 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Escríbenos</span>
            </a>

            <button
              ref={menuButtonRef}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-[#1F1F1F] hover:bg-[#FFF5F7] transition-colors"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Indicador sutil de avance de scroll */}
        <div className="w-full h-[2px] bg-transparent">
          <div
            style={{ width: `${scrollProgress}%` }}
            className="h-full bg-gradient-to-r from-[#E598A8] via-[#D4AF37] to-[#D87A90] transition-all duration-150"
          />
        </div>

        {/* Menú desplegable móvil */}
        {mobileMenuOpen && (
          <div
            ref={mobileMenuRef}
            id="mobile-menu"
            role="navigation"
            aria-label="Menú de navegación móvil"
            className="md:hidden bg-white/95 backdrop-blur-md border-b border-[#E598A8]/20 px-6 py-5 space-y-4"
          >
            {[
              { label: "Galería de Inspiración", id: "galeria" },
              { label: "Nuestras Creaciones", id: "productos" },
              { label: "Calidad y Proceso", id: "calidad" },
              { label: "Preguntas Frecuentes", id: "faq" },
              { label: "Cuéntanos tu Idea", id: "personalizar" },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="block text-base font-medium text-[#1F1F1F] hover:text-[#D87A90] py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getWhatsAppLink("¡Hola Erikabless! ✨ Quiero saludar y conocer más.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#D87A90] text-white text-sm font-semibold py-3 rounded-full"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative overflow-hidden rose-gradient pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-[#E598A8]/15"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#D4AF37]/40 shadow-xs text-xs sm:text-sm font-medium text-[#6B5E62]">
              <MapPin className="w-3.5 h-3.5 text-[#D87A90]" />
              <span>Miami, FL • Fe, cariño y creatividad en cada pieza</span>
            </div>

            <h1
              style={{ fontSize: "clamp(2.35rem, 5vw, 4.15rem)" }}
              className="font-serif font-bold text-[#1F1F1F] leading-[1.12] tracking-[-0.02em]"
            >
              Personalizamos ideas,{" "}
              <span
                style={{ fontSize: "clamp(2.75rem, 5.8vw, 4.75rem)" }}
                className="font-script font-normal text-[#D87A90] block sm:inline leading-[1.08]"
              >
                creamos recuerdos
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#5C5456] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Descubre{" "}
              <strong className="text-[#1F1F1F] font-semibold">
                franelas, tumblers, tazas, gorras y detalles únicos
              </strong>{" "}
              creados con amor para inspirar tu día, celebrar momentos especiales
              y regalar con sentido.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#galeria"
                onClick={(e) => scrollToSection(e, "galeria")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D87A90] hover:bg-[#c5667c] text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg shadow-[#D87A90]/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Explorar Creaciones</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {INSTAGRAM_URL ? (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/90 hover:bg-white text-[#1F1F1F] border border-[#E598A8]/50 font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                >
                  <InstagramIcon className="w-4 h-4 text-[#D87A90]" />
                  <span>Seguir en Instagram</span>
                </a>
              ) : (
                <a
                  href="#personalizar"
                  onClick={(e) => scrollToSection(e, "personalizar")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/90 hover:bg-white text-[#1F1F1F] border border-[#E598A8]/50 font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                >
                  <span>Compartir una Idea</span>
                </a>
              )}
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-[#6B5E62]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                Colores vivos que acompañan el día a día
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                Detalles pensados con cariño
              </span>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm group">
              <div className="absolute -inset-1 rounded-[2.6rem] bg-gradient-to-tr from-[#E598A8]/40 via-[#D4AF37]/30 to-[#E598A8]/40 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative rounded-[2.5rem] bg-white p-8 sm:p-10 border border-[#E598A8]/40 shadow-xl text-center">
                <div className="w-28 h-28 mx-auto rounded-full bg-[#FFF8F9] border-2 border-[#E598A8] ring-4 ring-[#D4AF37]/25 flex flex-col items-center justify-center mb-5 overflow-hidden transition-transform duration-500 group-hover:scale-105">
                  {!logoError ? (
                    <img
                      src="/logo.jpg"
                      alt="Logo Erikabless Perzonalizate"
                      onError={() => setLogoError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="relative flex items-baseline font-serif font-bold text-4xl leading-none">
                      <span className="text-[#E598A8]">E</span>
                      <span className="text-[#1F1F1F] -ml-1.5">B</span>
                      <Heart className="w-4 h-4 text-[#E598A8] fill-[#E598A8] absolute -top-1.5 -right-3" />
                    </div>
                  )}
                </div>

                <h2 className="font-script text-4xl text-[#D87A90]">
                  Erikabless
                </h2>
                <p className="text-xs tracking-[0.25em] uppercase font-semibold text-[#1F1F1F] mt-1">
                  Perzonalizate
                </p>

                <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

                <p className="font-serif italic text-sm sm:text-base text-[#5C5456] leading-relaxed">
                  “Más que un detalle personalizado, es un mensaje de fe, amor y
                  esperanza hecho especialmente para ti.”
                </p>

                <div className="mt-6 pt-5 border-t border-[#F3E6E9] flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#1F1F1F]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Comunidad & creaciones en Miami, FL</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Carrusel Moderno de Trabajos Realizados */}
      <section
        id="galeria"
        className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-b border-[#E598A8]/15"
      >
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D87A90]">
              Galería & Recuerdos
            </span>
            <h2
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}
              className="font-serif font-bold text-[#1F1F1F] leading-[1.15] tracking-[-0.015em]"
            >
              Piezas que inspiran y cuentan historias
            </h2>
            <p className="text-base sm:text-lg text-[#5C5456] max-w-xl leading-relaxed">
              Mira de cerca algunos de los diseños que más conectan con nuestra
              comunidad y toca cualquier foto para ampliarla.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              aria-label="Anterior proyecto"
              className="w-11 h-11 rounded-full bg-white border border-[#E598A8]/40 hover:border-[#D87A90] hover:bg-[#FFF5F7] flex items-center justify-center text-[#1F1F1F] transition-all cursor-pointer shadow-xs"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Siguiente proyecto"
              className="w-11 h-11 rounded-full bg-[#1F1F1F] hover:bg-[#D87A90] flex items-center justify-center text-white transition-all cursor-pointer shadow-xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative rounded-[2.5rem] bg-white border border-[#E598A8]/30 shadow-xl shadow-[#E598A8]/10 overflow-hidden"
          >
            <div className="grid lg:grid-cols-12 items-stretch min-h-[420px]">
              <div
                className={`lg:col-span-6 relative flex items-center justify-center p-8 sm:p-12 bg-gradient-to-br ${currentProject.mockupBg} transition-all duration-500`}
              >
                {!imgErrors[currentProject.id] ? (
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        src: currentProject.imagePath,
                        alt: currentProject.title,
                      })
                    }
                    className="group/img relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden shadow-lg cursor-zoom-in"
                  >
                    <img
                      src={currentProject.imagePath}
                      alt={currentProject.title}
                      onError={() =>
                        setImgErrors((prev) => ({
                          ...prev,
                          [currentProject.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-xs text-white text-xs font-medium px-3 py-1.5 rounded-full opacity-90 group-hover/img:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Ampliar
                    </span>
                  </button>
                ) : (
                  <div className="w-full max-w-xs aspect-square rounded-3xl bg-white/95 backdrop-blur-md border border-[#D4AF37]/40 shadow-xl p-7 flex flex-col items-center justify-center text-center relative transition-all duration-500">
                    <span className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-[#FFF5F7] text-[#D87A90]">
                      {currentProject.category}
                    </span>

                    <div className="w-14 h-14 rounded-full bg-[#FFF8F9] border border-[#E598A8]/50 flex items-center justify-center mb-4">
                      <Sparkles
                        className={`w-6 h-6 ${currentProject.mockupAccent}`}
                      />
                    </div>

                    <p className="font-script text-3xl text-[#D87A90] mb-1">
                      Erikabless
                    </p>
                    <p className="font-serif font-bold text-lg text-[#1F1F1F] leading-snug">
                      “{currentProject.verseOrText}”
                    </p>

                    <div className="mt-5 pt-4 border-t border-gray-100 w-full">
                      <span className="text-[11px] text-[#8C8285]">
                        Diseño personalizado • Sublimación HD
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between bg-white">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#FDF6E7] text-[#B38B2D] border border-[#D4AF37]/30">
                      <Crown className="w-3.5 h-3.5" />
                      {currentProject.badge}
                    </span>
                    <span className="text-xs font-medium text-[#8C8285]">
                      0{activeSlide + 1} / 0{showcaseProjects.length}
                    </span>
                  </div>

                  <h3
                    style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}
                    className="font-serif font-bold text-[#1F1F1F] pt-2 leading-[1.2]"
                  >
                    {currentProject.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#5C5456] leading-relaxed">
                    {currentProject.description}
                  </p>

                  <div className="p-4 rounded-2xl bg-[#FFFDFB] border border-[#E598A8]/25">
                    <p className="text-xs uppercase tracking-wider text-[#8C8285] font-semibold mb-1">
                      Mensaje o detalle
                    </p>
                    <p className="font-serif italic text-base text-[#1F1F1F]">
                      {currentProject.verseOrText}
                    </p>
                  </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <a
                    href={getWhatsAppLink(
                      `¡Hola Erikabless! ✨ Me encantó "${currentProject.title}" en su galería. ¿Me cuentan un poco más?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#D87A90] hover:bg-[#c5667c] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-all shadow-md shadow-[#D87A90]/20"
                  >
                    <span>Consultar por este diseño</span>
                    <Heart className="w-4 h-4 fill-white" />
                  </a>

                  <div className="flex items-center justify-center gap-2">
                    {showcaseProjects.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveSlide(index)}
                        aria-label={`Ir al proyecto ${index + 1}`}
                        className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                          activeSlide === index
                            ? "w-8 bg-[#D87A90]"
                            : "w-2.5 bg-[#E598A8]/35 hover:bg-[#E598A8]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Sección Catálogo de Productos */}
      <section id="productos" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D87A90]">
            Nuestras Creaciones
          </span>
          <h2
            style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}
            className="font-serif font-bold text-[#1F1F1F] leading-[1.15] tracking-[-0.015em]"
          >
            Lleva un mensaje que te identifique
          </h2>
          <p className="text-base sm:text-lg text-[#5C5456] leading-relaxed">
            Filtra por tipo de pieza y descubre cómo transformamos nombres,
            versículos y detalles especiales en recuerdos duraderos.
          </p>
        </Reveal>

        <Reveal
          delay={100}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {["Todos", "Ropa", "Tumblers & Tazas", "Gorras & Detalles", "Regalos"].map(
            (category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  selectedCategory === category
                    ? "bg-[#1F1F1F] text-white shadow-md scale-105"
                    : "bg-white text-[#5C5456] border border-[#E598A8]/30 hover:border-[#D87A90]"
                }`}
              >
                {category}
              </button>
            )
          )}
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {filteredProducts.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <Reveal key={item.id} delay={idx * 100}>
                <div className="h-full group bg-white rounded-3xl p-7 sm:p-8 border border-[#E598A8]/25 hover:border-[#D4AF37]/60 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${item.accent}`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFF5F7] text-[#D87A90] border border-[#E598A8]/30">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-[#1F1F1F] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#B38B2D] mb-3">
                      {item.subtitle}
                    </p>
                    <p className="text-base text-[#5C5456] leading-relaxed mb-5">
                      {item.description}
                    </p>

                    <div className="bg-[#FFFDFB] border-l-2 border-[#E598A8] pl-3.5 py-2 mb-6">
                      <p className="font-serif italic text-sm text-[#6B5E62]">
                        {item.quote}
                      </p>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppLink(
                      `¡Hola Erikabless! ✨ Me gustaría conocer más sobre *${item.title}*.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full bg-[#FFF5F7] group-hover:bg-[#D87A90] text-[#D87A90] group-hover:text-white font-semibold text-sm sm:text-base transition-colors duration-300"
                  >
                    <span>Ver opciones de {item.category}</span>
                    <Heart className="w-4 h-4" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Sección Garantía de Calidad + Proceso en 3 pasos */}
      <section
        id="calidad"
        className="py-16 bg-white border-y border-[#E598A8]/20 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
              className="font-serif font-bold text-[#1F1F1F] leading-[1.15]"
            >
              Cuidado real en cada detalle
            </h2>
            <p className="text-base sm:text-lg text-[#5C5456] mt-2 leading-relaxed">
              Cada pieza se elabora buscando equilibrio entre estética,
              comodidad y buena presencia.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: "Sublimación Nítida",
                desc: "Colores definidos que resaltan el diseño sin perder su encanto.",
              },
              {
                icon: ShieldCheck,
                title: "Hecho para Durar",
                desc: "Acabado resistente pensado para acompañarte en el uso diario.",
              },
              {
                icon: Feather,
                title: "Comodidad Ligera",
                desc: "Prendas frescas y agradables al tacto para cualquier jornada.",
              },
              {
                icon: Heart,
                title: "Con Sentido Especial",
                desc: "Ideal para regalar, compartir en grupo o llevar un mensaje de fe.",
              },
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={idx} delay={idx * 100}>
                  <div className="h-full p-6 rounded-2xl bg-[#FFFDFB] border border-[#E598A8]/20 hover:border-[#D4AF37]/50 hover:-translate-y-1 transition-all duration-300 text-center space-y-3">
                    <div className="w-11 h-11 mx-auto rounded-full bg-[#FBECEF] text-[#D87A90] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-[#1F1F1F]">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#5C5456] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={150} className="mt-14 pt-10 border-t border-[#F3E6E9]">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {[
                {
                  step: "01",
                  title: "Explora y elige",
                  desc: "Revisa nuestras piezas o inspírate con algún diseño de la galería.",
                },
                {
                  step: "02",
                  title: "Conversemos tu idea",
                  desc: "Cuéntanos qué nombre, frase o detalle tienes en mente.",
                },
                {
                  step: "03",
                  title: "Recibe tu creación",
                  desc: "Preparamos el detalle con dedicación y coordinamos la entrega.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-5 rounded-2xl bg-[#FFFDFB]/80 border border-[#E598A8]/15"
                >
                  <span className="font-serif text-2xl font-bold text-[#D4AF37]">
                    {item.step}
                  </span>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-[#1F1F1F] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5C5456] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section id="faq" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto">
        <Reveal className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D87A90]">
            Preguntas Frecuentes
          </span>
          <h2
            style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
            className="font-serif font-bold text-[#1F1F1F] mt-1 leading-[1.15]"
          >
            Dudas comunes, respuestas claras
          </h2>
        </Reveal>

        <Reveal delay={100} className="space-y-3">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E598A8]/25 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  id={`faq-button-${idx}`}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FFFDFB]"
                >
                  <span className="font-serif font-semibold text-base sm:text-lg text-[#1F1F1F]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D87A90] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-button-${idx}`}
                    className="px-6 pb-5 text-sm sm:text-base text-[#5C5456] leading-relaxed border-t border-[#F8ECEF] pt-3"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>
      </section>

      {/* Espacio de Ideas */}
      <section
        id="personalizar"
        className="pb-20 pt-4 px-4 sm:px-6 max-w-4xl mx-auto w-full"
      >
        <Reveal>
          <div className="rounded-[2.5rem] rose-gradient border-2 border-[#E598A8]/40 p-8 sm:p-12 shadow-xl shadow-[#E598A8]/10">
            <div className="text-center max-w-lg mx-auto mb-8">
              <span className="font-script text-3xl sm:text-4xl text-[#D87A90] block">
                ¿Tienes una idea en mente?
              </span>
              <h2
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.45rem)" }}
                className="font-serif font-bold text-[#1F1F1F] mt-1 leading-[1.15]"
              >
                Construyamos algo bonito
              </h2>
              <p className="text-base text-[#5C5456] mt-2 leading-relaxed">
                Elige un artículo y el estilo que te gustaría explorar; armamos
                el mensaje para que puedas conversarlo cuando quieras.
              </p>
            </div>

            <form
              onSubmit={handleCustomOrder}
              className="space-y-5 max-w-xl mx-auto"
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4446] mb-2">
                  1. Tipo de pieza
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full rounded-2xl bg-white border border-[#E598A8]/50 px-4 py-3.5 text-sm sm:text-base text-[#1F1F1F] focus:outline-none focus:border-[#D87A90] transition-colors"
                >
                  <option value="Franela Sublimada">
                    Franela / Camiseta Personalizada
                  </option>
                  <option value="Tumbler Personalizado">
                    Tumbler Personalizado
                  </option>
                  <option value="Taza Personalizada">Taza Personalizada</option>
                  <option value="Gorra Personalizada">Gorra Personalizada</option>
                  <option value="Regalo / Otro artículo">
                    Detalle Especial / Otro
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4446] mb-2">
                  2. Inspiración o temática
                </label>
                <div className="flex flex-wrap gap-2">
                  {OCCASION_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedOccasion(tag)}
                      className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        selectedOccasion === tag
                          ? "bg-[#D87A90] text-white shadow-xs"
                          : "bg-white text-[#5C5456] border border-[#E598A8]/40 hover:border-[#D87A90]"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4446] mb-2">
                  3. Nombre, frase, versículo o inspiración
                </label>
                <textarea
                  rows={3}
                  value={customIdea}
                  onChange={(e) => setCustomIdea(e.target.value)}
                  placeholder="Ej: Un tumbler blanco con flores suaves, detalles dorados y el nombre Sofía..."
                  className="w-full rounded-2xl bg-white border border-[#E598A8]/50 px-4 py-3.5 text-sm sm:text-base text-[#1F1F1F] placeholder:text-[#9A8F92] focus:outline-none focus:border-[#D87A90] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-[#1F1F1F] hover:bg-[#D87A90] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Compartir idea por WhatsApp</span>
              </button>
            </form>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-[#1F1F1F] text-white py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <span className="font-script text-3xl text-[#E598A8]">
              Erikabless Perzonalizate
            </span>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Personalizamos ideas, creamos recuerdos • Miami, FL
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            {WHATSAPP_NUMBER && (
              <a
                href={getWhatsAppLink("¡Hola Erikabless! ✨")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#E598A8] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            )}

            {INSTAGRAM_URL && (
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#E598A8] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            )}

            {TIKTOK_URL && (
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#E598A8] transition-colors"
              >
                <TikTokIcon className="w-4 h-4" />
                <span>TikTok</span>
              </a>
            )}
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Erikabless Perzonalizate. Todos los
          derechos reservados.
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      {WHATSAPP_NUMBER && (
        <a
          href={getWhatsAppLink(
            "¡Hola Erikabless! ✨ Estuve viendo su página y me gustaría conversar."
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#D87A90] hover:bg-[#c5667c] text-white shadow-xl shadow-[#D87A90]/35 flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      )}

      {/* Modal Lightbox al ampliar imagen del carrusel */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Imagen ampliada: ${zoomedImage.alt}`}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl"
          >
            <button
              ref={lightboxCloseRef}
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label="Cerrar imagen ampliada"
              className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              className="w-full max-h-[75vh] object-contain rounded-2xl mx-auto"
            />
            <p className="text-center font-serif font-semibold text-sm sm:text-base text-[#1F1F1F] mt-3">
              {zoomedImage.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}