import type { AiProductSlug } from '../shared/models/producs.data';

export type ProductSlug =
  | AiProductSlug
  | 'docuflow'
  | 'abc-land'
  | 'bubble-world'
  | 'basketball-shots'
  | 'bible-echo'
  | 'lucky-draw'
  | 'system-of-equations'
  | 'music-colours'
  | 'planetlingua';

export const PRODUCT_APP_NAME: Record<ProductSlug, string> = {
  'aiexamtutor': 'Egzaminy bez Spiny',
  'aideveloper': 'AI Developer',
  'logopeda-assist': 'Miologopeda',
  'ai-cost': 'AIGateway-X',
  'docuflow': 'DocuFlow',
  'abc-land': 'ABC Land',
  'bubble-world': 'Bubble World',
  'basketball-shots': 'Basketball Shots',
  'bible-echo': 'Bible Echo',
  'lucky-draw': 'Lucky Draw',
  'system-of-equations': 'System of Equations',
  'music-colours': 'Music Colours',
  'planetlingua': 'PlanetLingua'
};
