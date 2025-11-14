// Types pour les bijoux et créations
export type BijouType = 
  | "bague"
  | "alliance"
  | "solitaire"
  | "chevalière"
  | "boucles-d-oreilles"
  | "pendentif"
  | "bracelet"
  | "objet-d-art";

export type MetalType = 
  | "or-jaune"
  | "or-blanc"
  | "or-rose"
  | "platine"
  | "mixte";

export type StoneType = 
  | "diamant"
  | "saphir"
  | "rubis"
  | "émeraude"
  | "autres-pierres-fines"
  | "sans-pierre"
  | "perle";

export type OccasionType = 
  | "fiançailles"
  | "mariage"
  | "anniversaire"
  | "naissance"
  | "commande-sur-mesure"
  | "pièce-unique";

export interface Bijou {
  id: number; // Strapi numeric id
  slug: string;
  name: string;
  description: string;
  type: BijouType;
  metal: MetalType;
  stones: StoneType[];
  occasion: OccasionType[];
  artisan: string;
  year: number;
  mainImageUrl: string;
  galleryImageUrls: string[];
  videoUrl?: string;
  model3DUrl?: string;
  isHighlight?: boolean;
}

// Types pour les réponses Strapi
export interface StrapiImage {
  data: {
    id: number;
    attributes: {
      url: string;
      alternativeText?: string;
      width: number;
      height: number;
    };
  } | null;
}

export interface StrapiMedia {
  data: {
    id: number;
    attributes: {
      url: string;
      mime: string;
      alternativeText?: string;
    };
  } | null;
}

export interface StrapiBijouAttributes {
  name: string;
  slug: string;
  description: string;
  type: BijouType;
  metal: MetalType;
  stones: StoneType[];
  occasion: OccasionType[];
  artisan: string;
  year: number;
  mainImage: StrapiImage;
  galleryImages: {
    data: Array<{
      id: number;
      attributes: {
        url: string;
        alternativeText?: string;
      };
    }>;
  };
  video?: StrapiMedia;
  model3D?: StrapiMedia;
  isHighlight?: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface StrapiSingleRecord<T> {
  id: number;
  attributes: T;
}

export interface StrapiCollectionResponse<T> {
  data: StrapiSingleRecord<T>[];
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiSingleResponse<T> {
  data: StrapiSingleRecord<T> | null;
  meta: Record<string, unknown>;
}

