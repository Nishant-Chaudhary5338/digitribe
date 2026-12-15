/** A constellation as drawn on star charts: stars in a unit square (centred on 0, y up) and the lines joining them. */
export type Constellation = {
  stars: [x: number, y: number, bright: number][]
  lines: [a: number, b: number][]
}

const BIG_DIPPER: Constellation = {
  stars: [
    [-0.5, 0.06, 0.8], // Alkaid
    [-0.3, 0.17, 0.8], // Mizar
    [-0.12, 0.2, 0.9], // Alioth
    [0.05, 0.16, 0.5], // Megrez
    [0.13, -0.14, 0.7], // Phecda
    [0.44, -0.2, 0.75], // Merak
    [0.5, 0.15, 0.95], // Dubhe
  ],
  lines: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 3],
  ],
}

const LITTLE_DIPPER: Constellation = {
  stars: [
    [-0.5, 0.22, 1], // Polaris, the North Star
    [-0.33, 0.17, 0.4],
    [-0.17, 0.1, 0.4],
    [-0.02, 0.0, 0.45],
    [0.3, 0.06, 0.85], // Kochab
    [0.36, -0.16, 0.6], // Pherkad
    [0.05, -0.18, 0.4],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 3],
  ],
}

const CASSIOPEIA: Constellation = {
  stars: [
    [-0.5, 0.12, 0.7],
    [-0.25, -0.16, 0.75],
    [0, 0.06, 0.85],
    [0.25, -0.2, 0.7],
    [0.5, 0.16, 0.65],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
  ],
}

const ORION: Constellation = {
  stars: [
    [-0.2, 0.36, 1], // Betelgeuse
    [0.17, 0.3, 0.8], // Bellatrix
    [-0.02, 0.5, 0.5], // Meissa
    [-0.08, 0.0, 0.8], // the belt: Alnitak
    [0.0, 0.03, 0.85], // Alnilam
    [0.08, 0.06, 0.75], // Mintaka
    [-0.17, -0.42, 0.75], // Saiph
    [0.24, -0.36, 1], // Rigel
  ],
  lines: [
    [2, 0],
    [2, 1],
    [0, 3],
    [1, 5],
    [3, 4],
    [4, 5],
    [3, 6],
    [5, 7],
  ],
}

const CANIS_MAJOR: Constellation = {
  stars: [
    [0.0, 0.32, 1], // Sirius, the brightest star in the night sky
    [-0.28, 0.42, 0.6],
    [0.14, -0.08, 0.65],
    [0.04, -0.36, 0.75],
    [0.4, -0.3, 0.55],
  ],
  lines: [
    [1, 0],
    [0, 2],
    [2, 3],
    [2, 4],
  ],
}

const TAURUS: Constellation = {
  stars: [
    [0.0, -0.18, 1], // Aldebaran
    [-0.16, -0.06, 0.5],
    [-0.3, 0.02, 0.45],
    [0.1, 0.0, 0.5],
    [0.5, 0.3, 0.7],
    [-0.1, 0.44, 0.65],
  ],
  lines: [
    [2, 1],
    [1, 0],
    [0, 3],
    [3, 4],
    [1, 5],
  ],
}

type Placed = { c: Constellation; x: number; y: number; s: number }

/** The sky region each AI phase shows, placed on the right in world units (wide) or above the copy (small). */
export const SKIES: { wide: Placed[][]; small: Placed[][] } = {
  wide: [
    [
      { c: BIG_DIPPER, x: 2.15, y: -0.95, s: 2.4 },
      { c: LITTLE_DIPPER, x: 1.55, y: 0.75, s: 1.6 },
      { c: CASSIOPEIA, x: 2.95, y: 1.42, s: 1.3 },
    ],
    [
      { c: ORION, x: 2.25, y: 0.35, s: 2.7 },
      { c: CANIS_MAJOR, x: 0.95, y: -1.45, s: 1.35 },
      { c: TAURUS, x: 3.2, y: 1.25, s: 0.9 },
    ],
  ],
  small: [
    [
      { c: BIG_DIPPER, x: 0.2, y: 1.55, s: 1.4 },
      { c: LITTLE_DIPPER, x: -0.45, y: 2.5, s: 0.95 },
      { c: CASSIOPEIA, x: 0.75, y: 3.05, s: 0.8 },
    ],
    [
      { c: ORION, x: 0.1, y: 2.25, s: 1.6 },
      { c: CANIS_MAJOR, x: -0.85, y: 1.2, s: 0.8 },
      { c: TAURUS, x: 0.95, y: 3.0, s: 0.7 },
    ],
  ],
}
