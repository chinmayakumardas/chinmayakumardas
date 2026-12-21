import type { DitherEffect } from "./shader";
import { fragmentSource, vertexSource } from "./shader";

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  gl.deleteShader(shader);
  return null;
}

export function createRenderer(canvas: HTMLCanvasElement, effect: DitherEffect) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource(effect));
  const program = gl.createProgram();
  const triangle = gl.createBuffer();

  const dispose = () => {
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    gl.deleteProgram(program);
    gl.deleteBuffer(triangle);
  };

  if (!vertex || !fragment || !program || !triangle) {
    dispose();
    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, triangle);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(position);
  const uniform = {
    resolution: gl.getUniformLocation(program, "resolution"),
    pointer: gl.getUniformLocation(program, "pointer"),
    hover: gl.getUniformLocation(program, "hover"),
    progress: gl.getUniformLocation(program, "progress"),
    gradient: gl.getUniformLocation(program, "gradientStrength"),
    clock: gl.getUniformLocation(program, "clock"),
    reveal: gl.getUniformLocation(program, "revealProgress"),
    palette: gl.getUniformLocation(program, "palette[0]"),
  };

  return {
    resize(width: number, height: number) {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uniform.resolution, width, height);
    },
    draw(x: number, y: number, hover: number, progress: number, gradient: number, seconds: number, reveal: number, palette: Float32Array) {
      gl.uniform2f(uniform.pointer, x, y);
      gl.uniform1f(uniform.hover, hover);
      gl.uniform1f(uniform.progress, progress);
      gl.uniform1f(uniform.gradient, gradient);
      gl.uniform1f(uniform.clock, seconds);
      gl.uniform1f(uniform.reveal, reveal);
      gl.uniform3fv(uniform.palette, palette);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose,
  };
}
