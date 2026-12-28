'use client'

// Small dependency-free WebGL scenes. Everything here is decorative: each canvas is
// aria-hidden, pauses off screen, and leaves the page intact if WebGL is unavailable.
import { useEffect, useRef, type RefObject } from 'react'

type Frame = { time: number; delta: number; width: number; height: number }
type Draw = (frame: Frame) => void
type Setup = (gl: WebGLRenderingContext, canvas: HTMLCanvasElement) => { draw: Draw; dispose?: () => void } | null

function createProgram(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram()!
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  return program
}

function bindAttribute(gl: WebGLRenderingContext, program: WebGLProgram, buffer: WebGLBuffer, name: string, size: number) {
  const location = gl.getAttribLocation(program, name)
  if (location < 0) return
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.enableVertexAttribArray(location)
  gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0)
}

function useScene(canvasRef: RefObject<HTMLCanvasElement | null>, setup: Setup) {
  const setupRef = useRef(setup)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true })
    if (!canvas || !gl) return
    const scene = setupRef.current(gl, canvas)
    if (!scene) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = 0
    let time = 0
    let onScreen = false
    let quality = 1
    let retired = false
    let sampled = 0
    let samples = 0

    const render = (now: number) => {
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      time += delta
      // On slow devices, first lower the resolution, then keep the scene as a still image.
      if (delta) { sampled += delta; samples++ }
      if (samples === 60) {
        if (sampled / samples > 0.036) {
          if (quality === 1) quality = 0.6
          else retired = true
        }
        sampled = samples = 0
      }
      if (retired) {
        frame = 0
        return
      }
      const ratio = Math.min(window.devicePixelRatio || 1, 2) * quality
      const width = Math.round(canvas.clientWidth * ratio)
      const height = Math.round(canvas.clientHeight * ratio)
      if (width && height) {
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width
          canvas.height = height
        }
        gl.viewport(0, 0, width, height)
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        scene.draw({ time, delta, width, height })
        canvas.dataset.ready = 'true'
      }
      // With reduced motion the scene is drawn once, as a still image.
      frame = onScreen && !document.hidden && !motion.matches ? requestAnimationFrame(render) : 0
    }
    const wake = () => {
      if (frame || retired || !onScreen || document.hidden) return
      last = 0
      frame = requestAnimationFrame(render)
    }
    const handleLost = (event: Event) => {
      event.preventDefault()
      cancelAnimationFrame(frame)
      onScreen = false
      delete canvas.dataset.ready
    }

    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; wake() })
    observer.observe(canvas)
    document.addEventListener('visibilitychange', wake)
    window.addEventListener('resize', wake)
    motion.addEventListener('change', wake)
    canvas.addEventListener('webglcontextlost', handleLost)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', wake)
      window.removeEventListener('resize', wake)
      motion.removeEventListener('change', wake)
      canvas.removeEventListener('webglcontextlost', handleLost)
      scene.dispose?.()
    }
  }, [canvasRef])
}

const POINT_FRAGMENT = `
precision mediump float;
varying vec3 vColor; varying float vAlpha;
void main() {
  float a = smoothstep(.5, .08, length(gl_PointCoord - .5)) * vAlpha;
  gl_FragColor = vec4(vColor * a, a * .6);
}`

/* ---------- Hero: dust drifting out of the portal ---------- */

export function PortalDust() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useScene(canvasRef, (gl, canvas) => {
    const program = createProgram(gl, `
      attribute vec4 aSeed;
      uniform float uTime, uAspect, uPixel; uniform vec2 uPointer, uOrigin;
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float life = fract(aSeed.w + uTime * (.025 + aSeed.z * .035));
        float depth = mix(5., .55, life);
        float angle = aSeed.x * 6.2832 + life * .7;
        vec2 p = vec2(cos(angle), sin(angle)) * (.12 + aSeed.y * 1.5) / depth;
        p += uPointer * (.12 / depth);
        gl_Position = vec4(uOrigin + p * vec2(1. / uAspect, 1.) * 1.5, 0., 1.);
        gl_PointSize = min((1.3 + aSeed.z * 2.6) / depth * 2.2, 7.) * uPixel;
        vColor = mix(vec3(.62, .71, 1.), vec3(.72, .55, 1.), aSeed.z);
        vAlpha = smoothstep(0., .18, life) * smoothstep(1., .7, life) * .75;
      }`, POINT_FRAGMENT)
    if (!program) return null
    const count = 260
    const buffer = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: count * 4 }, Math.random), gl.STATIC_DRAW)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const target = [0, 0]
    const pointer = [0, 0]
    const move = (event: globalThis.PointerEvent) => {
      target[0] = (event.clientX / window.innerWidth) * -2 + 1
      target[1] = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })

    return {
      draw({ time, delta, width, height }) {
        pointer.forEach((value, i) => { pointer[i] = value + (target[i] - value) * Math.min(1, delta * 4) })
        gl.useProgram(program)
        bindAttribute(gl, program, buffer, 'aSeed', 4)
        gl.uniform1f(gl.getUniformLocation(program, 'uTime'), time + 20)
        gl.uniform1f(gl.getUniformLocation(program, 'uAspect'), width / height)
        gl.uniform1f(gl.getUniformLocation(program, 'uPixel'), width / canvas.clientWidth)
        gl.uniform2f(gl.getUniformLocation(program, 'uPointer'), pointer[0], pointer[1])
        gl.uniform2f(gl.getUniformLocation(program, 'uOrigin'), 0.46, 0.06)
        gl.drawArrays(gl.POINTS, 0, count)
      },
      dispose: () => window.removeEventListener('pointermove', move),
    }
  })

  return <canvas ref={canvasRef} className="fx-portal-dust" aria-hidden="true" />
}

