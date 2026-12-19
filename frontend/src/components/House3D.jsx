import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function House({ progress }) {
  const group = useRef();
  const roof = useRef();
  const upper = useRef();
  const porch = useRef();
  const cur = useRef({ x: 0, rot: 0, s: 1 });

  useFrame((_, dt) => {
    const p = progress.get();
    // target values driven by scroll
    const tx = Math.sin(p * Math.PI * 2) * 2.4;
    const trot = p * Math.PI * 3 + 0.5;
    const ts = 1 + smooth(0.3, 0.5, p) * 0.15 - smooth(0.8, 1, p) * 0.35;
    const c = cur.current;
    c.x = THREE.MathUtils.damp(c.x, tx, 4, dt);
    c.rot = THREE.MathUtils.damp(c.rot, trot, 4, dt);
    c.s = THREE.MathUtils.damp(c.s, ts, 4, dt);
    group.current.position.x = c.x;
    group.current.rotation.y = c.rot;
    group.current.scale.setScalar(c.s);

    // exploded view: roof and upper floor lift apart in the middle of the page
    const e = smooth(0.28, 0.45, p) * (1 - smooth(0.62, 0.78, p));
    roof.current.position.y = 2.35 + e * 2.2;
    upper.current.position.y = 1.55 + e * 1.0;
    porch.current.position.z = 1.75 + e * 1.2;
  });

  const wall = { color: "#E9E4DA", roughness: 0.8 };
  const glass = { color: "#7FA08A", roughness: 0.1, metalness: 0.6 };
  const brass = { color: "#C8923B", roughness: 0.35, metalness: 0.8 };

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.05} floatIntensity={0.6}>
        {/* ground floor */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[3.4, 1.8, 2.6]} />
          <meshStandardMaterial {...wall} />
        </mesh>
        <mesh position={[-0.9, 0.55, 1.31]}>
          <boxGeometry args={[0.9, 0.9, 0.05]} />
          <meshStandardMaterial {...glass} />
        </mesh>
        <mesh position={[0.2, 0.3, 1.31]}>
          <boxGeometry args={[0.6, 1.3, 0.05]} />
          <meshStandardMaterial {...brass} />
        </mesh>
        <mesh position={[1.1, 0.55, 1.31]}>
          <boxGeometry args={[0.7, 0.9, 0.05]} />
          <meshStandardMaterial {...glass} />
        </mesh>
        {/* upper floor */}
        <mesh ref={upper} position={[0.3, 1.55, 0]} castShadow>
          <boxGeometry args={[2.6, 1.3, 2.2]} />
          <meshStandardMaterial color="#0E1A24" roughness={0.6} />
        </mesh>
        {/* roof */}
        <mesh
          ref={roof}
          position={[0.3, 2.35, 0]}
          rotation={[0, Math.PI / 4, 0]}
          castShadow
        >
          <coneGeometry args={[2.3, 1.1, 4]} />
          <meshStandardMaterial {...brass} />
        </mesh>
        {/* porch slab */}
        <mesh ref={porch} position={[0.2, -0.3, 1.75]}>
          <boxGeometry args={[2.2, 0.12, 0.9]} />
          <meshStandardMaterial color="#9a9488" />
        </mesh>
        {/* base */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[3.2, 3.4, 0.2, 48]} />
          <meshStandardMaterial color="#16293a" roughness={0.9} />
        </mesh>
      </Float>
      <ContactShadows
        position={[0, -0.62, 0]}
        opacity={0.5}
        scale={10}
        blur={2.4}
        far={3}
      />
    </group>
  );
}

export default function House3D({ progress }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        shadows
        camera={{ position: [0, 2.2, 8], fov: 38 }}
        dpr={[1, 1.8]}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 4]} intensity={1.8} castShadow />
        <pointLight position={[-5, 2, -3]} intensity={25} color="#C8923B" />
        <House progress={progress} />
      </Canvas>
    </div>
  );
}