import { useEffect, useState, type FormEvent } from 'react';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';
import { createFileRoute, useRouter } from '@tanstack/react-router';

export const Route = createFileRoute('/dashboard')({
  head: () => ({
    meta: [{ title: 'Dashboard — Aviario Selecto' }],
  }),
  component: Dashboard,
});

type ProductInput = {
  name: string;
  species: string;
  price: string;
  file: File | null;
  tag: string;
  description: string;
  quantity: string;
};

type Product = {
  id: string;
  name: string;
  species: string;
  price: number;
  image?: string;
  tag?: string;
  description?: string;
};

function Dashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<{ email: string } | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<ProductInput>({
    name: '',
    species: '',
    price: '',
    file: null,
    tag: '',
    description: '',
    quantity: '1',
  });
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const token = typeof window !== 'undefined' ? window.localStorage.getItem('auth_token') : null;

  useEffect(() => {
    if (!token) {
      router.navigate({ to: '/login' });
      return;
    }

    const fetchProfile = async () => {
      const response = await fetch('/api/admin/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        window.localStorage.removeItem('auth_token');
        router.navigate({ to: '/login' });
        return;
      }
      const data = await response.json();
      setProfile({ email: data.email ?? 'Administrador' });
    };

    const fetchProducts = async () => {
      const response = await fetch('/api/products');
      if (!response.ok) return;
      const data = await response.json();
      setProducts(data.products ?? []);
    };

    fetchProfile();
    fetchProducts();
  }, [router, token]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!token) return;

    setLoading(true);
    setMessage(null);

    let imageUrl: string | undefined;

    if (form.file) {
      const uploadForm = new FormData();
      uploadForm.append('file', form.file);

      const uploadResponse = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: uploadForm,
      });

      const uploadData = await uploadResponse.json();
      if (!uploadResponse.ok) {
        setMessage(uploadData.error ?? 'No se pudo subir el archivo de imagen.');
        setLoading(false);
        return;
      }

      imageUrl = uploadData.url;
    }

    const response = await fetch('/api/admin/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: form.name,
        species: form.species,
        price: Number(form.price),
        image: imageUrl,
        tag: form.tag,
        description: form.description,
        quantity: Number((form as any).quantity ?? 0),
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error ?? 'No se pudo subir el producto.');
      setLoading(false);
      return;
    }

    setProducts((current) => [...current, data.product]);
    setForm({
      name: '',
      species: '',
      price: '',
      file: null,
      tag: '',
      description: '',
      quantity: '1',
    });
    setMessage('Producto agregado correctamente.');
    setLoading(false);
  };

  const handleLogout = () => {
    window.localStorage.removeItem('auth_token');
    router.navigate({ to: '/login' });
  };

  return (
    <div className="min-h-screen bg-gradient-warm text-foreground px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-primary/80">Dashboard</p>
            <h1 className="text-3xl font-display font-semibold mt-2">
              Administración de productos
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              Sube nuevas aves, edita tu catálogo y revisa los productos publicados.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-card px-4 py-3 text-sm text-muted-foreground">
              {profile ? `Usuario: ${profile.email}` : 'Cargando perfil...'}
            </span>
            <button
              onClick={handleLogout}
              className="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-background/90 p-8 shadow-soft">
            <h2 className="text-xl font-semibold mb-5">Agregar producto</h2>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
            >
              {/* Nombre */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-semibold text-gray-700">
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  required
                  className="px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F6] focus:bg-white hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EAA724]/40 focus:border-[#EAA724] transition-all"
                  placeholder="Ej. Maceta de cerámica"
                />
              </div>

              {/* Especie */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="species" className="text-sm font-semibold text-gray-700">
                  Especie
                </label>
                <input
                  id="species"
                  name="species"
                  value={form.species}
                  onChange={(e) => setForm((prev) => ({ ...prev, species: e.target.value }))}
                  required
                  className="px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F6] focus:bg-white hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EAA724]/40 focus:border-[#EAA724] transition-all"
                  placeholder="Ej. Suculenta"
                />
              </div>

              {/* Precio */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="price" className="text-sm font-semibold text-gray-700">
                  Precio (PEN)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                    S/
                  </span>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F6] focus:bg-white hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EAA724]/40 focus:border-[#EAA724] transition-all"
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* Cantidad */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="quantity" className="text-sm font-semibold text-gray-700">
                  Cantidad (stock)
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  min="0"
                  value={(form as any).quantity}
                  onChange={(e) => setForm((prev) => ({ ...prev, quantity: e.target.value }))}
                  required
                  className="px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F6] focus:bg-white hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EAA724]/40 focus:border-[#EAA724] transition-all"
                />
              </div>

              {/* Subida de Imagen Personalizada */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">Imagen</label>
                <div
                  className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition-all ${isDragging ? 'border-[#EAA724] bg-[#EAA724]/5' : 'border-gray-300 bg-[#FAF9F6] hover:bg-gray-50'}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const file = e.dataTransfer.files[0];
                    if (file) {
                      setForm((prev) => ({ ...prev, file }));
                      const url = URL.createObjectURL(file);
                      setImagePreview(url);
                    }
                  }}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setForm((prev) => ({ ...prev, file }));
                      if (file) setImagePreview(URL.createObjectURL(file));
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600 font-medium">
                    Haz clic o arrastra un archivo
                  </p>
                  <p className="text-xs text-gray-500 mt-1">SVG, PNG, JPG (máx. 2MB)</p>
                </div>
              </div>

              {/* Vista previa de imagen */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">
                  Vista previa de imagen
                </label>
                <div className="w-full h-full min-h-[120px] rounded-xl border border-gray-200 bg-[#FAF9F6] flex items-center justify-center overflow-hidden relative">
                  {imagePreview ? (
                    <>
                      <img
                        src={imagePreview}
                        alt="Vista previa"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          setForm((prev) => ({ ...prev, file: null }));
                        }}
                        className="absolute top-2 right-2 bg-white/90 hover:bg-red-50 text-red-600 p-1.5 rounded-full shadow-sm transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="text-gray-400 flex flex-col items-center gap-2">
                      <ImageIcon className="w-8 h-8 opacity-50" />
                      <span className="text-sm">Sin imagen</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Etiqueta */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label htmlFor="tag" className="text-sm font-semibold text-gray-700">
                  Etiqueta
                </label>
                <input
                  id="tag"
                  name="tag"
                  value={form.tag}
                  onChange={(e) => setForm((prev) => ({ ...prev, tag: e.target.value }))}
                  className="px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F6] focus:bg-white hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EAA724]/40 focus:border-[#EAA724] transition-all"
                  placeholder="Ej. Oferta, Nuevo, Destacado"
                />
              </div>

              {/* Descripción */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label htmlFor="description" className="text-sm font-semibold text-gray-700">
                  Descripción
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  className="px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F6] focus:bg-white hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EAA724]/40 focus:border-[#EAA724] transition-all resize-y"
                  placeholder="Escribe una descripción detallada del producto..."
                ></textarea>
              </div>

              {/* Botón de Submit */}
              <div className="md:col-span-2 flex justify-start pt-4 border-t border-gray-100 mt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#EBA825] hover:bg-[#D5961E] text-white font-semibold py-3 px-8 rounded-xl transition-colors shadow-sm hover:shadow active:scale-[0.98]"
                >
                  {loading ? 'Guardando...' : 'Subir producto'}
                </button>
              </div>
            </form>
          </div>

          <div className="rounded-3xl bg-card p-8 shadow-soft">
            <h2 className="text-xl font-semibold mb-5">Productos publicados</h2>
            {products.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay productos publicados aún.</p>
            ) : (
              <div className="space-y-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-3xl border border-border p-4 bg-background"
                  >
                    <div className="flex items-start gap-4">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-20 w-20 rounded-3xl object-cover"
                        />
                      ) : null}
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="font-semibold">{product.name}</p>
                            <p className="text-xs text-muted-foreground">{product.species}</p>
                          </div>
                          <span className="text-sm font-semibold text-primary">
                            S/ {product.price}
                          </span>
                        </div>
                        {product.tag ? (
                          <p className="mt-2 text-xs uppercase tracking-wide text-primary/80">
                            {product.tag}
                          </p>
                        ) : null}
                        {product.description ? (
                          <p className="mt-3 text-sm text-muted-foreground">
                            {product.description}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
