import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  initializeFirestore,
  collection,
  getDocs,
  getDoc,
  getDocFromServer,
  doc,
  setDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  setLogLevel,
} from 'firebase/firestore';
import firebaseConfigData from '../../firebase-applet-config.json';
import { BrokerConfig, Property, Development, LandingPage, Lead } from '../types';

let db: ReturnType<typeof getFirestore> | null = null;
let remoteUnavailable = false;

try {
  // Suppress noisy 10s WebChannel reconnect warnings when operating in offline/local fallback mode
  setLogLevel('error');
  const existingApp = getApps()[0];
  const app = existingApp || initializeApp(firebaseConfigData);
  const databaseId = firebaseConfigData.firestoreDatabaseId;

  try {
    db = initializeFirestore(
      app,
      {
        experimentalAutoDetectLongPolling: true,
        ignoreUndefinedProperties: true,
      },
      databaseId || undefined
    );
  } catch {
    db = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
  }
} catch (e) {
  console.warn('Firebase init warning:', e);
}

function markRemoteIfFatal(err: unknown): void {
  const code = (err as { code?: string })?.code || '';
  const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  if (
    code === 'permission-denied' ||
    code === 'unavailable' ||
    code === 'not-found' ||
    msg.includes('permission') ||
    msg.includes('offline') ||
    msg.includes('timeout') ||
    msg.includes('not_found')
  ) {
    remoteUnavailable = true;
  }
}

export async function testFirestoreConnection(): Promise<boolean> {
  if (!db) return false;
  try {
    await withTimeout(getDocFromServer(doc(db, 'settings', CONFIG_DOC_ID)), 2500);
    remoteUnavailable = false;
    return true;
  } catch (error) {
    markRemoteIfFatal(error);
    return false;
  }
}

export { db };

export const DEFAULT_BROKER_PHOTO =
  'https://i.postimg.cc/kX9ZgM0s/file-00000000b850920ea7d7aafb1faeb7ac.png';

export const GENERATED_PROPERTY_PHOTOS = {
  skyline: '/src/assets/images/sobral_hero_skyline_1798557662537.jpg',
  exterior: '/src/assets/images/sobral_modern_house_1798557662866.jpg',
  neighborhood: '/src/assets/images/sobral_smart_neighborhood_1798557662945.jpg',
  living: '/src/assets/images/sobral_living_interior_1798557665230.jpg',
  pool: '/src/assets/images/sobral_gourmet_pool_1798557664115.jpg',
  terrace: '/src/assets/images/sobral_gourmet_pool_1798557664115.jpg',
  portrait: DEFAULT_BROKER_PHOTO,
};

export const INSTAGRAM_PROFILE = {
  handle: '@marcelobrandao.corretor',
  url: 'https://www.instagram.com/marcelobrandao.corretor/',
  threadsUrl: 'https://www.threads.net/@marcelobrandao.corretor',
  displayName: 'Marcelo Brandão | Corretor de imóveis em Sobral',
  category: 'Corretor de Imóveis',
  postsCount: 81,
  followersCount: 1006,
  followersDisplay: '1.006',
  followingCount: 731,
  whatsappRaw: '88988944470',
  highlights: [
    {
      id: 'boavizinhanca',
      label: 'Boa Vizinhança',
      title: 'Boa Vizinhança Colina · 1º Bairro Inteligente',
      description:
        'Lotes a partir de 150 m² em Sobral a partir de R$ 59.250,00. Entrada mínima de 6%, financiamento em até 120x e parcelas a partir de R$ 699,00 com condições especiais para servidores públicos.',
      image: GENERATED_PROPERTY_PHOTOS.neighborhood,
    },
    {
      id: 'casas',
      label: 'Casas Sobral',
      title: 'Casas Contemporâneas Prontas',
      description:
        'Residências com fachada em pedra natural, iluminação LED arquitetônica, acabamento de alto nível e ótima localização em Sobral-CE.',
      image: GENERATED_PROPERTY_PHOTOS.exterior,
    },
    {
      id: 'compraevenda',
      label: 'Compra & Venda',
      title: 'Compra • Aluguel • Venda',
      description:
        'Atendimento direto e ágil para quem deseja comprar, alugar ou anunciar seu imóvel com avaliação justa e segurança contratual.',
      image: GENERATED_PROPERTY_PHOTOS.living,
    },
    {
      id: 'conquistas',
      label: 'Conquistas',
      title: 'Oportunidades em Conquistas',
      description:
        'Cada negócio é acompanhado de perto por Marcelo Brandão (CRECI 29914F), do primeiro atendimento à entrega das chaves.',
      image: DEFAULT_BROKER_PHOTO,
    },
  ],
};

