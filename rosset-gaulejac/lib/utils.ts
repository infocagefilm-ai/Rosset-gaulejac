/**
 * Format bijou type for display
 */
export function formatBijouType(type: string): string {
  const types: Record<string, string> = {
    'bague': 'Bague',
    'alliance': 'Alliance',
    'solitaire': 'Solitaire',
    'chevalière': 'Chevalière',
    'boucles-d-oreilles': 'Boucles d\'oreilles',
    'pendentif': 'Pendentif',
    'bracelet': 'Bracelet',
    'objet-d-art': 'Objet d\'art',
  };
  return types[type] || type;
}

/**
 * Format metal type for display
 */
export function formatMetal(metal: string): string {
  const metals: Record<string, string> = {
    'or-jaune': 'Or jaune',
    'or-blanc': 'Or blanc',
    'or-rose': 'Or rose',
    'platine': 'Platine',
    'mixte': 'Mixte',
  };
  return metals[metal] || metal;
}

/**
 * Format stone type for display
 */
export function formatStone(stone: string): string {
  const stones: Record<string, string> = {
    'diamant': 'Diamant',
    'saphir': 'Saphir',
    'rubis': 'Rubis',
    'émeraude': 'Émeraude',
    'autres-pierres-fines': 'Autres pierres fines',
    'sans-pierre': 'Sans pierre',
    'perle': 'Perle',
  };
  return stones[stone] || stone;
}

/**
 * Format occasion type for display
 */
export function formatOccasion(occasion: string): string {
  const occasions: Record<string, string> = {
    'fiançailles': 'Fiançailles',
    'mariage': 'Mariage',
    'anniversaire': 'Anniversaire',
    'naissance': 'Naissance',
    'commande-sur-mesure': 'Commande sur mesure',
    'pièce-unique': 'Pièce unique',
  };
  return occasions[occasion] || occasion;
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

