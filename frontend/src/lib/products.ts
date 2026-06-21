export type Product = {
  id: string;
  name: string;
  species: string;
  price: number;
  image?: string;
  tag?: string;
  description?: string;
  quantity?: number;
};

const API_BASE = process.env.VITE_API_URL || 'http://localhost:3001/api';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE}/products`);
  if (!response.ok) {
    throw new Error('Error al cargar los productos');
  }
  const data = await response.json();
  const items = (data.products ?? []) as any[];
  return items.map((p) => ({
    ...p,
    quantity: p.quantity == null ? undefined : Number(p.quantity),
    price: p.price == null ? 0 : Number(p.price),
  }));
}

export async function fetchProductById(productId: string): Promise<Product | null> {
  const response = await fetch(`${API_BASE}/products/${encodeURIComponent(productId)}`);
  if (!response.ok) {
    return null;
  }
  const data = await response.json();
  const p = data.product;
  if (!p) return null;
  return {
    ...p,
    quantity: p.quantity == null ? undefined : Number(p.quantity),
    price: p.price == null ? 0 : Number(p.price),
  };
}
