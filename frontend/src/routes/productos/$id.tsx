import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { fetchProducts, fetchProductById, type Product } from '../../lib/products';
import { BirdCard } from '@/components/BirdCard';
import { WHATSAPP_NUMBER } from '@/lib/birds';
import { useCart } from '@/lib/cart';

export const Route = createFileRoute('/productos/$id')({
  head: ({ params }) => ({
    meta: [
      { title: `Producto ${params.id} — Aviario Selecto` },
      { name: 'description', content: `Detalles del producto ${params.id} en Aviario Selecto.` },
      { name: 'keywords', content: `producto aves, ${params.id}, catálogo aves, venta de aves` },
    ],
  }),
  component: ProductDetail,
});

function ProductDetail() {
  const params = Route.useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  // Actualizar el título de la pestaña con el nombre del producto cuando esté disponible
  useEffect(() => {
    if (product) {
      document.title = `Producto ${product.name} — Aviario Selecto`;
    } else {
      document.title = `Producto — Aviario Selecto`;
    }
  }, [product]);

  useEffect(() => {
    if (product && typeof product.quantity === 'number') {
      // Clamp current quantity to available stock
      setQuantity((q) => Math.min(Math.max(1, q), Math.max(1, product.quantity ?? 1)));
    }
  }, [product]);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [productData, products] = await Promise.all([
          fetchProductById(params.id),
          fetchProducts(),
        ]);

        if (!active) return;
        if (!productData) {
          setError('No se encontró el producto solicitado.');
          setProduct(null);
          setRelated(products.slice(0, 4));
        } else {
          setProduct(productData);
          // Preferir productos con la misma etiqueta o especie como recomendaciones
          const sameTag = products.filter(
            (item) => item.id !== params.id && item.tag && item.tag === productData.tag
          );
          const sameSpecies = products.filter(
            (item) =>
              item.id !== params.id &&
              item.species === productData.species &&
              (!item.tag || item.tag !== productData.tag)
          );
          const others = products.filter(
            (item) =>
              item.id !== params.id &&
              item.tag !== productData.tag &&
              item.species !== productData.species
          );

          const picks: Product[] = [];
          for (const p of sameTag) {
            if (picks.length >= 4) break;
            picks.push(p);
          }
          for (const p of sameSpecies) {
            if (picks.length >= 4) break;
            if (!picks.find((x) => x.id === p.id)) picks.push(p);
          }
          // Rellenar con otros productos aleatorios si es necesario
          for (const p of others) {
            if (picks.length >= 4) break;
            if (!picks.find((x) => x.id === p.id)) picks.push(p);
          }

          setRelated(picks);
        }
      } catch (err) {
        if (!active) return;
        setError('No se pudo cargar el producto. Intenta nuevamente.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadData();
    return () => {
      active = false;
    };
  }, [params.id]);

  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-gradient-warm text-foreground px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-primary/80">
              Detalle del producto
            </p>
            <h1 className="text-4xl font-display font-semibold mt-2">
              {product?.name ?? 'Cargando producto...'}
            </h1>
            <p className="text-muted-foreground mt-3 max-w-2xl">
              {product
                ? `Información detallada de ${product.name} para que puedas contactarnos y cerrar tu compra.`
                : 'Buscando producto en el catálogo.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/catalogo"
              className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
            >
              Ver catálogo
            </Link>
            <Link
              to="/"
              className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground hover:border-primary transition"
            >
              Inicio
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-card p-6 shadow-soft">
          {loading ? (
            <div className="flex min-h-[240px] items-center justify-center">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                Cargando producto...
              </div>
            </div>
          ) : error ? (
            <div className="py-20 text-center text-muted-foreground">
              {error}{' '}
              <Link to="/catalogo" className="text-primary hover:underline">
                Volver al catálogo
              </Link>
            </div>
          ) : !product ? (
            <div className="py-20 text-center text-muted-foreground">
              No se encontró el producto.{' '}
              <Link to="/catalogo" className="text-primary hover:underline">
                Volver al catálogo
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
              <div className="rounded-3xl overflow-hidden bg-background shadow-soft">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-96 w-full place-items-center bg-muted text-sm text-muted-foreground">
                    Sin imagen disponible
                  </div>
                )}
              </div>
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="text-sm uppercase tracking-wide text-muted-foreground">
                    {product.tag ?? 'Sin etiqueta'}
                  </p>
                  <h2 className="text-3xl font-display font-semibold">{product.name}</h2>
                  <p className="text-sm text-muted-foreground">Especie: {product.species}</p>
                </div>
                <div className="rounded-3xl border border-border bg-background p-6">
                  <p className="text-sm text-muted-foreground">Precio</p>
                  <p className="mt-2 text-3xl font-display font-semibold text-primary">
                    {new Intl.NumberFormat('es-PE', {
                      style: 'currency',
                      currency: 'PEN',
                      minimumFractionDigits: 0,
                    }).format(product.price)}
                  </p>
                </div>
                <div className="rounded-3xl border border-border bg-background p-6 space-y-4">
                  <h3 className="text-lg font-semibold">Opciones</h3>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((qty) => Math.max(1, qty - 1))}
                      disabled={quantity <= 1}
                      className="h-11 w-11 rounded-full border border-border bg-background text-foreground transition hover:border-primary"
                    >
                      -
                    </button>
                    <span className="min-w-[2rem] text-center text-lg font-semibold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((qty) => qty + 1)}
                      disabled={
                        product && typeof product.quantity === 'number'
                          ? quantity >= product.quantity
                          : false
                      }
                      className="h-11 w-11 rounded-full border border-border bg-background text-foreground transition hover:border-primary"
                    >
                      +
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">
                      {product.quantity != null ? `Stock disponible: ${product.quantity}` : ''}
                    </div>
                    <button
                      onClick={() => {
                        addToCart(product, quantity);
                      }}
                      className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition"
                      disabled={
                        product && typeof product.quantity === 'number'
                          ? product.quantity <= 0
                          : false
                      }
                    >
                      Agregar a carrito
                    </button>
                  </div>
                </div>
                <div className="rounded-3xl border border-border bg-background p-6">
                  <h3 className="text-lg font-semibold">Descripción</h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {product.description ?? 'No hay descripción disponible.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        {product && related.length > 0 ? (
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <h2 className="text-2xl font-display font-semibold mb-6">También te puede interesar</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <BirdCard key={item.id} bird={item} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
