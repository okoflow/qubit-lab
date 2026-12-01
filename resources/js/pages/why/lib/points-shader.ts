// Option points. Each point's index is mapped bit by bit to a grid cell in advance, so every doubling
// attaches a copy of the existing block to it: alternately on the right and on top.
export const POINTS_VERTEX = /* glsl */ `
attribute float aIndex;
uniform float uLevel;
uniform vec2 uExtent;
uniform vec2 uFit;
uniform vec2 uCenter;
uniform float uSize;
varying float vAlpha;
varying float vFresh;

void main() {
  float level = floor(uLevel);
  float full = exp2(level);
  float next = exp2(level + 1.0);
  float blend = smoothstep(0.0, 1.0, fract(uLevel));

  vFresh = step(full, aIndex) * (1.0 - blend);
  vAlpha = aIndex < full ? 1.0 : (aIndex < next ? blend : 0.0);

  vec2 cell = (position.xy + 0.5) / uExtent - 0.5;

  gl_Position = vAlpha > 0.0 ? vec4(uCenter + cell * uFit * 2.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = uSize;
}
`;

export const POINTS_FRAGMENT = /* glsl */ `
precision highp float;

uniform vec3 uColor;
uniform float uRound;
uniform float uFade;
varying float vAlpha;
varying float vFresh;

void main() {
  float reach = length(gl_PointCoord - 0.5);
  float mask = mix(1.0, 1.0 - smoothstep(0.28, 0.5, reach), uRound);
  // The new half of the grid appears slightly brighter and gradually evens out with the rest
  vec3 color = mix(uColor, vec3(1.0), vFresh * 0.35);

  gl_FragColor = vec4(color, mask * vAlpha * (1.0 - uFade));
  #include <colorspace_fragment>
}
`;

// Once the points merge into a solid field, doubling is shown as a zoom-out: the whole field shrinks into a tile,
// tiles fill the screen and merge, and so on in a loop. Two layers offset by half a period alternate,
// so no seam is visible.
export const TILES_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;
uniform vec2 uCenter;
uniform vec2 uFit;
uniform float uBoxPixels;
uniform float uZoom;
uniform float uFade;
uniform vec3 uColor;

const float PERIOD = 6.0;

float tiles(vec2 unit, float phase) {
  float count = exp2(phase);
  vec2 offset = abs(fract(unit * count) - 0.5);
  // Soft tile edge: without it the scale changes look like flicker
  float blur = max(count / uBoxPixels, 0.05);
  float body = 1.0 - smoothstep(0.4 - blur, 0.4 + blur, max(offset.x, offset.y));
  float weight = sin(3.14159 * phase / PERIOD);

  return body * weight * weight;
}

void main() {
  vec2 local = (vUv * 2.0 - 1.0 - uCenter) / uFit;

  if (abs(local.x) > 1.0 || abs(local.y) > 1.0) {
    discard;
  }

  vec2 unit = local * 0.5 + 0.5;
  float first = mod(uZoom, PERIOD);
  float second = mod(uZoom + PERIOD * 0.5, PERIOD);
  float light = 0.22 + 0.5 * (tiles(unit, first) + tiles(unit, second));

  gl_FragColor = vec4(uColor * light, uFade);
  #include <colorspace_fragment>
}
`;