// Default Broker Configuration strictly aligned with @marcelobrandao.corretor
export const DEFAULT_CONFIG: BrokerConfig = {
  name: 'Marcelo Brandão',
  commercialName: 'Marcelo Brandão | Corretor de imóveis em Sobral',
  creci: 'CRECI 29914F',
  experience: 'Compra, aluguel, venda e bairros inteligentes em Sobral-CE',
  bio: 'Transformo oportunidades em conquistas em Sobral-CE. Especialista em compra, aluguel, venda de residências contemporâneas e lançamentos planejados como o Boa Vizinhança Colina — o primeiro bairro inteligente da cidade. Atendimento transparente, próximo e seguro para famílias, servidores públicos e investidores.',
  phone: '(88) 98894-4470',
  whatsappConfirmed: true,
  email: 'contato@marcelobrandao.com.br',
  address: 'Sobral - Ceará',
  instagram: '@marcelobrandao.corretor',
  instagramUrl: 'https://www.instagram.com/marcelobrandao.corretor/',
  cities: ['Sobral'],
  brokerPhoto: DEFAULT_BROKER_PHOTO,
  logoUrl: '',
  signatureUrl: '',
  entryVideoUrl: '',
  entryPosterUrl: GENERATED_PROPERTY_PHOTOS.skyline,
  theme: {
    primaryColor: '#0A1628',
    accentColor: '#C49A52',
    fontHeading: 'Plus Jakarta Sans',
  },
  watermark: {
    enabled: true,
    position: 'bottom-right',
    opacity: 0.25,
    size: 0.15,
    margin: 0.04,
  },
};

const CONFIG_DOC_ID = 'marcelo_config';
const STORAGE_KEYS = {
  config: 'marcelo_config_v3',
  properties: 'marcelo_properties_v3',
  developments: 'marcelo_developments_v3',
  landingPages: 'marcelo_landing_pages_v3',
  leads: 'marcelo_leads_v3',
};

