"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Decal } from "@react-three/drei";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import * as THREE from "three";

/**
 * Their signature shot, in 3D: the matte black BC cup held in front of the gold
 * sunburst mirror on their charcoal wall. On load the rays fan out one by one and
 * the cup rises into place; afterwards the mirror tilts with the cursor so the rays
 * catch the light.
 */

export type HeroSceneProps = { active: boolean; onReady?: () => void; still?: boolean };

const pointer = { x: 0, y: 0 };
const GOLD = "#caa04c";
const WALL = "#2b2826";

const ease = {
  outBack: (t: number) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2),
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
};
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/* ---------------- sunburst mirror ---------------- */

const RAYS = 44;

function Sunburst({ intro }: { intro: React.RefObject<number> }) {
  const rays = useRef<THREE.InstancedMesh>(null);
  const boss = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const done = useRef(false);

  // a tapered spike, base at the origin, pointing up +Y
  const rayGeo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.008, 0.045, 1, 10, 1);
    g.translate(0, 0.5, 0);
    return g;
  }, []);

  const layout = useMemo(
    () =>
      Array.from({ length: RAYS }, (_, i) => {
        const a = (i / RAYS) * Math.PI * 2;
        const long = i % 2 === 0;
        // slight irregularity, like a hand-made mirror
        const len = (long ? 1.95 : 1.4) * (1 + Math.sin(i * 12.9898) * 0.03);
        return { a, len, start: 0.52 };
      }),
    [],
  );

  useFrame((state, dt) => {
    const t = intro.current ?? 1;
    const m = rays.current;
    if (m && !done.current) {
      layout.forEach((r, i) => {
        // rays sweep out clockwise from the top
        const local = clamp01((t - (i / RAYS) * 0.55) / 0.45);
        const s = local <= 0 ? 0.0001 : ease.outBack(local);
        dummy.position.set(Math.sin(r.a) * r.start, Math.cos(r.a) * r.start, 0);
        dummy.rotation.set(0, 0, -r.a);
        dummy.scale.set(1, r.len * s, 1);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
      if (t >= 1) done.current = true;
    }
    if (boss.current) {
      const s = ease.outBack(clamp01(t / 0.35));
      boss.current.scale.setScalar(Math.max(0.0001, s));
    }
    if (tilt.current) {
      // the mirror tilts toward the cursor; metal + room reflections make the rays glint
      tilt.current.rotation.y = THREE.MathUtils.damp(tilt.current.rotation.y, pointer.x * 0.32, 2.5, dt);
      tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, pointer.y * 0.22, 2.5, dt);
      tilt.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.15) * 0.03;
    }
  });

  return (
    <group ref={tilt}>
      <instancedMesh ref={rays} args={[rayGeo, undefined, RAYS]} castShadow>
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.22} />
      </instancedMesh>
      <group ref={boss}>
        {/* domed centre with a ring around it */}
        <mesh scale={[1, 1, 0.42]}>
          <sphereGeometry args={[0.46, 48, 32]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.16} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.52, 0.035, 16, 96]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------------- the cup ---------------- */

const CUP_PROFILE: [number, number][] = [
  [0, 0], [0.5, 0], [0.58, 0.03], [0.68, 0.14], [0.76, 0.32], [0.82, 0.55], [0.855, 0.8],
  [0.87, 1.02], [0.86, 1.06], [0.83, 1.05],
  [0.815, 0.82], [0.78, 0.56], [0.71, 0.32], [0.6, 0.15], [0.42, 0.1], [0, 0.095],
];
const SAUCER_PROFILE: [number, number][] = [
  [0, 0.02], [0.55, 0.0], [0.62, 0.03], [1.15, 0.07], [1.36, 0.16], [1.4, 0.19],
  [1.36, 0.2], [1.17, 0.12], [0.68, 0.075], [0.58, 0.06], [0, 0.06],
];

function lathe(profile: [number, number][], segments = 96) {
  const g = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), segments);
  g.computeVertexNormals();
  return g;
}