/* ---------- About: particles that take the shape of each role ---------- */

const PARTICLES = 2800

function sampleShapes() {
  const jitter = (amount: number) => (Math.random() - 0.5) * amount
  const line = (points: number[][], thickness: number, depth: number) => {
    const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
    let distance = Math.random() * lengths.reduce((a, b) => a + b, 0)
    let i = 0
    while (i < lengths.length - 1 && distance > lengths[i]) distance -= lengths[i++]
    const t = distance / lengths[i]
    return [
      points[i][0] + (points[i + 1][0] - points[i][0]) * t + jitter(thickness),
      points[i][1] + (points[i + 1][1] - points[i][1]) * t + jitter(thickness),
      (Math.random() < 0.5 ? -1 : 1) * depth + jitter(0.03),
    ]
  }

  // Developer: </>
  const code = () => {
    const pick = Math.random()
    if (pick < 0.37) return line([[-0.5, 0.52], [-1, 0], [-0.5, -0.52]], 0.09, 0.13)
    if (pick < 0.74) return line([[0.5, 0.52], [1, 0], [0.5, -0.52]], 0.09, 0.13)
    return line([[0.2, 0.68], [-0.2, -0.68]], 0.09, 0.13)
  }

  // Entrepreneur: a light bulb
  const bulb = () => {
    const pick = Math.random()
    const angle = Math.random() * Math.PI * 2
    if (pick < 0.62) {
      const y = 1 - Math.random() * 1.72
      const r = Math.sqrt(1 - y * y) * 0.68
      return [Math.cos(angle) * r, y * 0.68 + 0.3, Math.sin(angle) * r]
    }
    if (pick < 0.88) {
      const turns = Math.random() * 4
      return [Math.cos(turns * 6.283) * 0.3, -0.32 - turns * 0.12 + jitter(0.03), Math.sin(turns * 6.283) * 0.3]
    }
    return line([[-0.16, -0.2], [-0.2, 0.22], [-0.07, 0.06], [0, 0.26], [0.07, 0.06], [0.2, 0.22], [0.16, -0.2]], 0.025, 0.01)
  }

  // Explorer: a globe with an orbit
  const globe = () => {
    const pick = Math.random()
    const angle = Math.random() * Math.PI * 2
    if (pick < 0.2) {
      const r = 1.08 + jitter(0.04)
      return [Math.cos(angle) * r, Math.sin(angle) * r * 0.36, Math.sin(angle) * r * 0.93]
    }
    let lat = (Math.random() - 0.5) * Math.PI
    let lon = angle
    if (pick < 0.6) lat = Math.round(lat / 0.45) * 0.45
    else lon = Math.round(lon / (Math.PI / 6)) * (Math.PI / 6)
    return [Math.cos(lat) * Math.cos(lon) * 0.76, Math.sin(lat) * 0.76, Math.cos(lat) * Math.sin(lon) * 0.76]
  }

  return [code, bulb, globe].map((sample) => {
    const data = new Float32Array(PARTICLES * 3)
    for (let i = 0; i < PARTICLES; i++) data.set(sample(), i * 3)
    return data
  })
}

