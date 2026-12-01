// Interference field: three sources, each contributing an arrow a·e^{i(kd − t)}; brightness is the squared length of the sum.
export const FIELD_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform vec2 uPointer;
uniform vec3 uBase;
uniform vec3 uColorA;
uniform vec3 uColorB;

vec2 contribution(vec2 point, vec2 source, float wavenumber, float time) {
  float reach = length(point - source);
  float amplitude = 1.0 / (1.0 + 1.7 * reach);
  float phase = wavenumber * reach - time;
  return amplitude * vec2(cos(phase), sin(phase));
}

void main() {
  vec2 point = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.0;
  float time = uTime * 1.5;
  float wavenumber = 44.0;
  vec2 first = vec2(-0.62 * uAspect + 0.1 * sin(uTime * 0.31), 0.34 + 0.12 * cos(uTime * 0.23));
  vec2 second = vec2(0.58 * uAspect + 0.1 * cos(uTime * 0.27), -0.38 + 0.12 * sin(uTime * 0.19));
  vec2 sum = contribution(point, first, wavenumber, time)
    + contribution(point, second, wavenumber, time)
    + 1.25 * contribution(point, uPointer, wavenumber, time);

  float power = dot(sum, sum);
  float intensity = 1.0 - exp(-power * 0.75);
  float phase = atan(sum.y, sum.x);
  float crest = 0.5 + 0.5 * cos(phase);
  float vignette = smoothstep(1.9, 0.35, length(point * vec2(0.62, 1.0)));
  vec3 color = uBase;

  color += uColorA * intensity * (0.1 + 0.9 * pow(crest, 5.0)) * 0.8;
  color += uColorB * pow(intensity, 3.0) * pow(1.0 - crest, 3.0) * 0.36;

  gl_FragColor = vec4(color * vignette, 1.0);
  #include <colorspace_fragment>
}
`;
