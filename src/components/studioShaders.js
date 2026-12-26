// Analytic strip lights keep the chrome reflections sharp without an HDR map.
export const vertexShader = `
  precision highp float;
  attribute vec3 position;
  attribute vec3 normal;
  attribute float shade;
  uniform mat4 rotation;
  varying vec3 vNormal;
  varying float vShade;
  void main() {
    vNormal = mat3(rotation) * normal;
    vShade = shade;
    gl_Position = rotation * vec4(position, 1.);
    gl_Position.xyz /= vec3(4.1, 4.1, -10.);
  }
`;

export const fragmentShader = `
  precision highp float;
  varying vec3 vNormal;
  varying float vShade;
  float strip(float x, float width, float blur) {
    return 1. - smoothstep(width, width + blur, abs(x));
  }
  void main() {
    vec3 n = normalize(vNormal);
    vec3 r = reflect(vec3(0.,0.,-1.), n);
    float a = r.y - .26 * r.x;
    float b = r.x + .27 * r.z;
    float key = strip(a-.62,.14,.21);
    float fill = strip(b+.62,.09,.24) * (.54 + .45*r.y);
    float highlight = strip(a+.55,.015,.06) + strip(b-.8,.01,.075);
    float rim = pow(1. - abs(n.z), 3.);
    vec3 color = vec3(.12,.13,.14) + vec3(.22,.225,.24) * (.55 + .45*r.y);
    color += vec3(.85,.855,.86) * key + fill + highlight * .86 + rim * .55;
    color += vec3(.48,.78,.12) * strip(r.y+.88,.03,.14) * smoothstep(-.3,.8,r.x);
    color *= vShade;
    color += .048 * (fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453) - .5);
    gl_FragColor = vec4(color, 1.);
  }
`;
