export interface StatItem {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  color: string;
}

export interface StockMovement {
  id: string;
  article: string;
  type: 'entree' | 'sortie';
  quantite: number;
  date: string;
  utilisateur: string;
  reference: string;
}

export interface AlertItem {
  id: string;
  article: string;
  stockActuel: number;
  seuilMin: number;
  categorie: string;
  priorite: 'haute' | 'moyenne' | 'basse';
}

export interface CatalogItem {
  id: string;
  nom: string;
  reference: string;
  categorie: string;
  stock: number;
  unite: string;
  image: string;
  statut: 'ok' | 'alerte' | 'rupture';
}

export interface ChartPoint {
  mois: string;
  entrees: number;
  sorties: number;
}

export interface StockLevel {
  nom: string;
  stock: number;
  capacite: number;
}

export const stats: StatItem[] = [
  {
    id: '1',
    label: 'Articles en stock',
    value: '1 247',
    change: '+12%',
    trend: 'up',
    color: '#4A90E2',
  },
  {
    id: '2',
    label: 'Mouvements du jour',
    value: '86',
    change: '+8%',
    trend: 'up',
    color: '#355E3B',
  },
  {
    id: '3',
    label: 'Alertes actives',
    value: '14',
    change: '-3',
    trend: 'down',
    color: '#E2725B',
  },
  {
    id: '4',
    label: 'Taux de rotation',
    value: '4.2x',
    change: '+0.4',
    trend: 'up',
    color: '#D2B48C',
  },
];

export const movements: StockMovement[] = [
  {
    id: '1',
    article: 'Roulement SKF 6205',
    type: 'sortie',
    quantite: 24,
    date: '05/06/2026 09:14',
    utilisateur: 'M. Dubois',
    reference: 'MV-2026-1847',
  },
  {
    id: '2',
    article: 'Courroie trapézoïdale B68',
    type: 'entree',
    quantite: 150,
    date: '05/06/2026 08:42',
    utilisateur: 'Système',
    reference: 'MV-2026-1846',
  },
  {
    id: '3',
    article: 'Vis M12 inox A2',
    type: 'sortie',
    quantite: 500,
    date: '04/06/2026 17:30',
    utilisateur: 'Mme Leroy',
    reference: 'MV-2026-1845',
  },
  {
    id: '4',
    article: 'Graisse industrielle EP2',
    type: 'entree',
    quantite: 40,
    date: '04/06/2026 15:22',
    utilisateur: 'M. Martin',
    reference: 'MV-2026-1844',
  },
  {
    id: '5',
    article: 'Joint torique NBR 50x3',
    type: 'sortie',
    quantite: 200,
    date: '04/06/2026 11:08',
    utilisateur: 'M. Petit',
    reference: 'MV-2026-1843',
  },
];

export const alerts: AlertItem[] = [
  {
    id: '1',
    article: 'Roulement SKF 6205',
    stockActuel: 8,
    seuilMin: 25,
    categorie: 'Roulements',
    priorite: 'haute',
  },
  {
    id: '2',
    article: 'Courroie trapézoïdale B68',
    stockActuel: 12,
    seuilMin: 30,
    categorie: 'Transmission',
    priorite: 'haute',
  },
  {
    id: '3',
    article: 'Graisse industrielle EP2',
    stockActuel: 18,
    seuilMin: 20,
    categorie: 'Lubrifiants',
    priorite: 'moyenne',
  },
  {
    id: '4',
    article: 'Joint torique NBR 50x3',
    stockActuel: 45,
    seuilMin: 50,
    categorie: 'Étanchéité',
    priorite: 'basse',
  },
];

export const catalog: CatalogItem[] = [
  {
    id: '1',
    nom: 'Roulement SKF 6205',
    reference: 'ART-ROU-6205',
    categorie: 'Roulements',
    stock: 8,
    unite: 'pcs',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
    statut: 'rupture',
  },
  {
    id: '2',
    nom: 'Courroie trapézoïdale B68',
    reference: 'ART-COU-B68',
    categorie: 'Transmission',
    stock: 12,
    unite: 'pcs',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=400&h=300&fit=crop',
    statut: 'alerte',
  },
  {
    id: '3',
    nom: 'Vis M12 inox A2',
    reference: 'ART-VIS-M12',
    categorie: 'Fixations',
    stock: 4200,
    unite: 'pcs',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop',
    statut: 'ok',
  },
  {
    id: '4',
    nom: 'Graisse industrielle EP2',
    reference: 'ART-GRA-EP2',
    categorie: 'Lubrifiants',
    stock: 18,
    unite: 'kg',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop',
    statut: 'alerte',
  },
  {
    id: '5',
    nom: 'Joint torique NBR 50x3',
    reference: 'ART-JOI-NBR50',
    categorie: 'Étanchéité',
    stock: 45,
    unite: 'pcs',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop',
    statut: 'alerte',
  },
  {
    id: '6',
    nom: 'Palier à bride UCF 205',
    reference: 'ART-PAL-UCF205',
    categorie: 'Roulements',
    stock: 64,
    unite: 'pcs',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd90c14b7?w=400&h=300&fit=crop',
    statut: 'ok',
  },
];

export const monthlyData: ChartPoint[] = [
  { mois: 'Jan', entrees: 420, sorties: 380 },
  { mois: 'Fév', entrees: 510, sorties: 445 },
  { mois: 'Mar', entrees: 480, sorties: 520 },
  { mois: 'Avr', entrees: 590, sorties: 470 },
  { mois: 'Mai', entrees: 620, sorties: 580 },
  { mois: 'Juin', entrees: 540, sorties: 490 },
];

export const stockLevels: StockLevel[] = [
  { nom: 'Roulements', stock: 320, capacite: 500 },
  { nom: 'Transmission', stock: 180, capacite: 400 },
  { nom: 'Fixations', stock: 4200, capacite: 5000 },
  { nom: 'Lubrifiants', stock: 95, capacite: 200 },
  { nom: 'Étanchéité', stock: 210, capacite: 350 },
];

export type DashboardSection = 'overview' | 'catalogue' | 'mouvements' | 'alertes';

export const navItems: { id: DashboardSection; label: string }[] = [
  { id: 'overview', label: "Vue d'ensemble" },
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'mouvements', label: 'Mouvements' },
  { id: 'alertes', label: 'Alertes' },
];
