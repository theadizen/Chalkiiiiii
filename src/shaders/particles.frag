#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying float v_luma;
varying float v_alpha;
varying float v_edge;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) {
    discard;
  }

  // Crisp core with delicate falloff for fine computational dust
  float falloff = exp(-r2 * 2.8);
  float alpha = falloff * v_alpha;

  if (alpha < 0.008) {
    discard;
  }

  // Monochrome / near-black-and-white palette with faintest silver-warm undertone
  vec3 shadowTone = vec3(0.44, 0.44, 0.46);
  vec3 highlightTone = vec3(0.95, 0.935, 0.915);
  vec3 monoColor = mix(shadowTone, highlightTone, clamp(v_luma + v_edge * 0.12, 0.0, 1.0));

  gl_FragColor = vec4(monoColor, alpha);
}