// Curated Sobral-CE showcase portfolio aligned with @marcelobrandao.corretor
export const SHOWCASE_PROPERTIES: Property[] = [
  {
    id: 'mb_prop_101',
    code: 'MB-101',
    title: 'Casa Contemporânea com Fachada em Pedra e LED',
    purpose: 'venda',
    type: 'casa',
    price: 585000,
    city: 'Sobral',
    neighborhood: 'Junco / Setor Planejado',
    showAddress: true,
    areaBuilt: 168,
    areaTotal: 250,
    bedrooms: 3,
    suites: 2,
    bathrooms: 3,
    parkingSpaces: 3,
    iptu: 1100,
    description:
      'Residência moderna em Sobral com platibanda em balanço, forro em madeira natural, fachada revestida em pedra e iluminação linear em LED. Ambientes amplos e bem ventilados, garagem para até 3 veículos, living integrado e espaço pronto para área gourmet com piscina.',
    features: [
      'Fachada em Pedra Natural e LED',
      'Sala com Pé-direito Alto',
      'Cozinha Americana Integrada',
      'Garagem Ampla para 3 Carros',
      'Esquadrias em Alumínio Preto',
      'Infraestrutura para Energia Solar',
    ],
    differentials: [
      'Localização de Alta Valorização em Sobral',
      'Aceita Financiamento Bancário',
      'Documentação Pronta para Escritura',
      'Excelente Acabamento Arquitetônico',
    ],
    status: 'publicado',
    featured: true,
    order: 1,
    photos: [
      {
        id: 'mb101_p1',
        originalUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        publicUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        watermarked: false,
        isCover: true,
        order: 0,
      },
      {
        id: 'mb101_p2',
        originalUrl: GENERATED_PROPERTY_PHOTOS.living,
        publicUrl: GENERATED_PROPERTY_PHOTOS.living,
        watermarked: false,
        isCover: false,
        order: 1,
      },
      {
        id: 'mb101_p3',
        originalUrl: GENERATED_PROPERTY_PHOTOS.pool,
        publicUrl: GENERATED_PROPERTY_PHOTOS.pool,
        watermarked: false,
        isCover: false,
        order: 2,
      },
      {
        id: 'mb101_p4',
        originalUrl: GENERATED_PROPERTY_PHOTOS.skyline,
        publicUrl: GENERATED_PROPERTY_PHOTOS.skyline,
        watermarked: false,
        isCover: false,
        order: 3,
      },
    ],
    videoUrl: '',
    createdAt: '2026-12-20T10:00:00.000Z',
    updatedAt: '2026-12-20T10:00:00.000Z',
  },
  {
    id: 'mb_prop_204',
    code: 'MB-204',
    title: 'Lote — Boa Vizinhança Colina (1º Bairro Inteligente)',
    purpose: 'venda',
    type: 'terreno',
    price: 59250,
    city: 'Sobral',
    neighborhood: 'Boa Vizinhança Colina · Próx. Moradas dos Ventos 3',
    showAddress: true,
    areaBuilt: 150,
    areaTotal: 150,
    bedrooms: 0,
    suites: 0,
    bathrooms: 0,
    parkingSpaces: 0,
    description:
      'Invista no primeiro bairro inteligente de Sobral! Lotes planejados a partir de 150 m² com pavimentação em piso intertravado, praças e áreas de lazer, iluminação em LED e localização estratégica próxima ao Moradas dos Ventos 3. Entrada mínima de 6%, 1ª parcela somente após 60 dias, financiamento em até 120 vezes e parcelas a partir de R$ 699,00 (com balão). Descontos especiais para servidores públicos!',
    features: [
      'Lotes a partir de 150 m²',
      'Pavimentação em Intertravado',
      'Praça e Áreas de Lazer',
      'Segurança e Mobilidade Planejada',
      'Localização Privilegiada',
    ],
    differentials: [
      'Entrada Mínima de Apenas 6%',
      'Financiamento em até 120 Vezes',
      'Parcelas a partir de R$ 699,00',
      'Desconto Especial para Servidores Públicos',
    ],
    status: 'publicado',
    featured: false,
    order: 2,
    photos: [
      {
        id: 'mb204_p1',
        originalUrl: GENERATED_PROPERTY_PHOTOS.neighborhood,
        publicUrl: GENERATED_PROPERTY_PHOTOS.neighborhood,
        watermarked: false,
        isCover: true,
        order: 0,
      },
      {
        id: 'mb204_p2',
        originalUrl: GENERATED_PROPERTY_PHOTOS.skyline,
        publicUrl: GENERATED_PROPERTY_PHOTOS.skyline,
        watermarked: false,
        isCover: false,
        order: 1,
      },
      {
        id: 'mb204_p3',
        originalUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        publicUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        watermarked: false,
        isCover: false,
        order: 2,
      },
    ],
    videoUrl: '',
    createdAt: '2026-12-18T10:00:00.000Z',
    updatedAt: '2026-12-18T10:00:00.000Z',
  },
  {
    id: 'mb_prop_308',
    code: 'MB-308',
    title: 'Residência com Área Gourmet e Piscina Privativa',
    purpose: 'venda',
    type: 'casa',
    price: 720000,
    city: 'Sobral',
    neighborhood: 'Moradas dos Ventos / Região do Junco',
    showAddress: true,
    areaBuilt: 215,
    areaTotal: 320,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpaces: 3,
    iptu: 1450,
    description:
      'Projeto sofisticado em região consolidada e ventilada de Sobral, oferecendo deck coberto com parede em pedra natural, piscina iluminada, sala integrada com pé-direito duplo e 3 suítes amplas. Ideal para famílias que buscam conforto, segurança e valorização.',
    features: [
      'Piscina com Iluminação e Deck',
      'Espaço Gourmet Coberto',
      '3 Suítes Amplas',
      'Painel Ripado em Madeira',
      'Lavabo Social',
    ],
    differentials: [
      'Próx. ao Centro de Convenções de Sobral',
      'Aceita Financiamento Habitacional',
      'Documentação 100% Regularizada',
      'Vista para a Serra da Meruoca',
    ],
    status: 'publicado',
    featured: false,
    order: 3,
    photos: [
      {
        id: 'mb308_p1',
        originalUrl: GENERATED_PROPERTY_PHOTOS.pool,
        publicUrl: GENERATED_PROPERTY_PHOTOS.pool,
        watermarked: false,
        isCover: true,
        order: 0,
      },
      {
        id: 'mb308_p2',
        originalUrl: GENERATED_PROPERTY_PHOTOS.living,
        publicUrl: GENERATED_PROPERTY_PHOTOS.living,
        watermarked: false,
        isCover: false,
        order: 1,
      },
      {
        id: 'mb308_p3',
        originalUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        publicUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        watermarked: false,
        isCover: false,
        order: 2,
      },
    ],
    videoUrl: '',
    createdAt: '2026-12-15T10:00:00.000Z',
    updatedAt: '2026-12-15T10:00:00.000Z',
  },
];