/** Crema with the caramel "flower" from their own latte photos. */
function cremaTexture() {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S / 2);
  grad.addColorStop(0, "#efdcbc");
  grad.addColorStop(0.5, "#d7ad78");
  grad.addColorStop(0.85, "#9c6230");
  grad.addColorStop(1, "#5b3418");
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  // caramel rings pulled into petals
  g.save();
  g.translate(S / 2, S / 2);
  g.strokeStyle = "rgba(150,82,24,0.95)";
  g.lineCap = "round";
  for (let ring = 0; ring < 4; ring++) {
    const r = 40 + ring * 42;
    g.lineWidth = 9 - ring;
    g.beginPath();
    for (let k = 0; k <= 360; k += 2) {
      const a = (k * Math.PI) / 180;
      const petal = Math.sin(a * 8) * (6 + ring * 3);
      const rr = r + petal;
      const x = Math.cos(a) * rr;
      const y = Math.sin(a) * rr;
      if (k === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
  }
  g.restore();
  g.filter = "blur(1.2px)";
  g.drawImage(c, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function monogramTexture(fontFamily: string) {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `400 250px ${fontFamily}`;
  g.fillText("BC", S / 2, S / 2 + 10);
  g.lineCap = "round";
  g.strokeStyle = "#fff";
  g.lineWidth = 12;
  g.beginPath();
  g.moveTo(S / 2 + 95, S / 2 - 130);
  g.quadraticCurveTo(S / 2 + 20, S / 2 - 10, S / 2 - 40, S / 2 + 140);
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}

const steamVertex = /* glsl */ `
  uniform float uTime;
  uniform float uBend;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.x += uBend * uv.y * uv.y * 0.8 + sin(uTime * 0.9 + uv.y * 5.0) * 0.05 * uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const steamFragment = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uFade;
  varying vec2 vUv;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), u.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
  }
  void main() {
    float n = noise(vec2(vUv.x * 3.0 + uSeed, vUv.y * 2.4 - uTime * 0.35));
    n += 0.5 * noise(vec2(vUv.x * 7.0 - uSeed, vUv.y * 5.0 - uTime * 0.6));
    float wisp = smoothstep(0.22, 0.0, abs(vUv.x - 0.5 + (n - 0.75) * 0.35));
    float a = wisp * smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.45, vUv.y) * n;
    gl_FragColor = vec4(vec3(0.97, 0.95, 0.9), a * 0.32 * uFade);
  }
`;

function Steam({ seed, x, intro }: { seed: number; x: number; intro: React.RefObject<number> }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uBend: { value: 0 }, uSeed: { value: seed }, uFade: { value: 0 } }),
    [seed],
  );
  useFrame((_, dt) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uTime.value += dt;
    u.uBend.value = THREE.MathUtils.damp(u.uBend.value, pointer.x * 0.5, 2.5, dt);
    u.uFade.value = clamp01(((intro.current ?? 1) - 0.8) / 0.4);
  });
  return (
    <Billboard position={[x, 1.85, 0]} lockX lockZ>
      <mesh>
        <planeGeometry args={[0.85, 1.6, 1, 24]} />
        <shaderMaterial ref={mat} vertexShader={steamVertex} fragmentShader={steamFragment} uniforms={uniforms} transparent depthWrite={false} />
      </mesh>
    </Billboard>
  );
}