export function RoleConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useScene(canvasRef, (gl, canvas) => {
    const program = createProgram(gl, `
      attribute vec3 aFrom, aTo; attribute vec4 aSeed;
      uniform float uTime, uMix, uAspect, uPixel; uniform vec2 uTurn, uPointer;
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float m = smoothstep(0., 1., clamp(uMix * 1.5 - aSeed.w * .5, 0., 1.));
        vec3 p = mix(aFrom, aTo, m);
        p += (aSeed.xyz - .5) * sin(m * 3.1416) * 1.1;
        p += sin(uTime * (.5 + aSeed.xyz) + aSeed.w * 6.28) * .012;
        float c = cos(uTurn.x), s = sin(uTurn.x);
        p.xz = mat2(c, -s, s, c) * p.xz;
        c = cos(uTurn.y); s = sin(uTurn.y);
        p.yz = mat2(c, s, -s, c) * p.yz;
        float w = 3.4 - p.z;
        vec2 q = p.xy * 2.55 / w;
        vec2 away = q - uPointer;
        q += normalize(away + .0001) * .16 * exp(-dot(away, away) * 16.);
        gl_Position = vec4(q.x / uAspect, q.y, 0., 1.);
        float near = smoothstep(-1.1, 1.1, p.z);
        gl_PointSize = (1.1 + aSeed.x * 1.3 + near * 1.2) * uPixel;
        vColor = mix(vec3(.42, .52, 1.), vec3(.76, .66, 1.), clamp(p.x * .5 + .5, 0., 1.));
        vAlpha = .22 + near * .6;
      }`, POINT_FRAGMENT)
    if (!program) return null

    const shapes = sampleShapes()
    const shapeBuffers = shapes.map((data) => {
      const buffer = gl.createBuffer()!
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
      return buffer
    })
    const seeds = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, seeds)
    gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: PARTICLES * 4 }, Math.random), gl.STATIC_DRAW)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    let from = 0
    let to = 0
    let mix = 1
    let held = 0
    let requested: number | null = null
    const target = [0, 0, 9, 9]
    const eased = [0, 0, 9, 9]
    const section = canvas.closest('section')!
    const heading = section.querySelector('h2')

    const move = (event: globalThis.PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      const x = ((event.clientX - box.left) / box.width) * 2 - 1
      const y = 1 - ((event.clientY - box.top) / box.height) * 2
      target[0] = Math.max(-1, Math.min(1, x * 0.3))
      target[1] = Math.max(-1, Math.min(1, y * 0.3))
      target[2] = x * (box.width / box.height)
      target[3] = y
      // Pointing at one of the three heading lines calls up its shape.
      const lines = heading?.getBoundingClientRect()
      const inside = lines && event.clientX > lines.left && event.clientX < lines.right && event.clientY > lines.top && event.clientY < lines.bottom
      requested = inside ? Math.min(2, Math.floor(((event.clientY - lines.top) / lines.height) * 3)) : null
    }
    const leave = () => { target.splice(0, 4, 0, 0, 9, 9); requested = null }
    section.addEventListener('pointermove', move, { passive: true })
    section.addEventListener('pointerleave', leave)

    return {
      draw({ time, delta, width, height }) {
        mix = Math.min(1, mix + delta / 1.5)
        held = mix === 1 ? held + delta : 0
        const next = requested ?? (held > 4 ? (to + 1) % 3 : to)
        if (mix === 1 && next !== to) {
          from = to
          to = next
          mix = 0
        }
        eased.forEach((value, i) => { eased[i] = value + (target[i] - value) * Math.min(1, delta * 5) })

        gl.useProgram(program)
        bindAttribute(gl, program, shapeBuffers[from], 'aFrom', 3)
        bindAttribute(gl, program, shapeBuffers[to], 'aTo', 3)
        bindAttribute(gl, program, seeds, 'aSeed', 4)
        gl.uniform1f(gl.getUniformLocation(program, 'uTime'), time)
        gl.uniform1f(gl.getUniformLocation(program, 'uMix'), mix)
        gl.uniform1f(gl.getUniformLocation(program, 'uAspect'), width / height)
        gl.uniform1f(gl.getUniformLocation(program, 'uPixel'), width / canvas.clientWidth)
        gl.uniform2f(gl.getUniformLocation(program, 'uTurn'), Math.sin(time * 0.45) * 0.55 + eased[0] * 0.6, 0.12 - eased[1] * 0.4)
        gl.uniform2f(gl.getUniformLocation(program, 'uPointer'), eased[2], eased[3])
        gl.drawArrays(gl.POINTS, 0, PARTICLES)
      },
      dispose() {
        section.removeEventListener('pointermove', move)
        section.removeEventListener('pointerleave', leave)
      },
    }
  })

  return <canvas ref={canvasRef} className="fx-constellation" aria-hidden="true" />
}

/* ---------- Contact: a ringed planet you can spin ---------- */

