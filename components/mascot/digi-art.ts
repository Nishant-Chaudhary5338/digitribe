import type { Outfit, PropKind } from './digi.types'

const eyes = (x: number): string => {
  const side = x < 200 ? 'left' : 'right'
  return `<g transform="translate(${x} 185)"><ellipse cy="3" rx="43" ry="48" fill="#4b8f98" opacity=".15"/><g class="eye ${side}"><ellipse rx="38" ry="44" fill="url(#digi-eye-white)"/><g class="pupil"><ellipse rx="24" ry="31" fill="url(#digi-iris)"/><ellipse cy="2" rx="16" ry="25" fill="#152d35"/><ellipse cx="-8" cy="-12" rx="8" ry="10" fill="white"/><circle cx="9" cy="12" r="3.5" fill="#c9eff0"/></g></g><path class="brow ${side}" d="M-29 -47 Q0 -60 29 -46" fill="none" stroke="#45959e" stroke-width="5" stroke-linecap="round" opacity=".65"/></g>`
}

/** Digi's hand-built SVG rig. Static, trusted markup; nothing from visitors is ever interpolated. */
export const RIG_MARKUP = `<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false"><defs>
<radialGradient id="digi-coat" cx=".32" cy=".2" r=".85"><stop stop-color="#c6f0ed"/><stop offset=".45" stop-color="#85ced1"/><stop offset=".85" stop-color="#459ba7"/><stop offset="1" stop-color="#267786"/></radialGradient>
<linearGradient id="digi-wing" x2="1" y2="1"><stop stop-color="#74bcc6"/><stop offset="1" stop-color="#2c7e90"/></linearGradient>
<radialGradient id="digi-face" cx=".4" cy=".3" r=".85"><stop stop-color="#fffef5"/><stop offset=".7" stop-color="#eaf7ef"/><stop offset="1" stop-color="#bfdfd6"/></radialGradient>
<radialGradient id="digi-eye-white" cx=".3" cy=".2" r="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#d4eeee"/></radialGradient>
<radialGradient id="digi-iris" cx=".4" cy=".4"><stop stop-color="#3d7278"/><stop offset=".8" stop-color="#254c58"/><stop offset="1" stop-color="#122e40"/></radialGradient>
<linearGradient id="digi-beak" x2=".6" y2="1"><stop stop-color="#ffe8a8"/><stop offset="1" stop-color="#d9954e"/></linearGradient>
</defs>
<g data-part="action"><g data-part="rig" class="owl-rig">
<path d="M155 327 Q146 358 169 350 L187 339 M216 339 Q240 359 249 343 L244 327" fill="#deab68"/>
<path d="M109 215 C96 251 104 324 151 340 Q200 354 250 337 C294 314 297 260 279 216Z" fill="url(#digi-coat)"/>
<path d="M145 254 Q200 230 253 254 C270 315 242 338 199 339 C155 338 128 312 145 254" fill="url(#digi-face)"/>
<path data-part="wing-left" class="wing" d="M114 224 C78 228 75 296 115 316 C128 303 137 260 114 224Z" fill="url(#digi-wing)"/>
<path data-part="wing-right" class="wing" d="M279 224 C318 233 317 293 281 317 C262 295 258 255 279 224Z" fill="url(#digi-wing)"/>
<g data-part="feathers" class="feather" fill="none" stroke="#8bbfba" stroke-width="3" stroke-linecap="round"><path d="M164 302q7 9 14 0m14 11q7 9 14 0m14-11q7 9 14 0"/></g>
<g transform="translate(0 21)"><path d="M200 278a9 9 0 1 1 9-9v-14m-9 19a5 5 0 1 1 5-5v-8" fill="none" stroke="#6138c5" stroke-width="2.8" stroke-linecap="round"/><circle cx="200" cy="269" r="2.3" fill="#6138c5"/></g>
<g data-part="head" class="head">
<path data-part="tuft-left" class="tuft" d="M116 132 C87 108 99 82 91 70 C123 77 143 96 145 119Z" fill="url(#digi-coat)"/>
<path data-part="tuft-right" class="tuft" d="M258 119 C271 93 287 75 311 69 C303 88 316 116 284 137Z" fill="url(#digi-coat)"/>
<path d="M91 180 C89 119 136 98 199 105 C266 96 309 123 310 185 C315 244 269 269 201 269 C132 270 85 238 91 180Z" fill="url(#digi-coat)"/>
<path d="M109 180 C105 130 148 115 183 137 Q199 151 215 137 C250 114 295 130 293 180 C293 224 250 241 201 252 C157 241 111 226 109 180Z" fill="url(#digi-face)"/>
<path d="M121 153 Q139 128 166 139 M235 138 Q266 124 283 151" fill="none" stroke="#fff" stroke-width="4" opacity=".65" stroke-linecap="round"/>
${eyes(153)}${eyes(247)}
<ellipse cx="121" cy="222" rx="15" ry="8" fill="#df8f9e" opacity=".36"/><ellipse cx="279" cy="222" rx="15" ry="8" fill="#df8f9e" opacity=".36"/>
<path d="M189 213 Q200 203 211 213 Q210 225 200 232 Q190 224 189 213Z" fill="url(#digi-beak)"/><path d="M194 215Q200 212 206 215" stroke="#fff0c8" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M185 115 Q198 128 214 113" stroke="#e2f6f1" stroke-width="5" fill="none" stroke-linecap="round"/>
<g data-part="outfit"></g></g><g data-part="prop"></g>
</g></g></svg>`

