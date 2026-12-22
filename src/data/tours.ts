/**
 * The six tours.
 *
 * The facts table in the brief gives no price, duration, group size, season or
 * difficulty for the first five tours, and no difficulty for Christmas Light
 * Tours. Every invented value is wrapped as { value, sample: true } so it can
 * never be mistaken for a fact. Values marked sample: false come from the
 * brief's facts table.
 */

export type Sampled<T> = { value: T; sample: boolean };
const sample = <T>(value: T): Sampled<T> => ({ value, sample: true });
const fact = <T>(value: T): Sampled<T> => ({ value, sample: false });

export type TourType = 'Adventure' | 'Sightseeing' | 'Seasonal';
export type Difficulty = 1 | 2 | 3;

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
  /** "from $X". No unit: the site does not say per person or per tour. */
  price: Sampled<number>;
}

export const difficultyLabel: Record<Difficulty, string> = { 1: 'Easy', 2: 'Moderate', 3: 'Challenging' };

export const tours: Tour[] = [
  {
    id: 'rushmore-hiking',
    name: 'Mount Rushmore Hiking',
    type: 'Adventure',
    line: 'A guided hike at Mount Rushmore.',
    duration: sample('4 hrs'),
    group: sample('Up to 12'),
    season: sample('May–Oct'),
    difficulty: sample(2),
    price: sample(139),
  },
  {
    id: 'badlands-night-sky',
    name: 'Badlands Sunset and Night Sky',
    type: 'Adventure',
    line: 'The Badlands at sunset, then the night sky.',
    duration: sample('6 hrs'),
    group: sample('Up to 12'),
    season: sample('May–Sep'),
    difficulty: sample(1),
    price: sample(169),
  },
  {
    id: 'custer-jeep-hiking',
    name: 'Custer State Park Jeep Safari and Hiking',
    type: 'Adventure',
    line: 'A jeep safari and a hike in Custer State Park.',
    duration: sample('5 hrs'),
    group: sample('Up to 8'),
    season: sample('Apr–Oct'),
    difficulty: sample(2),
    price: sample(189),
  },
  {
    id: 'pactola-kayak-sup',
    name: 'Pactola Lake Kayaking and SUP',
    type: 'Adventure',
    line: 'Kayak or stand-up paddleboard on Pactola Lake.',
    duration: sample('3 hrs'),
    group: sample('Up to 10'),
    season: sample('Jun–Sep'),
    difficulty: sample(1),
    price: sample(119),
  },
  {
    id: 'northern-hills',
    name: 'Northern Hills: Spearfish Canyon and Deadwood',
    type: 'Sightseeing',
    line: 'Sightseeing in the Northern Hills, from Spearfish Canyon to Deadwood.',
    duration: sample('7 hrs'),
    group: sample('Up to 12'),
    season: sample('Year-round'),
    difficulty: sample(1),
    price: sample(159),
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
    price: fact(249),
  },
];

export const tourTypes: TourType[] = ['Adventure', 'Sightseeing', 'Seasonal'];