export function SpinningPlanet() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useScene(canvasRef, (gl, canvas) => {
    const program = createProgram(gl, 'attribute vec2 aPosition; varying vec2 vUv; void main() { vUv = aPosition; gl_Position = vec4(aPosition, 0., 1.); }', `
      precision highp float;
      varying vec2 vUv; uniform vec2 uTurn; uniform float uPixel;
      float hash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float noise(vec3 x) {
        vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
        return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
      float fbm(vec3 p) { float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 7.; a *= .5; } return v; }
      vec3 turn(vec3 p) {
        float c = cos(uTurn.y), s = sin(uTurn.y); p.yz = mat2(c, -s, s, c) * p.yz;
        c = cos(uTurn.x); s = sin(uTurn.x); p.xz = mat2(c, -s, s, c) * p.xz; return p;
      }
      void main() {
        vec2 uv = vUv * 2.12;
        float d = length(uv);
        vec3 light = normalize(vec3(-.62, .58, .56));
        vec4 color = vec4(0.);
        float z = -9.;
        float glow = exp(-max(d - 1., 0.) * 5.5) * (.35 + .65 * max(0., dot(normalize(vec3(uv, .25)), light)));
        color = vec4(vec3(.36, .47, 1.) * glow * .55, glow * .3) * smoothstep(2.1, 1.5, d);
        if (d < 1.) {
          z = sqrt(1. - d * d);
          vec3 n = vec3(uv, z), p = turn(n);
          float land = fbm(p * 2.3 + fbm(p * 3.1) * .9);
          float shade = max(0., dot(n, light));
          vec3 base = mix(vec3(.05, .09, .24), vec3(.36, .46, .86), smoothstep(.36, .7, land));
          base = mix(base, vec3(.86, .9, 1.), smoothstep(.6, .82, fbm(p * 3.6 + 11.)) * .75);
          float cities = smoothstep(.62, .95, noise(p * 30.)) * smoothstep(.45, .62, land) * smoothstep(.2, 0., shade) * smoothstep(.1, .5, z);
          vec3 c = base * (shade * 1.25 + .035) + vec3(.62, .5, 1.) * cities * .9;
          c += vec3(.42, .54, 1.) * pow(1. - z, 2.6) * (.18 + shade * 1.1);
          float edge = smoothstep(1., 1. - .03 / uPixel, d);
          color = mix(color, vec4(c, 1.), edge);
        }
        vec3 axis = normalize(vec3(-.42, .8, .34 + clamp(uTurn.y * .25, -.2, .2)));
        vec3 r = vec3(uv, -dot(axis.xy, uv) / axis.z);
        float rr = length(r);
        if (rr > 1.3 && rr < 1.98 && (d > 1. || r.z > 0.)) {
          float bands = .3 + .7 * noise(vec3(rr * 26., 0., 0.));
          float a = bands * smoothstep(1.3, 1.36, rr) * smoothstep(1.98, 1.88, rr) * (1. - .8 * smoothstep(.02, .0, abs(rr - 1.7)));
          float along = dot(r, light);
          float shadow = along < 0. ? smoothstep(.92, 1.06, length(r - light * along)) : 1.;
          a *= .5;
          vec3 c = mix(vec3(.55, .62, 1.), vec3(.82, .74, 1.), bands) * (.12 + .88 * shadow);
          color = vec4(c * a + color.rgb * (1. - a), a + color.a * (1. - a));
        }
        gl_FragColor = color;
      }`)
    if (!program) return null
    const quad = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)

    const turn = [0.6, 0.25]
    const speed = [0.1, 0]
    let grabbed: number[] | null = null
    const down = (event: globalThis.PointerEvent) => {
      if (event.button) return
      grabbed = [event.clientX, event.clientY]
      canvas.setPointerCapture(event.pointerId)
    }
    const move = (event: globalThis.PointerEvent) => {
      if (!grabbed) return
      const scale = 5 / canvas.clientWidth
      const dx = (event.clientX - grabbed[0]) * scale
      const dy = (event.clientY - grabbed[1]) * scale
      grabbed = [event.clientX, event.clientY]
      turn[0] += dx
      turn[1] = Math.max(-0.9, Math.min(0.9, turn[1] + dy))
      speed[0] = dx * 40
    }
    const up = () => { grabbed = null }
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)

    return {
      draw({ delta, width }) {
        if (!grabbed) {
          // A flick keeps spinning, then settles back to the idle rotation.
          speed[0] += (0.1 - speed[0]) * Math.min(1, delta * 1.4)
          turn[0] += speed[0] * delta
          turn[1] += (0.25 - turn[1]) * Math.min(1, delta * 0.6)
        }
        gl.useProgram(program)
        bindAttribute(gl, program, quad, 'aPosition', 2)
        gl.uniform2f(gl.getUniformLocation(program, 'uTurn'), turn[0], turn[1])
        gl.uniform1f(gl.getUniformLocation(program, 'uPixel'), width / 500)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      },
      dispose() {
        canvas.removeEventListener('pointerdown', down)
        canvas.removeEventListener('pointermove', move)
        canvas.removeEventListener('pointerup', up)
        canvas.removeEventListener('pointercancel', up)
      },
    }
  })

  return <canvas ref={canvasRef} className="fx-planet" aria-hidden="true" />
}
