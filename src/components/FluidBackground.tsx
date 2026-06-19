import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const vertexShader = `
  void main() {
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;

  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_drag;
  uniform vec2 u_offset;

  vec2 hash2(vec2 p) {
    p = fract(p * vec2(443.897, 441.423));
    p += dot(p, p + 19.19);
    return fract(vec2(p.x * p.y, p.x + p.y));
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = hash2(i).x;
    float b = hash2(i + vec2(1.0, 0.0)).x;
    float c = hash2(i + vec2(0.0, 1.0)).x;
    float d = hash2(i + vec2(1.0, 1.0)).x;

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float sum = 0.0;
    float amp = 1.0;
    float freq = 1.0;
    for (int i = 0; i < 5; i++) {
      sum += amp * noise(p * freq);
      freq *= 2.03;
      amp *= 0.49;
    }
    return sum;
  }

  float fluidDistort(vec2 p, float t) {
    vec2 q = vec2(0.0);
    q.x = fbm(p + t * 0.3);
    q.y = fbm(p + vec2(1.0));

    vec2 r = vec2(0.0);
    r.x = fbm(p + 1.0 * q + vec2(1.7, 9.2) + 0.15 * t);
    r.y = fbm(p + 1.0 * q + vec2(8.3, 2.8) + 0.126 * t);

    return fbm(p + r);
  }

  vec3 gradientColor(float val) {
    vec3 col = mix(vec3(0.012, 0.027, 0.086), vec3(0.0, 0.467, 0.714), smoothstep(0.0, 0.35, val));
    col = mix(col, vec3(0.0, 0.706, 0.847), smoothstep(0.35, 0.7, val));
    col = mix(col, vec3(0.282, 0.792, 0.894), smoothstep(0.6, 0.9, val));
    return col;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;

    float dragDist = length(u_drag);
    float dragDistClamped = clamp(dragDist, 0.0, 1.0);
    uv += u_offset * 0.03 * (1.0 - dragDistClamped);
    uv += u_drag * 0.02 * dragDistClamped;

    vec2 t = vec2(u_time * 0.05, u_time * 0.08);
    uv += t;

    float fluidVal = fluidDistort(uv, 0.0);
    vec3 color = gradientColor(fluidVal);
    color *= 0.8;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function FluidBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const uniformsRef = useRef({
    u_time: { value: 0.0 },
    u_resolution: { value: new THREE.Vector2(1, 1) },
    u_drag: { value: new THREE.Vector2(0, 0) },
    u_offset: { value: new THREE.Vector2(0, 0) },
  });
  const mouseRef = useRef({ x: 0, y: 0, prevX: 0, prevY: 0, velocityX: 0, velocityY: 0 });
  const rafRef = useRef<number>(0);
  const mousePendingRef = useRef(false);
  const resizeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = uniformsRef.current;
    uniforms.u_resolution.value.set(container.offsetWidth, container.offsetHeight);

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleMouseMove = (e: MouseEvent) => {
      if (mousePendingRef.current) return;
      mousePendingRef.current = true;
      requestAnimationFrame(() => {
        mousePendingRef.current = false;
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        mouseRef.current.prevX = mouseRef.current.x;
        mouseRef.current.prevY = mouseRef.current.y;
        mouseRef.current.x = x;
        mouseRef.current.y = y;
        mouseRef.current.velocityX = mouseRef.current.x - mouseRef.current.prevX;
        mouseRef.current.velocityY = mouseRef.current.y - mouseRef.current.prevY;
        uniforms.u_offset.value.x += mouseRef.current.velocityX * 0.5;
        uniforms.u_offset.value.y += mouseRef.current.velocityY * 0.5;
      });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        if (mousePendingRef.current) return;
        mousePendingRef.current = true;
        const touch = e.touches[0];
        requestAnimationFrame(() => {
          mousePendingRef.current = false;
          const rect = container.getBoundingClientRect();
          const x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
          const y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
          mouseRef.current.prevX = mouseRef.current.x;
          mouseRef.current.prevY = mouseRef.current.y;
          mouseRef.current.x = x;
          mouseRef.current.y = y;
          mouseRef.current.velocityX = mouseRef.current.x - mouseRef.current.prevX;
          mouseRef.current.velocityY = mouseRef.current.y - mouseRef.current.prevY;
          uniforms.u_offset.value.x += mouseRef.current.velocityX * 0.5;
          uniforms.u_offset.value.y += mouseRef.current.velocityY * 0.5;
        });
      }
    };

    const handleResize = () => {
      if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
      resizeTimerRef.current = setTimeout(() => {
        const w = container.offsetWidth;
        const h = container.offsetHeight;
        renderer.setSize(w, h);
        uniforms.u_resolution.value.set(w, h);
      }, 100);
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      uniforms.u_time.value = performance.now() * 0.001;

      // Smooth velocity
      mouseRef.current.velocityX *= 0.95;
      mouseRef.current.velocityY *= 0.95;
      uniforms.u_drag.value.set(mouseRef.current.velocityX, mouseRef.current.velocityY);

      // Decay offset
      uniforms.u_offset.value.x *= 0.95;
      uniforms.u_offset.value.y *= 0.95;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
