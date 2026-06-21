import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { fetchProducts, type Product } from '@/lib/products';
import { BirdCard } from '@/components/BirdCard';

export const Route = createFileRoute('/catalog')({
  head: () => ({
    meta: [
      { title: 'Catálogo de aves — Aviario Selecto' },
      {
        name: 'description',
        content:
          'Conoce todas las aves disponibles en Aviario Selecto: canarios, agapornis, ninfas, periquitos y más. Compra fácil por WhatsApp.',
      },
      { property: 'og:title', content: 'Catálogo — Aviario Selecto' },
      {
        property: 'og:description',
        content: 'Todas las aves disponibles en nuestro criadero de Sullana, Piura.',
      },
    ],
  }),
  component: CatalogoPage,
});

function CatalogoPage() {
  useEffect(() => {
    document.title = 'Catálogo de aves — Aviario Selecto';
  }, []);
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
        setError('No se pudieron cargar los productos. Intenta de nuevo.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
      <div className="mb-12 max-w-2xl">
        <p className="text-sm font-medium tracking-wider uppercase text-primary/80">Catálogo</p>
        <h1 className="text-4xl md:text-5xl font-display font-semibold mt-2">
          Nuestras aves disponibles
        </h1>
        <p className="mt-4 text-muted-foreground">
          Toca una tarjeta para conocer los detalles del ave o agrégala directamente al carrito.
          Cerramos cada pedido por WhatsApp.
        </p>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-80 rounded-3xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">
          {error}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">
          No hay productos disponibles aún.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <BirdCard key={product.id} bird={product} />
          ))}
        </div>
      )}
    </section>
  );
}
