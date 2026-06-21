import { createFileRoute, Link } from '@tanstack/react-router';
import { Route as TagRoute } from './$tag';
import { TAG_OPTIONS } from '../../lib/tags';

export const Route = createFileRoute('/tag/')({
  head: () => ({
    meta: [{ title: 'Etiquetas — Aviario Selecto' }],
  }),
  component: TagIndex,
});

function TagIndex() {
  return (
    <div className="min-h-screen bg-gradient-warm text-foreground px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-widest text-primary/80">Etiquetas</p>
          <h1 className="text-4xl font-display font-semibold">
            Explora nuestras aves por etiqueta
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Navega las categorías disponibles y toca una etiqueta para ver solo las aves
            correspondientes.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TAG_OPTIONS.map((tag) => (
            <Link
              key={tag}
              to={TagRoute.getPath({ tag: tag.toLowerCase() })}
              className="rounded-3xl border border-border bg-card p-6 text-left transition hover:border-primary hover:bg-primary/5"
            >
              <p className="text-sm uppercase tracking-wide text-muted-foreground">Etiqueta</p>
              <h2 className="mt-3 text-xl font-semibold text-foreground">{tag}</h2>
              <p className="mt-3 text-sm text-muted-foreground">Ver aves en esta categoría.</p>
            </Link>
          ))}
        </div>

        <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
          <h2 className="text-2xl font-semibold">¿No estás seguro qué etiqueta elegir?</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Cada etiqueta agrupa aves con características especiales: canto, color, comportamiento y
            más. Si buscas un ave para compañía, elige <strong>Pet-friendly</strong>. Si quieres
            algo vistoso, prueba <strong>Exótica</strong> o <strong>Colorido</strong>.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/catalog"
              className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Ver catálogo completo
            </Link>
            <Link
              to="/"
              className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
