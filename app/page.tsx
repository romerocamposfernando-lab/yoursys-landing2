"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  QrCode,
  CreditCard,
  BarChart3,
  ArrowRight,
  Utensils,
  Zap,
  TrendingDown,
  X,
  ChevronDown,
  Star,
  Phone,
  Mail,
  Shield,
} from "lucide-react";

// ─── tipos ───────────────────────────────────────────────────────────────────
interface Feature {
  title: string;
  text: string;
  icon: React.ReactNode;
  points: string[];
}

// ─── datos ───────────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Carlos Muñoz",
    role: "Dueño — La Leña Restaurante",
    location: "Santiago, Chile",
    text: "Desde que implementamos YourSys, los pedidos llegan directo a cocina sin errores. La rotación de mesas mejoró un 30% y los meseros ahora se enfocan en atender mejor.",
    rating: 5,
    initials: "CM",
  },
  {
    name: "Valentina Rojas",
    role: "Administradora — Café Berlín",
    location: "Valparaíso, Chile",
    text: "El panel de administración es increíblemente claro. Ahora sé exactamente cuánto vendí, qué productos rotan más y cuándo tengo picos de demanda. Tomamos mejores decisiones.",
    rating: 5,
    initials: "VR",
  },
  {
    name: "Felipe Contreras",
    role: "Chef & Socio — Patio Sur",
    location: "Concepción, Chile",
    text: "Los pedidos llegan a cocina perfectamente descritos, sin el teléfono de garzón de por medio. Cometemos la mitad de los errores que antes. Vale cada peso.",
    rating: 5,
    initials: "FC",
  },
];

const PLANS = [
  {
    name: "Básico",
    price: "$49.990",
    period: "/mes",
    desc: "Perfecto para empezar",
    color: "from-slate-700/40 to-slate-800/40",
    accent: "border-white/10",
    badge: null,
    features: [
      "Hasta 20 mesas",
      "Menú digital QR",
      "Pedidos desde mesa",
      "Panel de administración",
      "Soporte por email",
    ],
    cta: "Empezar gratis 14 días",
  },
  {
    name: "Profesional",
    price: "$89.990",
    period: "/mes",
    desc: "El más popular",
    color: "from-cyan-400/10 to-blue-600/10",
    accent: "border-cyan-300/40",
    badge: "Más popular",
    features: [
      "Mesas ilimitadas",
      "Menú digital QR",
      "Pedidos desde mesa",
      "Pagos Webpay + Apple Pay",
      "Panel avanzado + reportes",
      "Integración cocina (KDS)",
      "Soporte prioritario 24/7",
    ],
    cta: "Empezar gratis 14 días",
  },
  {
    name: "Empresa",
    price: "A medida",
    period: "",
    desc: "Para cadenas y grupos",
    color: "from-violet-500/10 to-purple-700/10",
    accent: "border-violet-400/30",
    badge: null,
    features: [
      "Todo lo del plan Profesional",
      "Multi-sucursal",
      "API & integraciones custom",
      "Onboarding presencial",
      "SLA garantizado",
      "Gerente de cuenta dedicado",
    ],
    cta: "Hablar con ventas",
  },
];

const FAQS = [
  {
    q: "¿Funciona sin conexión a internet?",
    a: "YourSys requiere conexión estable para sincronización en tiempo real. Sin embargo, los pedidos tomados en modo offline se envían automáticamente cuando se recupera la conexión. Recomendamos siempre tener una conexión de respaldo (datos móviles) en el local.",
  },
  {
    q: "¿Cuánto demora la implementación?",
    a: "La configuración inicial toma menos de 2 horas. Nuestro equipo te ayuda a cargar tu menú, configurar las mesas y capacitar al personal. La mayoría de restaurantes está operando en el mismo día.",
  },
  {
    q: "¿Es compatible con mi sistema POS actual?",
    a: "YourSys funciona de forma independiente y también ofrece integración con los principales sistemas POS del mercado chileno. Si usas un POS específico, contáctanos y verificamos la compatibilidad.",
  },
  {
    q: "¿Cómo llegan los pedidos a cocina?",
    a: "Los pedidos aparecen en pantalla en el KDS (Kitchen Display System) de cocina en tiempo real. También pueden imprimirse automáticamente en una impresora térmica. El equipo de cocina ve la mesa, los productos y las observaciones del cliente al instante.",
  },
  {
    q: "¿Qué pasa si tengo un problema durante el servicio?",
    a: "Los planes Profesional y Empresa incluyen soporte prioritario 24/7 por WhatsApp y teléfono. Respondemos en menos de 15 minutos durante horario de servicio.",
  },
  {
    q: "¿Puedo probar antes de pagar?",
    a: "Sí, ofrecemos 14 días de prueba gratuita sin tarjeta de crédito requerida. Al final del período puedes elegir el plan que mejor se adapte a tu restaurante.",
  },
];

