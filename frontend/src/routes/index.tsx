import { createFileRoute, Link } from '@tanstack/react-router';
import { MapPin, Phone, Mail, Feather, ShieldCheck, Truck, Heart, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
const logoUrl = 'https://i.postimg.cc/j26zgmdh/Whats-App-Image-2026-06-19-at-10-58-14-PM.jpg';
const heroImg = 'https://i.pinimg.com/1200x/0f/ed/8e/0fed8e07a3263363f53249448024c769.jpg';
import { ADDRESS, EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from '@/lib/birds';
import { fetchProducts, type Product } from '@/lib/products';
import { BirdCard } from '@/components/BirdCard';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Aviario Selecto — Venta de aves en Sullana, Piura' },
      {
        name: 'description',
        content:
          'Compra canarios, agapornis, ninfas y más aves de calidad en Sullana. Cierra tu pedido por WhatsApp.',
      },
      { property: 'og:title', content: 'Aviario Selecto' },
      {
        property: 'og:description',
        content: 'Aves sanas y bien criadas. Envíos desde Piura, Sullana.',
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProducts();
        if (!active) return;
        setProducts(data);
      } catch (err) {
        if (!active) return;
        setError('No se pudieron cargar los productos. Intenta nuevamente.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const featured = products.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <img
          src={heroImg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-24 md:py-36">
          <div className="max-w-2xl text-primary-foreground animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium ring-1 ring-white/25">
              <Feather className="h-3.5 w-3.5" /> Criadero artesanal en Sullana
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-display font-semibold leading-tight">
              Aves criadas con cariño, listas para tu hogar.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-xl">
              Canarios, agapornis, ninfas y más. Elige tu ave favorita, agrégala al carrito y
              cerramos tu pedido ya!.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/catalogo"
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-6 py-3 text-sm font-semibold hover:brightness-95 transition shadow-lift"
              >
                Ver catálogo completo <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur ring-1 ring-white/30 text-white px-6 py-3 text-sm font-semibold hover:bg-white/20 transition"
              >
                <Phone className="h-4 w-4" /> Escríbenos
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="text-sm font-medium tracking-wider uppercase text-primary/80">
              Destacados
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-semibold mt-2">
              Algunas aves disponibles
            </h2>
          </div>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            Ver catálogo completo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-96 rounded-3xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">
            {error}
          </div>
        ) : featured.length === 0 ? (
          <div className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">
            No hay productos destacados aún.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((product) => (
              <BirdCard key={product.id} bird={product} />
            ))}
          </div>
        )}
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="bg-secondary/60 border-y border-border scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium tracking-wider uppercase text-primary/80">
              Sobre nosotros
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-semibold mt-2">
              Un criadero hecho con paciencia y cariño
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              En <strong>Aviario Selecto</strong> seleccionamos cuidadosamente cada ejemplar.
              Trabajamos desde Sullana, Piura, asegurando aves bien alimentadas, vacunadas y
              socializadas para que lleguen sanas a tu hogar.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-accent" /> Asesoría personalizada
                antes y después de tu compra.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-accent" /> Aves con alimentación
                balanceada y revisión sanitaria.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-accent" /> Coordinamos envíos seguros
                a otras ciudades.
              </li>
            </ul>
          </div>
          <div className="relative">
            <img
              src={logoUrl}
              alt="Logo Aviario Selecto"
              className="w-full max-w-md mx-auto rounded-3xl shadow-lift animate-float"
            />
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="mx-auto max-w-7xl px-4 sm:px-6 py-20 scroll-mt-20">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-wider uppercase text-primary/80">Visítanos</p>
          <h2 className="text-3xl md:text-4xl font-display font-semibold mt-2">
            Estamos en Sullana, Piura
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-card rounded-3xl p-8 shadow-soft space-y-6">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-primary/10 grid place-items-center text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Dirección</h3>
                <p className="text-sm text-muted-foreground mt-1">{ADDRESS}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-primary/10 grid place-items-center text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">WhatsApp</h3>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground mt-1 hover:text-primary transition block"
                >
                  +51 {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-primary/10 grid place-items-center text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Correo</h3>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-sm text-muted-foreground mt-1 hover:text-primary transition break-all block"
                >
                  {EMAIL}
                </a>
              </div>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-whatsapp text-brand-whatsapp-foreground px-6 py-3 font-semibold hover:opacity-90 transition shadow-soft"
            >
              <Phone className="h-5 w-5" /> Escríbenos por WhatsApp
            </a>
          </div>

          <div className="lg:col-span-3 rounded-3xl overflow-hidden shadow-soft min-h-[360px]">
            <iframe
              title="Ubicación Aviario Selecto - Sullana, Piura"
              src="https://www.google.com/maps?q=Sullana,Piura,Peru&output=embed"
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
