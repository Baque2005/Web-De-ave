import { useState, type FormEvent } from 'react';
import { createFileRoute, useRouter } from '@tanstack/react-router';

export const Route = createFileRoute('/login')({
  head: () => ({
    meta: [{ title: 'Iniciar sesión — Aviario Selecto' }],
  }),
  component: Login,
});

function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? 'No se pudo iniciar sesión. Verifica tus credenciales.');
        return;
      }

      if (data.token) {
        window.localStorage.setItem('auth_token', data.token);
        router.navigate({ to: '/dashboard' });
        return;
      }

      setError('No se recibió token de autenticación.');
    } catch (err) {
      setError('Error al conectar con el servidor. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-warm text-foreground px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md rounded-3xl bg-background/90 p-8 shadow-soft backdrop-blur">
        <h1 className="text-3xl font-display font-semibold mb-3">Iniciar sesión</h1>
        <p className="text-sm text-muted-foreground mb-8">
          Ingresa con tu correo y contraseña para administrar tus productos de aves.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="text-sm font-medium">Correo electrónico</span>
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              autoComplete="email"
              required
              className="mt-2 w-full rounded-2xl border border-border bg-input px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Contraseña</span>
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              autoComplete="current-password"
              required
              className="mt-2 w-full rounded-2xl border border-border bg-input px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
            />
          </label>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Validando...' : 'Iniciar sesión'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Una vez dentro, podrás subir productos y gestionar tu catálogo desde el dashboard.
        </p>
      </div>
    </div>
  );
}
