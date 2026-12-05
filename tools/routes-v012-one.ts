import {LEVELS} from '../src/levels';
import {galleryRoutes, workshopRoutes} from '../src/revision-v012-one';

export const routesOne: Record<string, Record<string, string>> = {
  '03': workshopRoutes,
  '04': galleryRoutes,
  '07': {observed:'walk 16 5; wait 90; '+LEVELS.find(l=>l.id==='07')!.route},
  '08': {mixed:'harvest 8 5 11 7; harvest 20 9 11 11; harvest 8 5 11 15; walk 33 21; walk 33 3'},
};