function withTimeout<T>(promise: Promise<T>, ms = 1500): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), ms)
    ),
  ]);
}

function isLegacyGramadoAsset(url?: string): boolean {
  if (!url) return false;
  return (
    url.includes('gramado_') ||
    url.includes('canela_') ||
    url.includes('maringa_') ||
    url.includes('unsplash.com') ||
    url.includes('brwM6qrm') ||
    url.includes('PrHHbJTT')
  );
}

function isLegacyBrokerPhoto(url?: string): boolean {
  if (!url) return true;
  return (
    isLegacyGramadoAsset(url) ||
    url.includes('leonardo_roncolato_portrait_') ||
    url.includes('marcelo_brandao_portrait_')
  );
}

function normalizePropertyPhotos(props: Property[]): Property[] {
  return props
    .filter(
      (p) =>
        p.code !== 'DA-777' &&
        p.id !== 'test_prop_777' &&
        !p.id?.startsWith('lr_prop_') &&
        !p.code?.startsWith('LR-') &&
        !p.code?.startsWith('DA-')
    )
    .map((p, idx) => {
      if (p.photos?.some((ph) => isLegacyGramadoAsset(ph.publicUrl))) {
        const fallback = SHOWCASE_PROPERTIES[idx % SHOWCASE_PROPERTIES.length];
        return { ...p, photos: fallback.photos };
      }
      return p;
    });
}

export function getInitialConfig(): BrokerConfig {
  try {
    const local = localStorage.getItem(STORAGE_KEYS.config);
    if (local) {
      const parsed = JSON.parse(local);
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        brokerPhoto:
          parsed?.brokerPhoto && !isLegacyBrokerPhoto(parsed.brokerPhoto)
            ? parsed.brokerPhoto
            : DEFAULT_BROKER_PHOTO,
      };
    }
  } catch (e) {}
  return DEFAULT_CONFIG;
}

export function getInitialProperties(): Property[] {
  try {
    const local = localStorage.getItem(STORAGE_KEYS.properties);
    if (local) {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const normalized = normalizePropertyPhotos(parsed);
        if (normalized.length > 0) return normalized;
      }
    }
  } catch (e) {}
  return SHOWCASE_PROPERTIES;
}

export async function fetchConfig(): Promise<BrokerConfig> {
  if (!db || remoteUnavailable) return getInitialConfig();
  try {
    const docRef = doc(db, 'settings', CONFIG_DOC_ID);
    const snap = await withTimeout(getDoc(docRef), 2000);
    if (snap.exists()) {
      const data = snap.data() as BrokerConfig;
      const merged: BrokerConfig = {
        ...DEFAULT_CONFIG,
        ...data,
        brokerPhoto:
          data?.brokerPhoto && !isLegacyBrokerPhoto(data.brokerPhoto)
            ? data.brokerPhoto
            : DEFAULT_BROKER_PHOTO,
      };
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(merged));
      return merged;
    } else {
      void withTimeout(setDoc(docRef, DEFAULT_CONFIG, { merge: true }), 2000).catch(
        (e) => markRemoteIfFatal(e)
      );
      return DEFAULT_CONFIG;
    }
  } catch (err) {
    markRemoteIfFatal(err);
    return getInitialConfig();
  }
}

