import { Link, Outlet } from '@tanstack/react-router';
import { ShoppingCart, Plus, Minus, Trash2, Phone, Feather, X } from 'lucide-react';
const logoUrl = 'https://i.postimg.cc/j26zgmdh/Whats-App-Image-2026-06-19-at-10-58-14-PM.jpg';
import { ADDRESS, EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER, formatPEN } from '@/lib/birds';
import { useCart } from '@/lib/cart';
import { useEffect, useState } from 'react';

export function SiteLayout() {
  const { cart, totalItems, totalPrice, cartOpen, setCartOpen, updateQty, removeItem } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const sendWhatsApp = () => {
    if (cart.length === 0) return;
    const lines = [
      'Hola Aviario Selecto',
      'Solicito confirmar el siguiente pedido:',
      '',
      ...cart.map(
        (i, idx) =>
          `${idx + 1}. ${i.name} — Cantidad: ${i.qty} — Precio unitario: ${formatPEN(i.price)} — Subtotal: ${formatPEN(i.price * i.qty)}`
      ),
      '',
      `Total: ${formatPEN(totalPrice)}`,
      '',
      'Por favor confirmen disponibilidad y tiempo de entrega. Gracias.',
    ];
    const msg = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-warm text-foreground">
      <header className="sticky top-0 z-40 backdrop-blur bg-background/80 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logoUrl}
              alt="Aviario Selecto"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-accent/40"
            />
            <div className="leading-tight">
              <div className="font-display font-semibold text-lg">Aviario Selecto</div>
              <div className="text-[11px] text-muted-foreground tracking-wide uppercase">
                Sullana · Piura
              </div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              activeProps={{ className: 'text-primary' }}
              className="hover:text-primary transition"
            >
              Inicio
            </Link>
            <Link
              to="/catalogo"
              activeProps={{ className: 'text-primary' }}
              className="hover:text-primary transition"
            >
              Catálogo
            </Link>
            <Link to="/" hash="nosotros" className="hover:text-primary transition">
              Nosotros
            </Link>
            <Link to="/" hash="contacto" className="hover:text-primary transition">
              Contacto
            </Link>
          </nav>
          <button
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition shadow-soft"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Carrito</span>
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-accent text-accent-foreground text-[11px] font-bold grid place-items-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      <Outlet />

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logoUrl}
                alt=""
                className="h-10 w-10 rounded-full object-cover ring-2 ring-accent/40"
              />
              <span className="font-display text-lg font-semibold">Aviario Selecto</span>
            </div>
            <p className="mt-3 text-primary-foreground/70">
              Aves criadas con dedicación en Sullana, Piura.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Navegación</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <Link to="/catalogo" className="hover:text-accent">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link to="/" hash="nosotros" className="hover:text-accent">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link to="/" hash="contacto" className="hover:text-accent">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-accent">
                  Iniciar sesión
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contacto</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>{ADDRESS}</li>
              <li>+51 {PHONE_DISPLAY}</li>
              <li>{EMAIL}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Aviario Selecto. Todos los derechos reservados.
        </div>
      </footer>

      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-fade-up"
            onClick={() => setCartOpen(false)}
          />
          <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-lift flex flex-col animate-fade-up">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" /> Tu carrito
              </h3>
              <button
                onClick={() => setCartOpen(false)}
                className="h-9 w-9 grid place-items-center rounded-full hover:bg-muted transition"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center text-muted-foreground py-16">
                  <Feather className="h-12 w-12 mx-auto mb-3 text-primary/40" />
                  <p>Tu carrito está vacío.</p>
                  <p className="text-sm mt-1">Agrega aves desde el catálogo.</p>
                </div>
              ) : (
                cart.map((i) => (
                  <div key={i.id} className="flex gap-4 bg-card rounded-2xl p-3 shadow-soft">
                    <img
                      src={i.image}
                      alt={i.name}
                      className="h-20 w-20 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <h4 className="font-semibold leading-tight">{i.name}</h4>
                        <button
                          onClick={() => removeItem(i.id)}
                          className="text-muted-foreground hover:text-destructive transition"
                          aria-label="Eliminar"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground">{formatPEN(i.price)} c/u</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-border">
                          <button
                            onClick={() => updateQty(i.id, -1)}
                            className="h-8 w-8 grid place-items-center hover:bg-muted rounded-l-full"
                            aria-label="Menos"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{i.qty}</span>
                          <button
                            onClick={() => updateQty(i.id, 1)}
                            className="h-8 w-8 grid place-items-center hover:bg-muted rounded-r-full"
                            aria-label="Más"
                            disabled={typeof i.quantity === 'number' ? i.qty >= i.quantity : false}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-semibold text-primary">
                          {formatPEN(i.price * i.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-border p-5 space-y-4 bg-card">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total</span>
                <span className="font-display text-2xl font-semibold text-primary">
                  {formatPEN(totalPrice)}
                </span>
              </div>
              <button
                onClick={sendWhatsApp}
                disabled={cart.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-whatsapp text-brand-whatsapp-foreground px-6 py-3.5 font-semibold hover:opacity-90 transition shadow-soft disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Phone className="h-5 w-5" /> Cerrar pedido por WhatsApp
              </button>
              <p className="text-[11px] text-center text-muted-foreground">
                Confirmamos disponibilidad y entrega por chat.
              </p>
            </div>
          </aside>
        </div>
      )}

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-30 h-14 w-14 rounded-full bg-brand-whatsapp text-brand-whatsapp-foreground grid place-items-center shadow-lift hover:scale-110 transition"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
