export type DitherEffect = "ordered" | "pixel-reveal";

export const vertexSource = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

export function fragmentSource(effect: DitherEffect) {
  return `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 resolution;
uniform vec2 pointer;
uniform float hover;
uniform float scrollTravel;
uniform float gradientStrength;
uniform float clock;
uniform float revealProgress;
uniform vec3 palette[4];

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 19.19);
  return fract((q.x + q.y) * q.z);
}

float grain(vec2 p) {
  vec2 cell = floor(p);
  vec2 s = fract(p);
  s = s * s * (3.0 - 2.0 * s);
  return mix(
    mix(hash(cell), hash(cell + vec2(1.0, 0.0)), s.x),
    mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), s.x),
    s.y
  );
}

float bayer2(vec2 p) {
  p = floor(p);
  return fract(0.5 * p.x + 0.75 * p.y * p.y);
}

float bayer4(vec2 p) {
  p = mod(p, 4.0);
  return bayer2(p) + 0.25 * bayer2(p * 0.5);
}

float revealEdge(vec2 uv, vec2 cell) {
  return clamp(uv.x * 0.6 + uv.y * 0.29 + bayer4(cell) * 0.11, 0.0, 1.0);
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 uv = (cell + 0.5) / resolution;
  vec2 p = (uv - 0.5) * vec2(resolution.x / resolution.y, 1.0);
  vec2 world = p + scrollTravel * vec2(0.462, -0.126);
  vec2 flow = vec2(clock * 0.018, 0.0);
  float weave = grain(world * 2.2 + flow) * 0.72 + grain(world * 5.7 - flow * 0.8 + 4.0) * 0.28;

  // Interleaved curved fields form an original, asymmetric cloud bank.
  float crease = world.y + 0.31 * sin(world.x * 2.1) + (weave - 0.5) * 0.62;
  float broad = (crease + 0.23) * 4.8;
  float ridge = exp(-broad * broad);
  float narrow = (crease - 0.18 + world.x * 0.19) * 6.5;
  float fold = exp(-narrow * narrow);
  float horizon = (1.0 - uv.y) * gradientStrength;
  float localLight = hover * exp(-dot(p - pointer, p - pointer) * 13.0);

  float exposure = 1.86 + horizon + (weave - 0.53) * 1.78 + ridge * 0.52
    - fold * 0.61 + localLight * 0.65;
  // Roll the lightest values off before level three so the Bayer grid stays visible.
  float tone = max(0.0, min(exposure, 2.15) + 0.51 * (1.0 - exp(-max(exposure - 2.15, 0.0) * 1.8)));
  float threshold = bayer4(cell);
  float level = min(3.0, floor(tone) + step(threshold, fract(tone)));
  ${effect === "pixel-reveal" ? "level = mix(2.0, level, step(revealEdge(uv, cell), revealProgress));" : ""}
  vec3 ink = level < 0.5 ? palette[0] : level < 1.5 ? palette[1] : level < 2.5 ? palette[2] : palette[3];
  gl_FragColor = vec4(ink, 1.0);
}
`;
}