export const PROPS: Record<PropKind, string> = {
  pricing:
    '<rect x="267" y="254" width="45" height="58" rx="7" fill="#fff" stroke="#2a8d92" stroke-width="2"/><path d="M276 266h27m-27 13h8m10 0h8m-26 11h8m10 0h8" stroke="#6138c5" stroke-width="4"/>',
  booking:
    '<rect x="266" y="251" width="52" height="55" rx="8" fill="#fff"/><path d="M266 263h52" stroke="#6138c5" stroke-width="9"/><path d="m279 284 8 8 17-18" stroke="#2a8d92" stroke-width="4" fill="none"/>',
  work: '<rect x="265" y="258" width="55" height="42" rx="5" fill="#fff"/><path d="M271 289l12-13 10 9 12-15 9 19" stroke="#6138c5" fill="none" stroke-width="3"/>',
  ai: '<circle cx="286" cy="277" r="20" fill="#fff"/><path d="M276 277h20m-10-10v20" stroke="#6138c5" stroke-width="3"/><circle cx="286" cy="277" r="6" fill="#b79aff"/>',
  joke: '<path d="m280 251 4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" fill="#f2bc60"/>',
}

export const OUTFITS: Record<Outfit, string> = {
  feather:
    '<path d="M296 118q20-20 20-37q-28 3-25 32" fill="#b79aff"/><path d="m293 119 16-29" stroke="#6138c5" stroke-width="2"/>',
  scarf:
    '<path d="M128 250q72 26 143-1l-4 17q-70 25-134-1Z" fill="#aa4362"/><path d="m253 263 8 46 16-4-8-45" fill="#aa4362"/><path d="m257 283 16-3m-14 15 16-3" stroke="#eec6ce" stroke-width="4"/>',
  party:
    '<path d="m173 112 25-72 33 72Z" fill="#b79aff"/><path d="m186 74 32 12m-39 9 46 13" stroke="#ffe6a3" stroke-width="5"/><circle cx="198" cy="39" r="7" fill="#ffe6a3"/>',
  festive:
    '<path d="M119 132q76-39 161 0" stroke="#9f4f88" stroke-width="12" fill="none"/><path d="m200 116 8 12-8 12-8-12Z" fill="#f6c669"/>',
  colour:
    '<path d="m113 213 16-8 12 13-19 9Z" fill="#dd75ad" opacity=".8"/><path d="m259 211 18-6 11 11-20 9Z" fill="#a288e6" opacity=".9"/><path d="m203 115 12-8 9 9-13 8Z" fill="#f5c65d"/>',
  cap: '<path d="M142 118q35-76 96-48l39 43-25 4q-27-37-47 4Z" fill="#8588bb"/><path d="M141 118q51-20 94-2" stroke="#dfdfef" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="277" cy="114" r="10" fill="#dfdfef"/>',
}