function Cup({ intro, onReady }: { intro: React.RefObject<number>; onReady?: () => void }) {
  const group = useRef<THREE.Group>(null);
  const cupGeo = useMemo(() => lathe(CUP_PROFILE), []);
  const saucerGeo = useMemo(() => lathe(SAUCER_PROFILE), []);
  const crema = useMemo(() => cremaTexture(), []);
  const [mono, setMono] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let alive = true;
    const family = getComputedStyle(document.documentElement).getPropertyValue("--nf-logo").trim() || "serif";
    document.fonts
      .load(`400 250px ${family}`)
      .catch(() => undefined)
      .then(() => alive && setMono(monogramTexture(family)));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (mono) onReady?.();
  }, [mono, onReady]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = intro.current ?? 1;
    // rises into place in front of the mirror
    const rise = ease.outCubic(clamp01((t - 0.25) / 0.6));
    g.position.y = -1.6 + rise * 1.6 - 0.95;
    g.rotation.y = THREE.MathUtils.damp(
      g.rotation.y,
      -0.45 + pointer.x * 0.5 + Math.sin(state.clock.elapsedTime * 0.3) * 0.12 + (1 - rise) * 1.2,
      3,
      dt,
    );
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.36 + pointer.y * 0.08, 3, dt);
  });

  const ceramic = { color: "#141312", roughness: 0.82, metalness: 0 } as const;

  return (
    <group ref={group} position={[0, -0.95, 1.6]} scale={0.95}>
      <mesh geometry={saucerGeo}>
        <meshStandardMaterial {...ceramic} roughness={0.7} />
      </mesh>
      <group position={[0, 0.06, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh geometry={cupGeo}>
          <meshStandardMaterial {...ceramic} />
          {mono && (
            <Decal position={[0.8, 0.5, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.62, 0.52, 0.5]}>
              <meshStandardMaterial
                color="#2a2725"
                alphaMap={mono}
                transparent
                bumpMap={mono}
                bumpScale={2}
                roughness={0.5}
                polygonOffset
                polygonOffsetFactor={-4}
              />
            </Decal>
          )}
        </mesh>
        <mesh position={[0, 0.96, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <circleGeometry args={[0.8, 64]} />
          <meshStandardMaterial map={crema} roughness={0.4} />
        </mesh>
      </group>
      <mesh position={[0.9, 0.62, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.25, 0.062, 20, 48, Math.PI * 1.15]} />
        <meshStandardMaterial {...ceramic} />
      </mesh>
      <Steam seed={1.3} x={-0.18} intro={intro} />
      <Steam seed={4.7} x={0.2} intro={intro} />
    </group>
  );
}

/* ---------------- scene ---------------- */

/** Frames the composition; on wide screens it sits right of centre, leaving room for the headline. */
function Rig({ children }: { children: React.ReactNode }) {
  const camera = useThree((s) => s.camera);
  const { width, height } = useThree((s) => s.size);
  const group = useRef<THREE.Group>(null);
  useEffect(() => {
    const aspect = width / Math.max(1, height);
    const fov = (30 * Math.PI) / 180;
    const viewH = 6.4; // world units of height to show
    const wide = aspect > 1.15;
    // on tall screens the rays may crop at the sides; the copy sits in the lower half
    const needW = wide ? 6.2 : aspect > 0.65 ? 7.4 : 4.4; // portrait tablets: smaller, so the copy has room
    const d = Math.max((wide ? viewH : 0) / (2 * Math.tan(fov / 2)), needW / (2 * Math.tan(fov / 2) * aspect));
    camera.position.set(0, 0.35, d);
    camera.lookAt(0, 0.35, 0);
    camera.updateProjectionMatrix();
    const viewW = 2 * d * Math.tan(fov / 2) * aspect;
    if (group.current) {
      group.current.position.x = wide ? viewW * 0.2 : 0;
      const viewHNow = 2 * d * Math.tan(fov / 2);
      group.current.position.y = wide ? -0.15 : viewHNow * 0.125;
    }
  }, [camera, width, height]);
  return <group ref={group}>{children}</group>;
}

function Scene({ onReady, still }: { onReady?: () => void; still?: boolean }) {
  const intro = useRef(still ? 1 : 0);
  useFrame((_, dt) => {
    if (intro.current < 1.6) intro.current += Math.min(dt, 1 / 30) / 1.9;
  });
  return (
    <>
      <ambientLight intensity={0.15} />
      {/* warm key from the Edison bulbs above the bar */}
      <spotLight position={[-3.5, 6, 6]} angle={0.5} penumbra={0.9} intensity={160} color="#ffd9a0" decay={2} />
      <pointLight position={[3, -1, 4]} intensity={14} color="#e8d8c0" decay={2} />
      <Rig>
        {/* the charcoal wall, lit in a soft pool like in their photos */}
        <mesh position={[0, 0.5, -0.6]}>
          <planeGeometry args={[40, 24]} />
          <meshStandardMaterial color={WALL} roughness={1} metalness={0} />
        </mesh>
        <group position={[0, 0.9, 0]}>
          <Sunburst intro={intro} />
        </group>
        <Cup intro={intro} onReady={onReady} />
      </Rig>
    </>
  );
}

export default function HeroScene({ active, onReady, still }: HeroSceneProps) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: !!still }}
      camera={{ position: [0, 0.35, 12], fov: 30 }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(WALL);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        // room reflections for the gold, generated locally (no HDR download)
        const pmrem = new THREE.PMREMGenerator(gl);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environmentIntensity = 0.55;
        pmrem.dispose();
      }}
      aria-hidden
    >
      <Scene onReady={onReady} still={still} />
    </Canvas>
  );
}
