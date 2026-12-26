import { Euler, Matrix4 } from "three";
import { fragmentShader, vertexShader } from "./studioShaders";

// A single static Three.js BufferGeometry needs just one indexed draw.
// Upload once and send only the rotation matrix on each animation frame.
export function metalRenderer(gl, geometry) {
  const program = gl.createProgram();
  const buffers = [];
  const angles = new Euler();
  const rotation = new Matrix4();

  function dispose() {
    buffers.forEach(buffer => gl.deleteBuffer(buffer));
    gl.deleteProgram(program);
  }

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }

  function upload(target, array) {
    const buffer = gl.createBuffer();
    buffers.push(buffer);
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, array, gl.STATIC_DRAW);
  }

  compile(gl.VERTEX_SHADER, vertexShader);
  compile(gl.FRAGMENT_SHADER, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    throw new Error("Metal shader unavailable");
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  for (const [name, attribute] of Object.entries(geometry.attributes)) {
    upload(gl.ARRAY_BUFFER, attribute.array);
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, attribute.itemSize, gl.FLOAT, false, 0, 0);
  }
  upload(gl.ELEMENT_ARRAY_BUFFER, geometry.index.array);
  const type = geometry.index.array instanceof Uint16Array ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT;
  const matrix = gl.getUniformLocation(program, "rotation");
  return {
    draw(x, y, z) {
      rotation.makeRotationFromEuler(angles.set(x, y, z));
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(matrix, false, rotation.elements);
      gl.drawElements(gl.TRIANGLES, geometry.index.count, type, 0);
    },
    dispose,
  };
}
