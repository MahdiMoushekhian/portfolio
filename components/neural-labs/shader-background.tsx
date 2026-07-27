'use client'

import { useEffect, useRef } from 'react'

const VERTEX_SHADER = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`

const FRAGMENT_SHADER = `precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.y, u_resolution.x);
    vec2 mouse = (u_mouse - 0.5 * u_resolution.xy) / min(u_resolution.y, u_resolution.x);

    vec3 color = vec3(0.04, 0.05, 0.06); // Dark base

    // Neural-like connections and nodes
    float finalMask = 0.0;
    for(float i=0; i<40.0; i++) {
        float h = hash(vec2(i, 1.23));
        vec2 p = vec2(sin(u_time * 0.2 + h * 6.28), cos(u_time * 0.15 + h * 6.28)) * 0.8;

        // Mouse attraction
        float distToMouse = length(mouse - p);
        p += (mouse - p) * (1.0 / (1.0 + distToMouse * 5.0)) * 0.2;

        float d = length(uv - p);
        float m = smoothstep(0.02, 0.0, d);
        finalMask += m * (0.5 + 0.5 * sin(u_time + h * 10.0));

        // Connections
        for(float j=0; j<5.0; j++) {
            float hj = hash(vec2(i, j));
            if(hj > 0.8) {
                vec2 p2 = vec2(sin(u_time * 0.2 + hj * 100.0), cos(u_time * 0.15 + hj * 100.0)) * 0.8;
                // Simple line drawing logic
                vec2 pa = uv - p, ba = p2 - p;
                float h_line = clamp(dot(pa, ba)/dot(ba, ba), 0.0, 1.0);
                float d_line = length(pa - ba*h_line);
                finalMask += smoothstep(0.002, 0.0, d_line) * 0.1 * (1.0 - distToMouse);
            }
        }
    }

    color += finalMask * vec3(0.0, 0.82, 1.0) * 0.6; // Cyber Blue glow
    color += vec3(0.1, 0.0, 0.2) * (1.0 - length(uv)); // Subtle purple vignette

    gl_FragColor = vec4(color, 1.0);
}`

export function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    function syncSize() {
      if (!canvas) return
      const w = canvas.clientWidth || 1280
      const h = canvas.clientHeight || 720
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
    }

    let resizeObserver: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncSize)
      resizeObserver.observe(canvas)
    }
    syncSize()

    const gl = (canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null
    if (!gl) {
      resizeObserver?.disconnect()
      return
    }

    function compileShader(type: number, source: string) {
      const shader = gl!.createShader(type)!
      gl!.shaderSource(shader, source)
      gl!.compileShader(shader)
      return shader
    }

    const program = gl.createProgram()!
    gl.attachShader(program, compileShader(gl.VERTEX_SHADER, VERTEX_SHADER))
    gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER))
    gl.linkProgram(program)
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    )
    const positionLocation = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(positionLocation)
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'u_time')
    const uResolution = gl.getUniformLocation(program, 'u_resolution')
    const uMouse = gl.getUniformLocation(program, 'u_mouse')

    const mouse = { x: canvas.width / 2, y: canvas.height / 2 }
    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width
        const ny = 1.0 - (event.clientY - rect.top) / rect.height
        mouse.x = nx * canvas.width
        mouse.y = ny * canvas.height
      }
    }
    window.addEventListener('mousemove', handleMouseMove)

    let rafId = 0
    function render(t: number) {
      if (!gl || !canvas) return
      if (typeof ResizeObserver === 'undefined') syncSize()
      gl.viewport(0, 0, canvas.width, canvas.height)
      if (uTime) gl.uniform1f(uTime, t * 0.001)
      if (uResolution) gl.uniform2f(uResolution, canvas.width, canvas.height)
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      rafId = requestAnimationFrame(render)
    }
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div className="fixed inset-0 w-full h-full -z-20">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  )
}
