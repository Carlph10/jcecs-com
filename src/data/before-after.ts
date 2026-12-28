export type BeforeAfterPair = {
  id: string;
  category: "kitchens" | "bathrooms" | "indoor" | "outdoor-kitchens" | "decks" | "home";
  title?: string;
  before: { src: string; alt: string; width: number; height: number };
  after: { src: string; alt: string; width: number; height: number };
};

const dir = "gallery/before-after";

function pair(
  id: string,
  category: BeforeAfterPair["category"],
  title: string,
  width: number,
  height: number,
  beforeAlt: string,
  afterAlt: string,
): BeforeAfterPair {
  return {
    id,
    category,
    title,
    before: { src: `${dir}/${id}-before.webp`, alt: beforeAlt, width, height },
    after: { src: `${dir}/${id}-after.webp`, alt: afterAlt, width, height },
  };
}

/**
 * Pairs were matched by Give Web Design from room layout and JC's own old labels. Cindy Hurtt's
 * labels, when they arrive, replace or extend this list. Most archive pairs are older, smaller
 * photos and the camera angle is not always identical.
 */
export const beforeAfterPairs: BeforeAfterPair[] = [
  pair(
    "stoecker-kitchen",
    "kitchens",
    "Kitchen remodel",
    1600,
    1200,
    "Dated kitchen with yellow walls, orange-brown wood cabinets and open shelving, before the remodel",
    "Remodeled kitchen with dark flat-panel cabinets, a steel hood, a stainless range and a quartz island",
  ),
  pair(
    "legacy-kitchen",
    "kitchens",
    "Vaulted-ceiling kitchen remodel",
    547,
    396,
    "Kitchen with white fluted cabinets, a striped island and a tile floor, during the remodel",
    "Remodeled kitchen with wood cabinets, a stainless hood and range, and dark counters under a vaulted ceiling",
  ),
  pair(
    "seattle-kitchen-dining",
    "kitchens",
    "Kitchen and dining remodel",
    800,
    533,
    "Light kitchen and dining area with a folding table and a sliding glass door, before the remodel",
    "Remodeled kitchen with dark wood cabinets, glass uppers, a long counter with blue chairs and a sliding glass door",
  ),
  pair(
    "seattle-kitchen-l-shape",
    "kitchens",
    "L-shaped kitchen remodel",
    640,
    457,
    "Cream kitchen with granite counters and a window over the sink, before the remodel",
    "Remodeled L-shaped kitchen with flat-panel cabinets, a white glass upper wall and a window over the sink",
  ),
  pair(
    "seattle-curved-stair",
    "indoor",
    "Curved staircase remodel",
    583,
    530,
    "Curved staircase with carpeted treads, a white railing and a glass-block wall, before the remodel",
    "Curved staircase with refinished dark treads and a glass-block wall, after the remodel",
  ),
  pair(
    "legacy-stair",
    "indoor",
    "Staircase refinish",
    518,
    365,
    "Staircase with worn red-brown carpeted treads and a cream handrail, before the refinish",
    "Staircase with refinished wood treads, a dark handrail and wall sconces",
  ),
  pair(
    "legacy-great-room",
    "indoor",
    "Open great room remodel",
    552,
    394,
    "Open room with a tile floor, round columns and a curved ceiling soffit, during the remodel",
    "Remodeled open room with hardwood floors, a curved ceiling soffit with cove lighting and a dining table",
  ),
  // Kennedy residence. 2018 listing photos are the before side, 2021 the after.
  // Angles are not always the same. The small NWMLS mark stays in the corner.
  pair(
    "kennedy-kitchen",
    "kitchens",
    "Kitchen remodel",
    1024,
    683,
    "Kitchen with white cabinets, a granite island, a floral wallpaper border and a stainless double oven, before the remodel",
    "Remodeled kitchen with a stone island, glass-front cabinets, a white hood and dark wood floors",
  ),
  pair(
    "kennedy-kitchen-2",
    "kitchens",
    "Kitchen remodel, second angle",
    1024,
    683,
    "Second view of the kitchen with a stainless range, double wall ovens and a granite island, before the remodel",
    "Second view of the remodeled kitchen with a red range, stone counters and glass-front cabinets",
  ),
  pair(
    "kennedy-bath",
    "bathrooms",
    "Bathroom remodel",
    1024,
    683,
    "Bathroom with a marble soaking tub, a white vanity and a window over the tub, before the remodel",
    "Remodeled bathroom with a freestanding tub, blue-green cabinets and a black and white floor",
  ),
  pair(
    "kennedy-bath-2",
    "bathrooms",
    "Bathroom remodel, second angle",
    1024,
    683,
    "Bathroom vanity with marble counters, a long mirror and a window, before the remodel",
    "Second view of the remodeled bathroom with a freestanding tub, blue-green cabinets and open shutters",
  ),
  pair(
    "kennedy-sauna",
    "indoor",
    "Sauna refinish",
    1024,
    683,
    "Sauna with light wood benches, a heater and pale floor tile, before the refinish",
    "Sauna with the same benches and heater, refinished wood and a dark tile floor",
  ),
  pair(
    "kennedy-deck",
    "decks",
    "Deck",
    1024,
    683,
    "Deck with a brick pier, a scrollwork metal rail and a view toward the trees, before the remodel",
    "Same deck and scrollwork rail after the remodel, with the brick paver floor in the foreground",
  ),
  pair(
    "kennedy-front",
    "home",
    "Front of the house",
    1024,
    683,
    "Brick house with a pointed entry, a round turret and a three-car garage, before the remodel",
    "Same brick front after the remodel, with trimmed hedges and a clearer view of the entry and garage",
  ),
  pair(
    "kennedy-great-room",
    "indoor",
    "Great room with arched windows",
    1024,
    683,
    "Great room with tall arched windows, a wood mantel and a dining arch, before the remodel",
    "Same great room after the remodel, with dark window trim, a new mantel and a ring chandelier",
  ),
  // Stair hall and dining room. 2014 listing photos are the before, 2021 the after.
  // The 2021 stair photo is a wide shot, so the slider uses the staircase portion and the tall frame.
  // The small NWMLS mark stays in the corner of the dining-room after.
  pair(
    "stair-hall",
    "indoor",
    "Stair hall",
    680,
    1024,
    "Stair hall with a curved stone stair, an iron scroll rail, yellow walls and a tile floor, before the remodel",
    "Same stair hall after the remodel, with dark treads, white walls, an iron rail and a black and white checkerboard floor",
  ),
  pair(
    "dining-room-fireplace",
    "indoor",
    "Dining room with fireplace",
    1024,
    680,
    "Dining room with a wood table, rust-colored walls, a stone fireplace and French doors, before the remodel",
    "Dining room after the remodel, with a long wood table, dark ceiling beams, a stone mantel and dark wood floors",
  ),
];
