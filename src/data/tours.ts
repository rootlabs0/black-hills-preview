/**
 * The six tours.
 *
 * Prices and lengths are the real ones, as given by Root Labs. Group sizes, seasons
 * and difficulty of the first five tours, and the difficulty of Christmas Light Tours,
 * are still invented: each is wrapped as { value, sample: true } so it can never be
 * mistaken for a fact.
 */

export type Sampled<T> = { value: T; sample: boolean };
const sample = <T>(value: T): Sampled<T> => ({ value, sample: true });
const fact = <T>(value: T): Sampled<T> => ({ value, sample: false });

export type TourType = 'Adventure' | 'Sightseeing' | 'Seasonal';
export type Difficulty = 1 | 2 | 3;
/** A set price per person, a "from" price, or null: price on request. */
export type Price = { perPerson: number } | { from: number } | null;

export interface Tour {
  id: string;
  name: string;
  type: TourType;
  /** One sentence that only restates what the name says. */
  line: string;
  /** Length of the tour, or its fixed hours when that is what the site gives. */
  duration: Sampled<string>;
  group: Sampled<string>;
  season: Sampled<string>;
  difficulty: Sampled<Difficulty>;
  price: Sampled<Price>;
}

export const difficultyLabel: Record<Difficulty, string> = { 1: 'Easy', 2: 'Moderate', 3: 'Challenging' };

export const tours: Tour[] = [
  {
    id: 'rushmore-hiking',
    name: 'Mount Rushmore Hiking',
    type: 'Adventure',
    line: 'A guided hike at Mount Rushmore.',
    duration: fact('8 hrs'),
    group: sample('Up to 12'),
    season: sample('May–Oct'),
    difficulty: sample(2),
    price: fact({ perPerson: 349 }),
  },
  {
    id: 'badlands-night-sky',
    name: 'Badlands Sunset and Night Sky',
    type: 'Adventure',
    line: 'The Badlands at sunset, then the night sky.',
    duration: fact('8 hrs'),
    group: sample('Up to 12'),
    season: sample('May–Sep'),
    difficulty: sample(1),
    price: fact({ perPerson: 349 }),
  },
  {
    id: 'custer-jeep-hiking',
    name: 'Custer State Park Jeep Safari and Hiking',
    type: 'Adventure',
    line: 'A jeep safari and a hike in Custer State Park.',
    duration: fact('8 hrs'),
    group: sample('Up to 8'),
    season: sample('Apr–Oct'),
    difficulty: sample(2),
    price: fact({ perPerson: 399 }),
  },
  {
    id: 'pactola-kayak-sup',
    name: 'Pactola Lake Kayaking and SUP',
    type: 'Adventure',
    line: 'Kayak or stand-up paddleboard on Pactola Lake.',
    duration: fact('5.5 hrs'),
    group: sample('Up to 10'),
    season: sample('Jun–Sep'),
    difficulty: sample(1),
    price: fact(null),
  },
  {
    id: 'northern-hills',
    name: 'Northern Hills: Spearfish Canyon and Deadwood',
    type: 'Sightseeing',
    line: 'Sightseeing in the Northern Hills, from Spearfish Canyon to Deadwood.',
    duration: fact('8 hrs'),
    group: sample('Up to 12'),
    season: sample('Year-round'),
    difficulty: sample(1),
    price: fact(null),
  },
  {
    id: 'christmas-lights',
    name: 'Christmas Light Tours',
    type: 'Seasonal',
    line: 'Christmas lights in Rapid City, nightly in December.',
    duration: fact('6–8 pm'),
    group: fact('Up to 8 guests'),
    season: fact('December, nightly'),
    difficulty: sample(1),
    price: fact({ from: 249 }),
  },
];

export const tourTypes: TourType[] = ['Adventure', 'Sightseeing', 'Seasonal'];