export async function saveConfig(config: BrokerConfig): Promise<void> {
  localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
  if (!db || remoteUnavailable) return;
  try {
    const docRef = doc(db, 'settings', CONFIG_DOC_ID);
    await withTimeout(setDoc(docRef, config, { merge: true }), 2000);
  } catch (err) {
    markRemoteIfFatal(err);
  }
}

// PROPERTIES
export async function fetchProperties(): Promise<Property[]> {
  if (!db || remoteUnavailable) return getInitialProperties();
  try {
    const q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'), limit(100));
    const snapshot = await withTimeout(getDocs(q), 2000);
    const props = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Property));
    const normalized = normalizePropertyPhotos(props);

    if (normalized.length === 0) {
      return SHOWCASE_PROPERTIES;
    }
    localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(normalized));
    return normalized;
  } catch (err) {
    markRemoteIfFatal(err);
    return getInitialProperties();
  }
}

export async function saveProperty(
  property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const now = new Date().toISOString();
  const id = property.id || 'mb_prop_' + Math.random().toString(36).substring(2, 9);
  const fullProperty: Property = {
    ...property,
    id,
    createdAt: property.id ? (property as any).createdAt || now : now,
    updatedAt: now,
  };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.properties) || '[]');
    const base = Array.isArray(existing) && existing.length > 0 ? existing : SHOWCASE_PROPERTIES;
    const idx = base.findIndex((p: Property) => p.id === id);
    const updated =
      idx >= 0 ? base.map((p: Property, i: number) => (i === idx ? fullProperty : p)) : [fullProperty, ...base];
    localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(updated));
  } catch (e) {}

  if (!db || remoteUnavailable) return id;
  try {
    const docRef = doc(db, 'properties', id);
    await withTimeout(setDoc(docRef, fullProperty, { merge: true }), 2000);
  } catch (err) {
    markRemoteIfFatal(err);
  }

  return id;
}

export async function deleteProperty(id: string): Promise<void> {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.properties) || '[]');
    const filtered = existing.filter((p: Property) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(filtered));
  } catch (e) {}

  if (!db || remoteUnavailable) return;
  try {
    await withTimeout(deleteDoc(doc(db, 'properties', id)), 2000);
  } catch (err) {
    markRemoteIfFatal(err);
  }
}

// DEVELOPMENTS
export async function fetchDevelopments(): Promise<Development[]> {
  const getLocalDevelopments = (): Development[] => {
    const local = localStorage.getItem(STORAGE_KEYS.developments);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return [];
  };

  if (!db || remoteUnavailable) return getLocalDevelopments();
  try {
    const q = query(collection(db, 'developments'), orderBy('createdAt', 'desc'));
    const snapshot = await withTimeout(getDocs(q), 2000);
    const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Development));
    localStorage.setItem(STORAGE_KEYS.developments, JSON.stringify(items));
    return items;
  } catch (err) {
    markRemoteIfFatal(err);
    return getLocalDevelopments();
  }
}

export async function saveDevelopment(
  dev: Omit<Development, 'id' | 'createdAt'> & { id?: string }
): Promise<string> {
  const now = new Date().toISOString();
  const id = dev.id || 'mb_dev_' + Math.random().toString(36).substring(2, 9);
  const fullDev = { ...dev, id, createdAt: now };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.developments) || '[]');
    const idx = existing.findIndex((d: Development) => d.id === id);
    if (idx >= 0) existing[idx] = fullDev;
    else existing.unshift(fullDev);
    localStorage.setItem(STORAGE_KEYS.developments, JSON.stringify(existing));
  } catch (e) {}

  if (!db || remoteUnavailable) return id;
  try {
    await withTimeout(setDoc(doc(db, 'developments', id), fullDev, { merge: true }), 2000);
  } catch (err) {
    markRemoteIfFatal(err);
  }

  return id;
}

export async function deleteDevelopment(id: string): Promise<void> {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.developments) || '[]');
    localStorage.setItem(
      STORAGE_KEYS.developments,
      JSON.stringify(existing.filter((d: Development) => d.id !== id))
    );
  } catch (e) {}

  if (!db || remoteUnavailable) return;
  try {
    await withTimeout(deleteDoc(doc(db, 'developments', id)), 2000);
  } catch (err) {
    markRemoteIfFatal(err);
  }
}

