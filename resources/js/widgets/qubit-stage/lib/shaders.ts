// Scene backdrop: drawn first, does not touch depth.
export const BACKDROP_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform vec3 uBase;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec2 uCenter;

void main() {
  vec2 point = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.0;
  vec3 color = uBase;
  float glow = smoothstep(1.7, 0.0, length(point - uCenter));
  vec2 drift = uCenter + vec2(0.9 * sin(uTime * 0.21), 0.6 * cos(uTime * 0.17));

  color += vec3(0.03, 0.08, 0.2) * glow * glow;
  color += uColorA * 0.035 * smoothstep(0.9, 0.0, length(point - uCenter));
  color += uColorB * 0.05 * exp(-1.6 * dot(point - drift, point - drift));

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;

export const SHELL_VERTEX = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;

void main() {
  vec4 world = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}
`;

// Sphere shell: glows at the rim (Fresnel); in glass mode the rim is iridescent.
export const SHELL_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vNormal;
varying vec3 vView;
uniform float uStrength;
uniform vec3 uColorA;

void main() {
  float facing = clamp(abs(dot(normalize(vNormal), normalize(vView))), 0.0, 1.0);
  float rim = pow(1.0 - facing, 2.6);
  vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (rim * 0.9 + vNormal.y * 0.2 + vec3(0.0, 0.33, 0.67)));
  vec3 color = mix(uColorA, rainbow, 0.55 * rim);

  gl_FragColor = vec4(color * (rim + 0.04) * uStrength, 1.0);
  #include <colorspace_fragment>
}
`;
