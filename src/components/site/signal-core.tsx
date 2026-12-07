import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  Points,
} from "three";
import { useFocus } from "@/lib/focus";

const INK = "#07090b";
const PAPER = "#f3f6f2";
const SIGNAL = "#c6f135";
const STEEL = "#c5cec4";

function Dust({
  count,
  radius,
  size,
  color,
  speed,
  reduced,
}: {
  count: number;
  radius: number;
  size: number;
  color: string;
  speed: number;
  reduced: boolean;
}) {
  const ref = useRef<Points>(null);
  const geo = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.55 + Math.random() * 0.55);
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * radius * 0.72;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(positions, 3));
    return g;
  }, [count, radius]);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame((_, delta) => {
    if (!ref.current || reduced) return;
    ref.current.rotation.y += Math.min(delta, 0.05) * speed;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
      />
    </points>
  );
}

function WireRing({
  radius,
  tube,
  tilt,
  speed,
  reduced,
  color,
}: {
  radius: number;
  tube: number;
  tilt: [number, number, number];
  speed: number;
  reduced: boolean;
  color: string;
}) {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current || reduced) return;
    ref.current.rotation.z += Math.min(delta, 0.05) * speed;
  });
  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, tube, 12, 180]} />
      <meshStandardMaterial color={color} metalness={0.92} roughness={0.16} />
    </mesh>
  );
}

function Satellites({ reduced, accent }: { reduced: boolean; accent: number }) {
  const group = useRef<Group>(null);
  const nodes = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2),
    [],
  );

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += Math.min(delta, 0.05) * (0.28 + accent * 0.25);
  });

  return (
    <group ref={group} rotation={[0.4, 0, 0.2]}>
      {nodes.map((angle, i) => {
        const hot = i % 3 === 0;
        return (
          <mesh
            key={angle}
            position={[Math.cos(angle) * 2.2, Math.sin(angle) * 0.28, Math.sin(angle) * 2.2]}
          >
            <sphereGeometry args={[hot ? 0.055 : 0.032, 18, 18]} />
            <meshStandardMaterial
              color={hot ? SIGNAL : PAPER}
              emissive={hot ? SIGNAL : "#000000"}
              emissiveIntensity={hot ? 1.4 : 0}
              metalness={0.45}
              roughness={0.28}
              toneMapped={!hot}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Scan({ reduced }: { reduced: boolean }) {
  const ref = useRef<Mesh>(null);
  const mat = useRef<MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    if (!ref.current || !mat.current) return;
    if (reduced) {
      ref.current.position.y = 0;
      mat.current.opacity = 0.28;
      return;
    }
    const t = (clock.elapsedTime % 3.4) / 3.4;
    ref.current.position.y = -1.25 + t * 2.5;
    mat.current.opacity = Math.sin(t * Math.PI) * 0.5;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.92, 0.975, 80]} />
      <meshBasicMaterial
        ref={mat}
        color={SIGNAL}
        transparent
        opacity={0.35}
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

function Sculpture({ reduced }: { reduced: boolean }) {
  const rig = useRef<Group>(null);
  const shell = useRef<Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const focus = useFocus((s) => s.focus);
  const focusRef = useRef(focus);
  focusRef.current = focus;

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      mouse.current.x = event.clientX / window.innerWidth - 0.5;
      mouse.current.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const rigGroup = rig.current;
    const shellGroup = shell.current;
    if (!rigGroup || !shellGroup) return;

    const mobile = state.size.width < 800;
    const accent =
      focusRef.current === "idle" ? 0 : focusRef.current === "laundry" ? 0.55 : focusRef.current === "bespoke" ? 0.35 : 1;
    const targetX = mobile ? 0 : 1.28;
    const targetY = mobile ? 1.55 : Math.sin(state.clock.elapsedTime * 0.55) * 0.06;
    const scale = mobile ? 0.58 : 1;

    rigGroup.position.x += (targetX - rigGroup.position.x) * 0.06;
    rigGroup.position.y += (targetY - rigGroup.position.y) * 0.06;
    const s = rigGroup.scale.x + (scale - rigGroup.scale.x) * 0.06;
    rigGroup.scale.setScalar(s);

    const yaw = reduced ? 0.15 : mouse.current.x * 0.7;
    const pitch = reduced ? 0 : mouse.current.y * 0.28;
    rigGroup.rotation.y += (yaw - rigGroup.rotation.y) * 0.05;
    rigGroup.rotation.x += (pitch - rigGroup.rotation.x) * 0.05;

    if (!reduced) {
      shellGroup.rotation.y += d * (0.18 + accent * 0.22);
      shellGroup.rotation.x += d * 0.05;
    }
  });

  return (
    <group ref={rig}>
      <group ref={shell}>
        <mesh>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshStandardMaterial color="#101412" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.055, 1]} />
          <meshBasicMaterial color={SIGNAL} wireframe transparent opacity={0.42} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshStandardMaterial
            color={SIGNAL}
            emissive={SIGNAL}
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.62, 24, 24]} />
          <meshBasicMaterial color={SIGNAL} transparent opacity={0.06} depthWrite={false} />
        </mesh>
        <WireRing
          radius={1.72}
          tube={0.008}
          tilt={[Math.PI / 2.2, 0.2, 0]}
          speed={0.22}
          reduced={reduced}
          color={STEEL}
        />
        <WireRing
          radius={2.05}
          tube={0.006}
          tilt={[1.05, 0.4, 0.5]}
          speed={-0.16}
          reduced={reduced}
          color={PAPER}
        />
        <WireRing
          radius={2.42}
          tube={0.005}
          tilt={[0.4, 0.9, -0.3]}
          speed={0.1}
          reduced={reduced}
          color={SIGNAL}
        />
        <Satellites reduced={reduced} accent={focus === "bespoke" ? 0.2 : 1} />
        <Scan reduced={reduced} />
      </group>
      <Dust count={420} radius={3.3} size={0.014} color={STEEL} speed={0.05} reduced={reduced} />
      <Dust count={80} radius={2.4} size={0.028} color={SIGNAL} speed={-0.03} reduced={reduced} />
    </group>
  );
}

function DrawOnce({ reduced }: { reduced: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    invalidate();
  }, [invalidate, reduced]);
  return null;
}

export default function SignalCore({ reduced }: { reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.15, 8.2], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      frameloop={reduced ? "demand" : "always"}
    >
      <fog attach="fog" args={[INK, 9, 16]} />
      <DrawOnce reduced={reduced} />
      <ambientLight intensity={0.38} />
      <directionalLight position={[5, 4, 6]} intensity={2.1} color={PAPER} />
      <directionalLight position={[-5, -1, -3]} intensity={1.6} color={SIGNAL} />
      <pointLight position={[0, 0, 0]} intensity={4} color={SIGNAL} distance={5} />
      <Sculpture reduced={reduced} />
    </Canvas>
  );
}
