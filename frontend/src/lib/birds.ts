const canarioImg = 'https://via.placeholder.com/640x480?text=Canario';
const agapornisImg = 'https://via.placeholder.com/640x480?text=Agaporni';
const periquitoImg = 'https://via.placeholder.com/640x480?text=Periquito';
const ninfaImg = 'https://via.placeholder.com/640x480?text=Ninfa';
const diamanteImg = 'https://via.placeholder.com/640x480?text=Diamante';
const gouldImg = 'https://via.placeholder.com/640x480?text=Gould';

export const WHATSAPP_NUMBER = '51941614879';
export const EMAIL = 'aviarioselecto@gmail.com';
export const PHONE_DISPLAY = '941 614 879';
export const ADDRESS = 'Sullana, Piura, Perú';

export type Bird = {
  id: string;
  name: string;
  species: string;
  price: number;
  image: string;
  tag?: string;
  description: string;
  details: string[];
  origin: string;
  lifespan: string;
  diet: string;
};

export const BIRDS: Bird[] = [
  {
    id: 'canario',
    name: 'Canario Cantor',
    species: 'Serinus canaria',
    price: 180,
    image: canarioImg,
    tag: 'Cantor',
    description: 'Macho joven con canto definido. Ideal para principiantes.',
    details: [
      'Macho seleccionado por calidad de canto',
      'Acostumbrado a alimento balanceado y semillas',
      'Entregado con jaula de adaptación opcional',
    ],
    origin: 'Criado en Sullana',
    lifespan: '8 – 12 años',
    diet: 'Mixtura para canarios, fruta y verdura fresca',
  },
  {
    id: 'agapornis',
    name: 'Agaporni Roseicollis',
    species: 'Agapornis roseicollis',
    price: 220,
    image: agapornisImg,
    tag: 'Pareja',
    description: 'Pareja lista para cría, plumaje vibrante y muy sociables.',
    details: [
      'Pareja macho y hembra compatibles',
      'Anillados y revisados sanitariamente',
      'Excelente colorido y temperamento',
    ],
    origin: 'Criado en Sullana',
    lifespan: '10 – 15 años',
    diet: 'Semillas para agapornis, frutas y vegetales',
  },
  {
    id: 'periquito',
    name: 'Periquito Australiano',
    species: 'Melopsittacus undulatus',
    price: 60,
    image: periquitoImg,
    description: 'Colorido, activo y fácil de cuidar. Edad: 3 meses.',
    details: [
      'Ejemplar joven, fácil de amansar',
      'Ideal como primera ave',
      'Variedad de colores disponibles',
    ],
    origin: 'Criado en Sullana',
    lifespan: '7 – 10 años',
    diet: 'Mixtura para periquitos y verduras',
  },
  {
    id: 'ninfa',
    name: 'Ninfa Cacatúa',
    species: 'Nymphicus hollandicus',
    price: 320,
    image: ninfaImg,
    tag: 'Mansa',
    description: 'Cría a mano, muy dócil y apegada a la familia.',
    details: [
      'Criada a mano desde polluelo',
      'Muy mansa y sociable',
      'Apta para convivencia familiar',
    ],
    origin: 'Criado en Sullana',
    lifespan: '15 – 20 años',
    diet: 'Mixtura para ninfas, pellets y frutas',
  },
  {
    id: 'diamante',
    name: 'Diamante Mandarín',
    species: 'Taeniopygia guttata',
    price: 45,
    image: diamanteImg,
    description: 'Pequeño, alegre y de mantenimiento sencillo.',
    details: ['Ideal para aviarios mixtos', 'Canto suave y agradable', 'Muy fácil de criar'],
    origin: 'Criado en Sullana',
    lifespan: '5 – 8 años',
    diet: 'Mixtura para exóticos y alpiste',
  },
  {
    id: 'gould',
    name: 'Diamante de Gould',
    species: 'Chloebia gouldiae',
    price: 280,
    image: gouldImg,
    tag: 'Exótica',
    description: 'Colores espectaculares. Joya de cualquier aviario.',
    details: [
      'Plumaje multicolor llamativo',
      'Recomendado para criadores con experiencia básica',
      'Disponible en variedades de cabeza roja o negra',
    ],
    origin: 'Criado en Sullana',
    lifespan: '6 – 8 años',
    diet: 'Mixtura para exóticos y suplementos vitamínicos',
  },
];

export function getBird(id: string): Bird | undefined {
  return BIRDS.find((b) => b.id === id);
}

export function suggestedBirds(id: string, count = 3): Bird[] {
  return BIRDS.filter((b) => b.id !== id).slice(0, count);
}

export function formatPEN(n: number) {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 0,
  }).format(n);
}