// LANDING PAGES
export async function fetchLandingPages(): Promise<LandingPage[]> {
  const getLocalLandingPages = (): LandingPage[] => {
    const local = localStorage.getItem(STORAGE_KEYS.landingPages);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return [];
  };

  if (!db || remoteUnavailable) return getLocalLandingPages();
  try {
    const snapshot = await withTimeout(getDocs(collection(db, 'landingPages')), 2000);
    const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as LandingPage));
    localStorage.setItem(STORAGE_KEYS.landingPages, JSON.stringify(items));
    return items;
  } catch (err) {
    markRemoteIfFatal(err);
    return getLocalLandingPages();
  }
}

export async function saveLandingPage(
  lp: Omit<LandingPage, 'id' | 'createdAt'> & { id?: string }
): Promise<string> {
  const now = new Date().toISOString();
  const id = lp.id || 'mb_lp_' + Math.random().toString(36).substring(2, 9);
  const fullLp = { ...lp, id, views: 0, leadsCount: 0, createdAt: now };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.landingPages) || '[]');
    const idx = existing.findIndex((l: LandingPage) => l.id === id);
    if (idx >= 0) existing[idx] = fullLp;
    else existing.unshift(fullLp);
    localStorage.setItem(STORAGE_KEYS.landingPages, JSON.stringify(existing));
  } catch (e) {}

  if (!db || remoteUnavailable) return id;
  try {
    await withTimeout(setDoc(doc(db, 'landingPages', id), fullLp, { merge: true }), 2000);
  } catch (err) {
    markRemoteIfFatal(err);
  }

  return id;
}

export async function deleteLandingPage(id: string): Promise<void> {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.landingPages) || '[]');
    localStorage.setItem(
      STORAGE_KEYS.landingPages,
      JSON.stringify(existing.filter((l: LandingPage) => l.id !== id))
    );
  } catch (e) {}

  if (!db || remoteUnavailable) return;
  try {
    await withTimeout(deleteDoc(doc(db, 'landingPages', id)), 2000);
  } catch (err) {
    markRemoteIfFatal(err);
  }
}

// LEADS
export async function fetchLeads(): Promise<Lead[]> {
  const getLocalLeads = (): Lead[] => {
    const local = localStorage.getItem(STORAGE_KEYS.leads);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return [];
  };

  if (!db || remoteUnavailable) return getLocalLeads();
  try {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const snapshot = await withTimeout(getDocs(q), 2000);
    const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Lead));
    localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(items));
    return items;
  } catch (err) {
    markRemoteIfFatal(err);
    return getLocalLeads();
  }
}

export async function saveLead(
  lead: Omit<Lead, 'id' | 'createdAt' | 'status'>
): Promise<string> {
  const now = new Date().toISOString();
  const id = 'lead_' + Math.random().toString(36).substring(2, 9);
  const fullLead: Lead = { ...lead, id, status: 'novo', createdAt: now };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.leads) || '[]');
    existing.unshift(fullLead);
    localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(existing));
  } catch (e) {}

  if (!db || remoteUnavailable) return id;
  try {
    await withTimeout(
      setDoc(
        doc(db, 'leads', id),
        { ...lead, id, status: 'novo', createdAt: now },
        { merge: true }
      ),
      2000
    );
  } catch (err) {
    markRemoteIfFatal(err);
  }

  return id;
}

export async function updateLeadStatus(
  id: string,
  status: Lead['status'],
  notes?: string
): Promise<void> {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.leads) || '[]');
    const idx = existing.findIndex((l: Lead) => l.id === id);
    if (idx >= 0) {
      existing[idx].status = status;
      if (notes !== undefined) existing[idx].notes = notes;
      localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(existing));
    }
  } catch (e) {}

  if (!db || remoteUnavailable) return;
  try {
    await withTimeout(
      setDoc(
        doc(db, 'leads', id),
        { status, ...(notes !== undefined ? { notes } : {}) },
        { merge: true }
      ),
      2000
    );
  } catch (err) {
    markRemoteIfFatal(err);
  }
}
