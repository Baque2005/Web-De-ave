import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { fetchProducts, type Product } from '../lib/products';

function formatPEN(n: number) {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 0,
  }).format(n);
}

export const Route = createFileRoute('/catalogo')({
  head: () => ({
    meta: [
      { title: 'Catálogo — Aviario Selecto' },
      {
        name: 'description',
        content:
          'Explora el catálogo de aves disponibles en Aviario Selecto. Filtra por etiqueta y encuentra aves publicadas.',
      },
      {
        name: 'keywords',
        content:
          'catálogo aves, venta de aves, canarios, agapornis, ninfas, aves en Piura, aves en Sullana',
      },
    ],
  }),
  component: Catalog,
});

function Catalog() {
  const [query, setQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);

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

  const productTags = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.tag?.trim() ?? '').filter(Boolean))).sort(
      (a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' })
    );
  }, [products]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesTag = tagFilter ? product.tag?.toLowerCase() === tagFilter.toLowerCase() : true;

      const matchesQuery = normalized
        ? product.name.toLowerCase().includes(normalized) ||
          product.species.toLowerCase().includes(normalized) ||
          (product.description ?? '').toLowerCase().includes(normalized) ||
          product.tag?.toLowerCase().includes(normalized)
        : true;

      return matchesTag && matchesQuery;
    });
  }, [products, query, tagFilter]);

  return (
    <div className="min-h-screen bg-gradient-warm px-4 py-16 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-soft lg:p-12">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative z-10">
            <h1 className="mt-5 text-4xl font-bold md:text-5xl">Catálogo de aves disponibles</h1>

            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              Descubre nuestra selección de aves cuidadosamente publicadas. Encuentra ejemplares por
              especie, categoría o nombre y conoce sus detalles antes de realizar tu compra.
            </p>
          </div>
        </section>

        {/* BUSCADOR */}
        <section className="rounded-[2rem] border border-border bg-card p-6 shadow-soft">
          <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre, especie o etiqueta..."
              className="
                h-14 rounded-2xl border border-border
                bg-background px-5 outline-none
                transition focus:border-primary
              "
            />

            <select
              value={tagFilter}
              onChange={(e) => setTagFilter(e.target.value)}
              className="
                h-14 rounded-2xl border border-border
                bg-background px-5 outline-none
                transition focus:border-primary
              "
            >
              <option value="">Todas las categorías</option>

              {productTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>

          {productTags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {productTags.map((tag) => {
                const active = tag.toLowerCase() === tagFilter.toLowerCase();

                return (
                  <button
                    key={tag}
                    onClick={() => setTagFilter(active ? '' : tag)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border bg-background hover:border-primary'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* CABECERA */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-semibold">Catálogo</h2>

          <p className="text-sm text-muted-foreground">
            Mostrando {filtered.length} de {products.length} aves
          </p>
        </div>

        {/* CONTENIDO */}
        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-[2rem] border border-border bg-card shadow-soft">
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              Cargando catálogo...
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-[2rem] border border-border bg-card py-24 text-center shadow-soft">
            <h3 className="text-xl font-semibold">No se encontraron resultados</h3>

            <p className="mt-3 text-muted-foreground">
              Intenta cambiar tu búsqueda o eliminar algunos filtros.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <Link
                key={product.id}
                to="/productos/$id"
                params={{ id: product.id }}
                className="block"
              >
                <article
                  className="
          group h-full overflow-hidden rounded-[2rem]
          border border-border bg-card
          transition-all duration-300
          hover:-translate-y-2
          hover:border-primary/40
          hover:shadow-2xl
          cursor-pointer
        "
                >
                  <div className="relative overflow-hidden">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="
                h-72 w-full object-cover
                transition-all duration-700
                group-hover:scale-110
              "
                      />
                    ) : (
                      <div className="grid h-72 place-items-center bg-muted text-muted-foreground">
                        Sin imagen
                      </div>
                    )}

                    {product.tag && (
                      <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex h-[260px] flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold transition-colors group-hover:text-primary">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">{product.species}</p>
                      </div>

                      <span className="text-xl font-bold text-primary whitespace-nowrap">
                        {formatPEN(product.price)}
                      </span>
                    </div>

                    <p className="mt-4 line-clamp-3 text-sm text-muted-foreground">
                      {product.description ??
                        'Este producto no cuenta con una descripción disponible.'}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-6">
                      <span className="inline-flex items-center gap-2 font-semibold text-primary">
                        Ver detalles →
                      </span>

                      <span className="text-xs text-muted-foreground">Disponible</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
