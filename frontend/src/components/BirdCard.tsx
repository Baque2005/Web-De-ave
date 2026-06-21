import { Link } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { formatPEN } from '@/lib/birds';
import type { Product } from '@/lib/products';

type ProductCardItem = Product & {
  description?: string;
  tag?: string;
};

export function BirdCard({ bird }: { bird: ProductCardItem }) {
  const { addToCart } = useCart();
  return (
    <article className="group bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-lift transition-all duration-300 flex flex-col">
      <Link
        to="/productos/$id"
        params={{ id: bird.id }}
        className="relative aspect-square overflow-hidden bg-muted block"
      >
        <img
          src={bird.image}
          alt={bird.name}
          loading="lazy"
          width={1024}
          height={1024}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {bird.tag && (
          <span className="absolute top-3 left-3 rounded-full bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 shadow-soft">
            {bird.tag}
          </span>
        )}
        {typeof bird.quantity === 'number' && (
          <span className={`absolute top-3 right-3 rounded-full text-xs font-semibold px-2 py-1 ${bird.quantity > 0 ? 'bg-card text-foreground' : 'bg-destructive text-destructive-foreground'}`}>
            {bird.quantity > 0 ? `${bird.quantity} en stock` : 'Agotado'}
          </span>
        )}
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <Link
          to="/productos/$id"
          params={{ id: bird.id }}
          className="hover:text-primary transition"
        >
          <h3 className="font-display text-xl font-semibold">{bird.name}</h3>
        </Link>
        <p className="text-xs italic text-muted-foreground mt-0.5">{bird.species}</p>
        <p className="text-sm text-muted-foreground mt-3 flex-1">{bird.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-2xl font-display font-semibold text-primary">
            {formatPEN(bird.price)}
          </span>
          <div className="flex items-center gap-2">
            <Link
              to="/productos/$id"
              params={{ id: bird.id }}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Ver
            </Link>
            <button
              onClick={() => addToCart(bird)}
              disabled={typeof bird.quantity === 'number' ? bird.quantity <= 0 : false}
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="h-4 w-4" /> {typeof bird.quantity === 'number' && bird.quantity <= 0 ? 'Agotado' : 'Agregar'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
