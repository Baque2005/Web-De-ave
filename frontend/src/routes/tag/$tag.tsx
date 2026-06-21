import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { TAG_OPTIONS } from '../../lib/tags';
import { fetchProducts, type Product } from '../../lib/products';

function formatPEN(n: number) {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 0,
  }).format(n);
}

export const Route = createFileRoute('/tag/$tag')({
  head: ({ params }) => ({
    meta: [
      { title: `Etiqueta ${params.tag} — Aviario Selecto` },
      {
        name: 'description',
        content: `Aves en venta con etiqueta ${params.tag} en Aviario Selecto.`,
      },
      {
        name: 'keywords',
        content: `aves ${params.tag}, catálogo de aves, venta de aves, ${params.tag} aves`,
      },
    ],
  }),
  component: TagPage,
});

function TagPage() {
  const params = Route.useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const normalizedTag = params.tag.toLowerCase();

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        if (!active) return;
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        if (!active) return;
        setLoading(false);
      }
    };
    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(
    () => products.filter((product) => product.tag?.toLowerCase() === normalizedTag),
    [normalizedTag, products]
  );

  const tagLabel = TAG_OPTIONS.find((tag) => tag.toLowerCase() === normalizedTag) ?? params.tag;

  return (
    <div className="min-h-screen bg-gradient-warm text-foreground px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-widest text-primary/80">Etiqueta</p>
          <h1 className="text-4xl font-display font-semibold">
            Productos para etiqueta “{tagLabel}”
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Aquí verás únicamente las aves que coinciden con la etiqueta seleccionada.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/catalogo"
              className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
            >
              Ver catálogo completo
            </Link>
            <Link
              to="/tag"
              className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground hover:border-primary transition"
            >
              Ver todas las etiquetas
            </Link>
          </div>
        </header>

        <div className="rounded-3xl bg-card p-6 shadow-soft">
          {loading ? (
            <div className="flex min-h-[240px] items-center justify-center">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                Cargando productos...
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              No se encontraron productos con esta etiqueta.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((bird) => (
                <article
                  key={bird.id}
                  className="rounded-3xl overflow-hidden border border-border bg-background shadow-soft"
                >
                  <img src={bird.image} alt={bird.name} className="h-56 w-full object-cover" />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h2 className="font-display text-xl font-semibold">{bird.name}</h2>
                        <p className="text-xs text-muted-foreground mt-1">{bird.species}</p>
                      </div>
                      <span className="text-primary font-semibold">{formatPEN(bird.price)}</span>
                    </div>
                    {bird.tag ? (
                      <p className="mt-3 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs uppercase tracking-wide text-primary">
                        {bird.tag}
                      </p>
                    ) : null}
                    <p className="mt-4 text-sm text-muted-foreground">{bird.description}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
