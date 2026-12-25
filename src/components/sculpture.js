import {
  BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Mesh,
  OrthographicCamera, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from "three";
import { fragmentShader, vertexShader } from "./studioShaders";

const tau = 2 * Math.PI;

// Sweep a rounded, bevelled metal band around a trefoil. Group the rings in
// one mesh so the entire sculpture, including the grooves, takes one draw.
function makeKnot() {
  const bands = 152;
  const sides = 52;
  const curve = new CatmullRomCurve3(Array.from({ length: 240 }, (_, i) => {
    const t = tau * i / 240;
    return new Vector3(Math.sin(t) + 2 * Math.sin(2*t), Math.cos(t) - 2 * Math.cos(2*t), -1.15 * Math.sin(3*t));
  }), true);
  const { normals, binormals } = curve.computeFrenetFrames(bands, true);
  const spine = curve.getSpacedPoints(bands);
  const positions = [], shades = [], indices = [];
  // Distance along the band, bevel radius, reflected light in the recess.
  const profile = [[0,.75,.12],[.08,.77,.24],[.13,.965,.62],[.2,1,1],[.8,1,1],[.87,.965,.62],[.92,.77,.24]];
  const rows = bands * profile.length;
  const point = new Vector3(), n = new Vector3(), b = new Vector3();
  for (let i = 0; i < bands; i++) {
    const ring = [];
    for (let j = 0; j < sides; j++) {
      const a = tau * j / sides;
      const x = Math.cos(a), y = Math.sin(a);
      const scale = .775 / Math.pow(x ** 4 + y ** 4, .25);
      const twist = tau * i / bands;
      const u = scale * Math.cos(a + twist), v = scale * Math.sin(a + twist);
      point.copy(spine[i]).addScaledVector(normals[i], u).addScaledVector(binormals[i], v);
      // Bake contact shadows between neighbouring loops into the vertices.
      let distance = 9;
      for (let k = 0; k < bands; k += 2) {
        const d = Math.abs(k - i);
        if (d > 12 && d < bands - 12) distance = Math.min(distance, point.distanceToSquared(spine[k]));
      }
      ring.push([u, v, Math.min(1, .13 + .17 * distance)]);
    }
    for (const [t, radius, shade] of profile) {
      n.lerpVectors(normals[i], normals[i+1], t);
      b.lerpVectors(binormals[i], binormals[i+1], t);
      for (const [u, v, ao] of ring) {
        point.lerpVectors(spine[i], spine[i+1], t).addScaledVector(n, u * radius).addScaledVector(b, v * radius);
        positions.push(point.x, point.y, point.z);
        shades.push(shade * ao);
      }
    }
  }
  for (let i = 0; i < rows; i++) {
    const next = (i + 1) % rows;
    for (let j = 0; j < sides; j++) {
      const k = (j + 1) % sides;
      const a = i * sides + j, b = i * sides + k, c = next * sides + j, d = next * sides + k;
      indices.push(a,b,c, b,d,c);
    }
  }
  const shape = new BufferGeometry();
  shape.setAttribute("position", new Float32BufferAttribute(positions, 3));
  shape.setAttribute("shade", new Float32BufferAttribute(shades, 1));
  shape.setIndex(indices);
  shape.computeVertexNormals();
  return shape;
}

export function createSculpture(root, canvas, context) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const camera = new OrthographicCamera(-4.1, 4.1, 4.1, -4.1, .1, 24);
  camera.position.z = 10;
  const scene = new Scene();
  const mesh = new Mesh(makeKnot(), new ShaderMaterial({ vertexShader, fragmentShader }));
  scene.add(mesh);
  root.append(canvas);

  let playing = true, visible = false, frame, previous = 0, time = 0;
  let pitch = 0, yaw = 0;
  function render() {
    mesh.rotation.set(.27 + .18 * Math.sin(time * .28) + pitch, -.22 + .23 * Math.sin(time * .2) + yaw, 1.05 + .19 * Math.sin(time * .26));
    renderer.render(scene, camera);
  }
  function tick(now) {
    const delta = Math.min(60, now - previous);
    if (delta >= 1000 / 40) {
      previous = now;
      time += delta * .001;
      pitch += (target.x - pitch) * .08;
      yaw += (target.y - yaw) * .08;
      render();
    }
    frame = requestAnimationFrame(tick);
  }
  const target = { x: 0, y: 0 };
  function move(event) {
    target.x = .25 * (event.clientY / innerHeight - .5);
    target.y = .32 * (event.clientX / innerWidth - .5);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (playing && visible && !document.hidden && !context.isContextLost()) frame = requestAnimationFrame(tick);
  }
  function resize() {
    const pixels = Math.min(1440, Math.ceil(root.clientWidth * Math.min(devicePixelRatio, 1.75)));
    renderer.setSize(pixels, pixels, false);
    render();
    root.dataset.ready = "";
  }
  const size = new ResizeObserver(resize);
  const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  const events = new AbortController();
  const options = { signal: events.signal };
  size.observe(root);
  view.observe(root);
  window.addEventListener("pointermove", move, options);
  document.addEventListener("visibilitychange", sync, options);
  canvas.addEventListener("webglcontextlost", () => { delete root.dataset.ready; sync(); }, options);
  canvas.addEventListener("webglcontextrestored", () => { resize(); sync(); }, options);
  return {
    play(value) { playing = value; sync(); },
    dispose() {
      events.abort();
      view.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      mesh.geometry.dispose();
      mesh.material.dispose();
      renderer.dispose();
      canvas.remove();
      delete root.dataset.ready;
    },
  };
}