// ─── componentes auxiliares ───────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left text-white hover:text-cyan-300 transition-colors"
      >
        <span className="font-semibold text-lg">{q}</span>
        <ChevronDown
          className={`w-5 h-5 shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-cyan-300" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-slate-400 leading-8">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── componente principal ─────────────────────────────────────────────────────
export default function YourSysLandingPage() {
  const [selectedFeature, setSelectedFeature] = React.useState<Feature | null>(null);
  const [formData, setFormData] = React.useState({
    name: "",
    restaurant: "",
    phone: "",
    message: "",
  });
  const [formSent, setFormSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);

  React.useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setFormSent(true);
  };

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <div
      className="min-h-screen text-white"
      style={{
        background:
          "radial-gradient(circle at 20% 10%, rgba(54,255,227,0.18), transparent 28%), radial-gradient(circle at 80% 20%, rgba(26,106,232,0.16), transparent 30%), radial-gradient(circle at 30% 80%, rgba(141,119,242,0.14), transparent 32%), linear-gradient(180deg, #030305 0%, #050509 45%, #000000 100%)",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Glows de fondo */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(54,255,227,0.12),transparent_40%)]" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_right,rgba(26,106,232,0.10),transparent_35%)]" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,rgba(141,119,242,0.08),transparent_35%)]" />
      <div className="fixed top-[-300px] left-1/2 -translate-x-1/2 -z-10 w-[1200px] h-[1200px] bg-[#36FFE3]/8 blur-[250px] rounded-full" />

      {/* ── HEADER ── */}
      <header className="border-b border-white/10 bg-black/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="YourSys" width={48} height={48} className="h-12 w-auto" priority />
            <div>
              <h1 className="font-bold text-xl">YourSys</h1>
              <p className="text-sm text-slate-400">Smart Ordering & Payments</p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            {[
              { label: "Inicio", id: "" },
              { label: "Funciones", id: "funciones principales" },
              { label: "Beneficios", id: "features" },
              { label: "FAQ", id: "faq" },
              { label: "Contacto", id: "contact" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => item.id ? scrollTo(item.id) : window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-cyan-300 transition"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#36FFE3] to-[#1A6AE8] text-slate-950 font-bold px-6 py-3 transition hover:scale-105"
          >
            <span className="absolute inset-0 -translate-x-full animate-[shimmer_4s_linear_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <span className="relative z-10">Comenzar gratis</span>
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <motion.section className="relative overflow-hidden min-h-[90vh] flex items-center">
        <div className="relative max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-8">
              Simplifica
              <br />
              pedidos y pagos
              <br />
              con{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                YourSyS
              </span>
            </h1>

            <p className="text-xl text-slate-300 leading-9 max-w-2xl mb-10">
             Todo lo que necesitas para tu restaurante más eficiente
            </p>

            <div className="flex flex-wrap gap-5">
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="rounded-full bg-gradient-to-r from-[#36FFE3] to-[#1A6AE8] text-slate-950 font-black px-10 py-5 text-lg shadow-2xl shadow-cyan-500/20 transition-all hover:scale-105 inline-flex"
              >
                Comenzar gratis
              </button>
              <button
                type="button"
                onClick={() => scrollTo("features")}
                className="rounded-full border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-xl px-10 py-5 text-lg transition-all hover:scale-105 inline-flex"
              >
                Ver beneficios
              </button>
            </div>

            {/* Social proof mínimo debajo del CTA */}
            <div className="flex items-center gap-4 mt-10">
              <div className="flex -space-x-3">
                {["CM", "VR", "FC"].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 border-2 border-black flex items-center justify-center text-xs font-bold text-slate-950"
                  >
                    {i}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-400">
                  Más de <span className="text-white font-semibold">50 restaurantes</span> en Chile
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-10 mt-10">
              <div>
                <p className="text-4xl font-black text-cyan-300">+ Rapidez</p>
                <p className="text-slate-400 mt-2">Mejor experiencia</p>
              </div>
              <div>
                <p className="text-4xl font-black text-cyan-300">+ Control</p>
                <p className="text-slate-400 mt-2">Información centralizada</p>
              </div>
            </div>
          </motion.div>

          {/* Dashboard hero — mockup iPhone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto max-w-[340px]"
          >
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#36FFE3]/20 blur-3xl" />

            {/* Marco del iPhone */}
            <div className="relative rounded-[3rem] border-[6px] border-[#1c1c1e] bg-[#1c1c1e] p-2 shadow-2xl shadow-cyan-500/10">
              {/* Botón lateral (power) */}
              <div className="absolute right-[-6px] top-28 h-16 w-[6px] rounded-r-sm bg-[#0a0a0b]" />
              {/* Botones de volumen */}
              <div className="absolute left-[-6px] top-24 h-10 w-[6px] rounded-l-sm bg-[#0a0a0b]" />
              <div className="absolute left-[-6px] top-36 h-10 w-[6px] rounded-l-sm bg-[#0a0a0b]" />

              {/* Pantalla */}
              <div className="relative overflow-hidden rounded-[2.4rem] bg-[#070b14] border border-cyan-300/20">
                {/* Dynamic Island */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 h-6 w-24 rounded-full bg-black z-20" />

                {/* Barra de estado */}
                <div className="flex items-center justify-between px-7 pt-3 pb-1 text-[11px] font-semibold text-white">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px]">●●●</span>
                  </div>
                </div>

                <div className="px-5 pb-7 pt-2">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-slate-400 text-xs">YourSys Dashboard</p>
                      <h3 className="text-xl font-black mt-1">Resumen en vivo</h3>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-400/10 text-emerald-300 text-xs font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Online
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                      <p className="text-slate-400 text-xs mb-1">Pedidos hoy</p>
                      <p className="text-2xl font-black">128</p>
                    </div>
                    <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                      <p className="text-slate-400 text-xs mb-1">Ventas</p>
                      <p className="text-2xl font-black">$1.2M</p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-bold text-sm">Actividad reciente</p>
                      <p className="text-cyan-300 text-xs">Ahora</p>
                    </div>
                    <div className="space-y-2">
                      {[
                        ["Mesa 2", "Pago realizado", "Completado"],
                        ["Mesa 7", "Nuevo pedido", "Pendiente"],
                      ].map((order, i) => (
                        <div key={i} className="flex items-center justify-between rounded-xl bg-black/30 border border-white/5 p-3">
                          <div>
                            <p className="font-bold text-sm">{order[0]}</p>
                            <p className="text-slate-400 text-xs">{order[1]}</p>
                          </div>
                          <span className="rounded-full bg-cyan-300/10 text-cyan-300 px-2.5 py-1 text-[10px] font-bold">
                            {order[2]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      ["14", "Mesas"],
                      ["8m", "Promedio"],
                      ["42", "Productos"],
                    ].map(([v, l]) => (
                      <div key={l} className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
                        <p className="text-cyan-300 font-black text-base">{v}</p>
                        <p className="text-slate-400 text-[10px]">{l}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Home indicator */}
                <div className="flex justify-center pb-2">
                  <div className="h-1 w-28 rounded-full bg-white/30" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ── FUNCIONES PRINCIPALES ── */}
<section id="funciones" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-cyan-300 font-bold mb-3 uppercase tracking-[0.2em] text-sm">
            Funciones principales
          </p>
          <h2 className="text-4xl md:text-6xl font-black mb-5">
            Una plataforma completa,
            <span className="text-cyan-300"> simple y moderna</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-8">
            Herramientas pensadas para mejorar la experiencia del cliente y ordenar
            la operación del restaurante.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 items-stretch">
          {/* Card grande — Pedidos */}
          <button
            type="button"
            onClick={() =>
              setSelectedFeature({
                title: "Pedidos desde mesa",
                text: "Los clientes pueden revisar el menú, realizar pedidos y agilizar toda la experiencia sin esperar a un mesero.",
                icon: <Utensils className="w-10 h-10 text-cyan-300" />,
                points: [
                  "Pedidos más rápidos",
                  "Menos tiempo de espera",
                  "Mayor rotación de mesas",
                  "Experiencia moderna para el cliente",
                ],
              })
            }
            className="text-left group relative overflow-hidden lg:col-span-2 h-full lg:row-span-2 min-h-[500px] rounded-[2rem] border border-cyan-300/20 bg-white/5 p-8 shadow-2xl shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-2 hover:border-[#F757AC]/40 hover:shadow-2xl hover:shadow-[#F757AC]/20"
          >
            <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F757AC] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-[#F757AC]/20 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="w-20 h-20 rounded-3xl bg-cyan-300/10 border border-cyan-300/20 flex items-center justify-center mb-8">
                <Utensils className="w-10 h-10 text-cyan-300" />
              </div>
              <h3 className="text-5xl font-black mb-6">Pedidos desde mesa</h3>
              <p className="text-slate-300 text-lg leading-8 mb-8">
                Permite que los clientes avancen más rápido en su experiencia.
              </p>
              <div className="flex items-center gap-2 text-[#F757AC] font-bold">
                Ver más <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </button>

          {/* Centro de Administración */}
          <button
            type="button"
            onClick={() =>
              setSelectedFeature({
                title: "Centro de Administración",
                text: "Controla pedidos, ventas, mesas activas y métricas importantes desde un único panel en tiempo real.",
                icon: <BarChart3 className="w-10 h-10 text-cyan-300" />,
                points: [
                  "Dashboard en tiempo real",
                  "Seguimiento de ventas",
                  "Control de pedidos y mesas",
                  "Información clara para tomar decisiones",
                ],
              })
            }
            className="text-left group relative overflow-hidden lg:col-span-2 rounded-[2rem] border border-cyan-300/20 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#F757AC]/40 hover:shadow-2xl hover:shadow-[#F757AC]/20"
          >
            <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F757AC] to-transparent opacity-0 group-hover:opacity-100" />
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#F757AC]/20 blur-3xl opacity-0 group-hover:opacity-100" />
            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
              <div className="w-16 h-16 rounded-2xl bg-cyan-300/10 border border-cyan-300/20 flex items-center justify-center shrink-0">
                <BarChart3 className="w-8 h-8 text-cyan-300" />
              </div>
              <div>
                <h3 className="text-3xl font-black mb-3">Centro de Administración</h3>
                <p className="text-slate-400 mb-4">Una vista general para administrar tu restaurante.</p>
                <div className="flex items-center gap-2 text-[#F757AC] font-bold">
                  Ver más <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </button>

          {/* Pagos */}
          <button
            type="button"
            onClick={() =>
              setSelectedFeature({
                title: "Pagos simples",
                text: "Permite a tus clientes pagar de forma rápida y segura utilizando los métodos de pago más utilizados.",
                icon: <CreditCard className="w-10 h-10 text-[#F757AC]" />,
                points: [
                  "Compatible con Webpay",
                  "Compatible con Apple Pay",
                  "Pago rápido desde el celular",
                  "Proceso simple para el cliente",
                ],
              })
            }
            className="text-left group relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#F757AC]/40 hover:shadow-2xl hover:shadow-[#F757AC]/20"
          >
            <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F757AC] to-transparent opacity-0 group-hover:opacity-100" />
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#F757AC]/20 blur-3xl opacity-0 group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#F757AC]/10 border border-[#F757AC]/20 flex items-center justify-center mb-6">
                <CreditCard className="w-8 h-8 text-[#F757AC]" />
              </div>
              <h3 className="text-2xl font-black mb-3">Pagos simples</h3>
              <p className="text-slate-400 mb-4">Apple Pay / Webpay</p>
              <div className="flex items-center gap-2 text-[#F757AC] font-bold">
                Ver más <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </button>

          {/* Menú digital */}
          <button
            type="button"
            onClick={() =>
              setSelectedFeature({
                title: "Menú digital",
                text: "Tus clientes pueden acceder al menú escaneando un código QR y visualizar productos, precios y promociones actualizadas.",
                icon: <QrCode className="w-10 h-10 text-cyan-300" />,
                points: [
                  "Menú actualizado en tiempo real",
                  "Acceso mediante código QR",
                  "Sin necesidad de imprimir cartas",
                  "Información clara para el cliente",
                ],
              })
            }
            className="text-left group relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#F757AC]/40 hover:shadow-2xl hover:shadow-[#F757AC]/20"
          >
            <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F757AC] to-transparent opacity-0 group-hover:opacity-100" />
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#F757AC]/20 blur-3xl opacity-0 group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-cyan-300/10 border border-cyan-300/20 flex items-center justify-center mb-6">
                <QrCode className="w-8 h-8 text-cyan-300" />
              </div>
              <h3 className="text-2xl font-black mb-3">Menú digital</h3>
              <p className="text-slate-400 mb-4">Información clara y actualizada.</p>
              <div className="flex items-center gap-2 text-[#F757AC] font-bold">
                Ver más <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* ── BENEFICIOS ── */}
      <motion.section id="features" className="relative py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center mb-20">
            <p className="text-cyan-300 font-bold mb-4 tracking-wide uppercase text-sm">
              ¿Por qué YourSyS?
            </p>
            <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
              Beneficios reales para
              <span className="text-cyan-300"> tu restaurante</span>
            </h2>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-9">
              Reduce tiempos de espera, minimiza errores y mejora la experiencia de
              tus clientes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {[
              {
                icon: <Zap className="w-8 h-8 text-[#A855F7]" />,
                title: "Atención más rápida",
                text: "Los clientes pueden pedir apenas se sientan en la mesa, reduciendo tiempos de espera.",
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-[#F757AC]" />,
                title: "Control total",
                text: "Visualiza ventas, pedidos y actividad del restaurante en tiempo real.",
              },
              {
                icon: <TrendingDown className="w-8 h-8 text-cyan-300" />,
                title: "Menos errores",
                text: "Los pedidos llegan directamente a cocina evitando errores de comunicación.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-white/5 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#F757AC]/40 hover:bg-white/10 hover:shadow-2xl hover:shadow-[#F757AC]/20"
              >
                <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent opacity-100" />
                <div className="pointer-events-none absolute -bottom-24 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-cyan-300/10 blur-3xl opacity-60" />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-300/10 border border-cyan-300/20 flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    {item.icon}
                  </div>
                  <h3 className="text-3xl font-black mb-4">{item.title}</h3>
                  <p className="text-slate-400 leading-8 text-lg">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── PANEL ADMINISTRACIÓN ── */}
      <motion.section id="admin" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-cyan-300 font-bold mb-3">Panel de administración</p>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Centro de control para tu restaurante
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-8">
            Todo integrado en un solo lugar para gestionar tu restaurante completo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            {[
              "Mantén tu menú actualizado en segundos",
              "Supervisa la operación en tiempo real",
              "Analiza el rendimiento de tu negocio",
              "Reduce errores y mejora la organización",
              "Accede a información clara para tomar decisiones",
              "Gestiona tu restaurante desde cualquier lugar",
              "Plataforma moderna y fácil de utilizar",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden flex items-center gap-4 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_bottom,rgba(247,87,172,0.16),transparent_45%),rgba(255,255,255,0.05)] p-5 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#F757AC]/40 hover:shadow-2xl hover:shadow-[#F757AC]/10"
              >
                <div className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F757AC]/70 to-transparent opacity-100" />
                <div className="pointer-events-none absolute -bottom-16 left-1/2 h-32 w-48 -translate-x-1/2 rounded-full bg-[#F757AC]/10 blur-3xl opacity-60" />
                <div className="relative z-10 w-11 h-11 rounded-xl bg-cyan-300/10 flex items-center justify-center text-cyan-300 font-black transition-all duration-500 group-hover:scale-125 group-hover:rotate-6">
                  ✓
                </div>
                <p className="relative z-10 text-lg text-white font-medium">{item}</p>
              </motion.div>
            ))}
          </div>

          <div className="relative">
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { v: "+25%", l: "Mayor eficiencia", sub: "vs. sistema tradicional*" },
                { v: "24/7", l: "Acceso al sistema", sub: "desde cualquier dispositivo" },
                { v: "< 2h", l: "Implementación", sub: "y tu restaurante está listo" },
              ].map(({ v, l, sub }) => (
                <div key={l} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                  <p className="text-cyan-300 text-2xl font-black">{v}</p>
                  <p className="text-slate-400 text-xs mt-1">{l}</p>
                  <p className="text-slate-600 text-[10px] mt-1 leading-tight">{sub}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-400/10 via-white/[0.04] to-blue-600/10 p-6 md:p-10 shadow-2xl shadow-cyan-500/10">
              <div className="rounded-2xl bg-[#070b14] p-6 border border-white/10">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-slate-400 text-sm">Panel YourSys</p>
                    <h3 className="text-2xl font-black text-white">Resumen de hoy</h3>
                  </div>
                  <div className="px-4 py-2 rounded-full bg-emerald-400/10 text-emerald-300 text-sm font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                    En vivo
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { l: "Pedidos", v: "128" },
                    { l: "Ventas", v: "$1.2M" },
                    { l: "Mesas activas", v: "14" },
                    { l: "Tiempo promedio", v: "8m" },
                  ].map(({ l, v }) => (
                    <div key={l} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                      <p className="text-slate-400 text-sm">{l}</p>
                      <p className="text-3xl font-black text-white">{v}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-white">Pedidos recientes</h4>
                    <p className="text-cyan-300 text-sm">Actualizado ahora</p>
                  </div>
                  <div className="space-y-3">
                    {[
                      ["Mesa 4", "Pedido enviado", "$24.900"],
                      ["Mesa 7", "Preparando", "$18.500"],
                      ["Retiro", "Pago realizado", "$32.000"],
                    ].map((order, i) => (
                      <div key={i} className="flex items-center justify-between rounded-xl bg-black/30 border border-white/5 p-3">
                        <div>
                          <p className="font-bold text-white">{order[0]}</p>
                          <p className="text-slate-400 text-sm">{order[1]}</p>
                        </div>
                        <p className="text-cyan-300 font-bold">{order[2]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="text-slate-600 text-xs mt-3 text-center">
              * Basado en promedio de clientes activos durante los primeros 3 meses.
            </p>
          </div>
        </div>
      </motion.section>
        
      
      
      {/* ── FAQ ── */}
<section id="faq" className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-cyan-300 font-bold mb-3 uppercase tracking-[0.2em] text-sm">
              Preguntas Frecuentes
            </p>
            <h2 className="text-4xl md:text-5xl font-black">
              Todo lo que necesitas{" "}
              <span className="text-cyan-300">saber</span>
            </h2>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl px-8 py-2">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
</section>

      {/* ── CONTACTO ── */}
      <motion.section id="contact" className="max-w-7xl mx-auto px-6 pb-28">
        <div className="rounded-[2.5rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-400/10 via-white/[0.03] to-blue-600/10 backdrop-blur-xl overflow-hidden">
          <div className="p-10 md:p-16 flex flex-col items-center text-center">
            <p className="text-cyan-300 font-bold mb-3 uppercase tracking-[0.2em] text-sm">Empieza hoy</p>
            <h2 className="text-4xl md:text-5xl font-black mb-5 leading-tight">
              Lleva tu sistema 
              <br />
              <span className="text-cyan-300">a otro nivel</span>
            </h2>
            <p className="text-slate-400 text-lg leading-8 mb-10 max-w-xl">
              Contáctanos por WhatsApp y te mostramos cómo funciona en tu restaurante. Sin compromiso, 14 días gratis.
            </p>
 
            <a
              href="https://wa.me/56945834275"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-10 py-5 text-white font-black text-xl shadow-2xl shadow-[#25D366]/30 transition-all hover:scale-105 hover:shadow-[#25D366]/50 mb-10"
            >
              <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Hablar por WhatsApp
            </a>
 
            <div className="flex flex-wrap justify-center gap-8 text-slate-400">
              {[
                { icon: <Mail className="w-5 h-5 text-cyan-300" />, text: "contactoyoursys.cl@gmail.com" },
                { icon: <Phone className="w-5 h-5 text-cyan-300" />, text: "+56 9 4583 4275" },
                { icon: <Shield className="w-5 h-5 text-cyan-300" />, text: "Sin tarjeta de crédito requerida" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  {icon}
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
      
    {/* ── FOOTER ── */}
<footer className="border-t border-white/10 py-16">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
 
      {/* Logo y descripción */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <Image src="/logo.png" alt="YourSys" width={40} height={40} className="h-10 w-auto opacity-80" />
          <span className="font-bold text-lg text-white">YourSys</span>
        </div>
        <p className="text-slate-500 text-sm leading-7">
          El sistema más completo para simplificar pedidos y pagos en tu restaurante en Chile.
        </p>
      </div>
 
      {/* Producto */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 mb-5">Producto</p>
        <ul className="space-y-3">
          {[
            { label: "Funciones", id: "funciones" },
            { label: "¿Por qué YourSys?", id: "features" },
            { label: "FAQ", id: "faq" },
          ].map((item) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "instant" })}
                className="text-slate-500 hover:text-white transition text-sm"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
 
      {/* Contacto */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 mb-5">Contacto</p>
        <ul className="space-y-3">
          <li>
            <a
              href="https://wa.me/56945834275?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20YourSys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition text-sm"
            >
              WhatsApp
            </a>
          </li>
          <li>
            <a
              href="mailto:contactoyoursys.cl@gmail.com"
              className="text-slate-500 hover:text-white transition text-sm"
            >
              Email
            </a>
          </li>
        </ul>
      </div>
 
    </div>
 
    {/* Línea inferior */}
    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-600 text-xs">
      <p>© {new Date().getFullYear()} YourSys. Hecho en Chile. Todos los derechos reservados.</p>
      <div className="flex gap-6">
        <a href="/terminos" className="hover:text-slate-400 transition cursor-pointer">Términos y Condiciones</a>
        <a href="/privacidad" className="hover:text-slate-400 transition cursor-pointer">Privacidad</a>
      </div>
    </div>
 
  </div>
</footer>

      {/* ── MODAL FEATURE ── */}
      <AnimatePresence>
        {selectedFeature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setSelectedFeature(null)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl rounded-[2rem] border border-white/10 bg-[#11131c] p-8 shadow-2xl shadow-[#F757AC]/20"
            >
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10">
                {selectedFeature.icon}
              </div>
              <h3 className="mb-4 text-3xl font-black">{selectedFeature.title}</h3>
              <p className="mb-6 text-lg leading-8 text-slate-400">{selectedFeature.text}</p>
              <div className="space-y-3">
                {selectedFeature.points.map((point, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-300">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F757AC]/15 text-[#F757AC]">
                      ✓
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── WHATSAPP FLOTANTE ── */}
      <a
        href="https://wa.me/56945834275?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20YourSys"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-4 text-white font-bold shadow-2xl shadow-[#25D366]/40 transition-all hover:scale-110 hover:shadow-[#25D366]/60 group"
        aria-label="Contactar por WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 fill-white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 text-sm">
          Chatea con nosotros
        </span>
      </a>
    </div>
  );
}