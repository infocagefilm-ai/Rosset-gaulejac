import { Bijou, StrapiCollectionResponse, StrapiSingleResponse, StrapiBijouAttributes } from './types';

const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL || 'http://localhost:1337';
const API_TOKEN = process.env.STRAPI_API_TOKEN;

/**
 * Build full URL for Strapi media
 */
function getMediaUrl(url: string | null | undefined): string {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${CMS_URL}${url}`;
}

/**
 * Transform Strapi response to Bijou type
 */
function transformBijou(data: { id: number; attributes: StrapiBijouAttributes }): Bijou {
  const { id, attributes } = data;
  
  return {
    id,
    slug: attributes.slug,
    name: attributes.name,
    description: attributes.description,
    type: attributes.type,
    metal: attributes.metal,
    stones: attributes.stones || [],
    occasion: attributes.occasion || [],
    artisan: attributes.artisan,
    year: attributes.year,
    mainImageUrl: getMediaUrl(attributes.mainImage?.data?.attributes?.url),
    galleryImageUrls: attributes.galleryImages?.data?.map(img => getMediaUrl(img.attributes.url)) || [],
    videoUrl: attributes.video?.data?.attributes?.url ? getMediaUrl(attributes.video.data.attributes.url) : undefined,
    model3DUrl: attributes.model3D?.data?.attributes?.url ? getMediaUrl(attributes.model3D.data.attributes.url) : undefined,
    isHighlight: attributes.isHighlight || false,
  };
}

/**
 * Fetch all bijoux with optional filters
 */
export async function fetchBijoux(params?: {
  filters?: {
    type?: string[];
    metal?: string[];
    stones?: string[];
    occasion?: string[];
    artisan?: string;
    isHighlight?: boolean;
  };
  search?: string;
  limit?: number;
}): Promise<Bijou[]> {
  try {
    const queryParams = new URLSearchParams();
    queryParams.append('populate', '*');
    
    if (params?.filters) {
      const filters: any = {};
      
      if (params.filters.type && params.filters.type.length > 0) {
        filters.type = { $in: params.filters.type };
      }
      if (params.filters.metal && params.filters.metal.length > 0) {
        filters.metal = { $in: params.filters.metal };
      }
      if (params.filters.stones && params.filters.stones.length > 0) {
        filters.stones = { $contains: params.filters.stones };
      }
      if (params.filters.occasion && params.filters.occasion.length > 0) {
        filters.occasion = { $contains: params.filters.occasion };
      }
      if (params.filters.artisan) {
        filters.artisan = { $contains: params.filters.artisan };
      }
      if (params.filters.isHighlight !== undefined) {
        filters.isHighlight = { $eq: params.filters.isHighlight };
      }
      
      if (Object.keys(filters).length > 0) {
        queryParams.append('filters', JSON.stringify(filters));
      }
    }
    
    if (params?.search) {
      queryParams.append('filters[$or][0][name][$containsi]', params.search);
      queryParams.append('filters[$or][1][description][$containsi]', params.search);
    }
    
    if (params?.limit) {
      queryParams.append('pagination[limit]', params.limit.toString());
    }
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    if (API_TOKEN) {
      headers['Authorization'] = `Bearer ${API_TOKEN}`;
    }
    
    const response = await fetch(`${CMS_URL}/api/bijoux?${queryParams.toString()}`, {
      headers,
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch bijoux: ${response.statusText}`);
    }
    
    const data: StrapiCollectionResponse<StrapiBijouAttributes> = await response.json();
    return data.data.map(transformBijou);
  } catch (error) {
    console.error('Error fetching bijoux:', error);
    return [];
  }
}

/**
 * Fetch a single bijou by slug
 */
export async function fetchBijouBySlug(slug: string): Promise<Bijou | null> {
  try {
    const queryParams = new URLSearchParams();
    queryParams.append('filters[slug][$eq]', slug);
    queryParams.append('populate', '*');
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    if (API_TOKEN) {
      headers['Authorization'] = `Bearer ${API_TOKEN}`;
    }
    
    const response = await fetch(`${CMS_URL}/api/bijoux?${queryParams.toString()}`, {
      headers,
      next: { revalidate: 60 },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch bijou: ${response.statusText}`);
    }
    
    const data: StrapiCollectionResponse<StrapiBijouAttributes> = await response.json();
    
    if (data.data.length === 0) {
      return null;
    }
    
    return transformBijou(data.data[0]);
  } catch (error) {
    console.error('Error fetching bijou by slug:', error);
    return null;
  }
}

/**
 * Fetch highlighted bijoux for homepage
 */
export async function fetchHighlightBijoux(limit: number = 6): Promise<Bijou[]> {
  return fetchBijoux({
    filters: { isHighlight: true },
    limit,
  });
}

/**
 * Fetch related bijoux based on a bijou
 */
export async function fetchBijouxRelated(bijou: Bijou, limit: number = 4): Promise<Bijou[]> {
  try {
    // Fetch bijoux with same metal, type, or stones
    const allBijoux = await fetchBijoux({ limit: 50 });
    
    const related = allBijoux
      .filter(b => 
        b.id !== bijou.id && (
          b.metal === bijou.metal ||
          b.type === bijou.type ||
          b.stones.some(stone => bijou.stones.includes(stone))
        )
      )
      .slice(0, limit);
    
    return related;
  } catch (error) {
    console.error('Error fetching related bijoux:', error);
    return [];
  }
}

/**
 * Get all unique artisans from bijoux
 */
export async function fetchArtisans(): Promise<string[]> {
  try {
    const bijoux = await fetchBijoux();
    const artisans = [...new Set(bijoux.map(b => b.artisan))].filter(Boolean).sort();
    return artisans;
  } catch (error) {
    console.error('Error fetching artisans:', error);
    return [];
  }
}

