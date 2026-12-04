import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { memo, useMemo, useRef } from "react";
import type { Group } from "three";
import { makeRockGeometry, makeStarField } from "./scene-utils";
import { HubEnvironment, RoomEnvironment } from "./MuseumEnvironment";

type MuseumSceneProps = {
  stage: "landing" | "intro" | "complete" | "hub" | "room" | "detail";
  activeRoom: string | null;
  reducedMotion: boolean;
};

function StarField() {
  const geometry = useMemo(() => makeStarField(920), []);
  return (
    <points geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        size={0.075}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.82}
        depthWrite={false}
      />
    </points>
  );
}

function Asteroid({ position, scale, seed, tint = "#8b789c" }: {
  position: [number, number, number];
  scale: [number, number, number];
  seed: number;
  tint?: string;
}) {
  const geometry = useMemo(() => makeRockGeometry(seed), [seed]);
  return (
    <mesh geometry={geometry} position={position} scale={scale} rotation={[seed * 0.21, seed * 0.48, seed * 0.09]} castShadow receiveShadow>
      <meshStandardMaterial color={tint} roughness={0.94} metalness={0.08} flatShading />
    </mesh>
  );
}

function Crystal({ position, scale, rotate = 0 }: {
  position: [number, number, number];
  scale: number;
  rotate?: number;
}) {
  return (
    <Float speed={0.2} rotationIntensity={0.12} floatIntensity={0.18}>
      <mesh position={position} scale={scale} rotation={[0.2, rotate, 0.4]}>
        <octahedronGeometry args={[0.58, 0]} />
        <meshStandardMaterial
          color="#c4b7f4"
          emissive="#9472ef"
          emissiveIntensity={1.4}
          roughness={0.22}
          metalness={0.28}
          flatShading
        />
      </mesh>
    </Float>
  );
}

function Vessel({ reducedMotion }: { reducedMotion: boolean }) {
  const vessel = useRef<Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!vessel.current || reducedMotion) return;
    elapsed.current += delta;
    vessel.current.rotation.y += delta * 0.025;
    vessel.current.rotation.z = Math.sin(elapsed.current * 0.11) * 0.018;
  });

  return (
    <group ref={vessel} position={[0, 0.45, 0]}>
      <mesh scale={[1.54, 1.54, 0.5]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshPhysicalMaterial
          color="#30233f"
          emissive="#4c3168"
          emissiveIntensity={0.18}
          metalness={0.72}
          roughness={0.34}
          clearcoat={0.72}
        />
      </mesh>

      <mesh position={[0, 0, 0.55]} scale={[0.56, 0.56, 0.14]}>
        <sphereGeometry args={[1, 36, 24]} />
        <meshBasicMaterial color="#100b19" />
      </mesh>
      <mesh position={[0, 0, 0.72]} scale={[0.26, 0.26, 0.07]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshBasicMaterial color="#d5c6ff" />
      </mesh>

      <mesh rotation={[0.18, 0.06, 0.16]} scale={[1, 0.82, 0.45]}>
        <torusGeometry args={[2.05, 0.16, 18, 128]} />
        <meshStandardMaterial
          color="#b4a2d4"
          emissive="#8a6fd1"
          emissiveIntensity={0.35}
          metalness={0.88}
          roughness={0.25}
        />
      </mesh>
      <mesh rotation={[0.45, 0.3, -0.22]} scale={[1.13, 0.64, 0.4]}>
        <torusGeometry args={[2.47, 0.055, 12, 144]} />
        <meshStandardMaterial color="#e1d7f0" emissive="#aa8cf5" emissiveIntensity={1.15} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh rotation={[-0.22, 0.12, 0.58]} scale={[0.72, 1.22, 0.42]}>
        <torusGeometry args={[2.2, 0.085, 14, 128]} />
        <meshStandardMaterial color="#695581" emissive="#583c7b" emissiveIntensity={0.55} metalness={0.82} roughness={0.3} />
      </mesh>

      {[
        [-1.46, 0.82, 0.42, 0.34],
        [1.32, 1.1, 0.27, 0.24],
        [1.75, -0.48, 0.25, 0.32],
        [-1.35, -0.94, 0.33, 0.28],
        [0.2, 1.78, 0.14, 0.18],
        [-0.3, -1.72, 0.2, 0.18],
      ].map(([x, y, z, size], index) => (
        <mesh key={index} position={[x, y, z]} rotation={[0.2 * index, 0.4 * index, 0.1]}>
          <dodecahedronGeometry args={[size, 0]} />
          <meshStandardMaterial
            color={index % 2 ? "#f0d7dc" : "#b4a4e8"}
            emissive={index % 2 ? "#8f536e" : "#6850a6"}
            emissiveIntensity={0.52}
            metalness={0.58}
            roughness={0.28}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

function OrbitDebris() {
  return (
    <>
      <mesh position={[-3.45, 1.85, -1.6]} rotation={[0.22, 0.38, -0.32]}>
        <torusGeometry args={[0.48, 0.025, 8, 48]} />
        <meshStandardMaterial color="#d0bfe2" emissive="#8765c4" emissiveIntensity={0.65} />
      </mesh>
      <mesh position={[3.5, -0.95, -2.4]} rotation={[0.42, -0.4, 0.2]}>
        <torusGeometry args={[0.34, 0.018, 8, 40]} />
        <meshStandardMaterial color="#e8cfd8" emissive="#975975" emissiveIntensity={0.5} />
      </mesh>
      <Crystal position={[-3.1, -0.7, 0.8]} scale={0.8} rotate={0.3} />
      <Crystal position={[3.15, 1.15, -1.1]} scale={0.54} rotate={1.1} />
      <Crystal position={[2.6, -2.1, 0.2]} scale={0.36} rotate={0.6} />
    </>
  );
}

function ArrivalScene({ stage, reducedMotion }: Pick<MuseumSceneProps, "stage" | "reducedMotion">) {
  const root = useRef<Group>(null);
  const targetScale = stage === "intro" ? 1.06 : stage === "complete" ? 1.02 : 1;
  useFrame((_, delta) => {
    if (!root.current || reducedMotion) return;
    const blend = 1 - Math.exp(-delta * 1.1);
    const scale = root.current.scale.x + (targetScale - root.current.scale.x) * blend;
    root.current.scale.setScalar(scale);
  });

  return (
    <>
      <color attach="background" args={["#100b19"]} />
      <fog attach="fog" args={["#100b19", 17, 44]} />
      <ambientLight intensity={0.64} color="#c9b9e8" />
      <hemisphereLight args={["#d8c8ff", "#21162f", 0.72]} />
      <pointLight position={[-4, 5, 5]} intensity={46} color="#b795ff" distance={22} />
      <pointLight position={[5, -3, 4]} intensity={31} color="#d582a5" distance={18} />
      <pointLight position={[0, 1, -4]} intensity={54} color="#9d7eff" distance={16} />
      <StarField />
      <group ref={root}>
        <Vessel reducedMotion={reducedMotion} />
        <OrbitDebris />
        <Asteroid position={[-7.6, 2.4, 2.2]} scale={[2.8, 2.1, 1.8]} seed={4} tint="#34283f" />
        <Asteroid position={[7.4, -2.2, 1.5]} scale={[3.2, 2.4, 2.2]} seed={9} tint="#443344" />
        <Asteroid position={[-5.3, -4.1, -1.3]} scale={[1.45, 1.1, 1]} seed={12} tint="#57455e" />
        <Asteroid position={[5.2, 3.1, -2.4]} scale={[1.25, 1.65, 1.1]} seed={19} tint="#51405d" />
        <Asteroid position={[-4.2, 0.25, -5.7]} scale={[0.62, 0.49, 0.55]} seed={21} tint="#887394" />
        <Asteroid position={[4.5, -0.15, -6.4]} scale={[0.52, 0.72, 0.48]} seed={32} tint="#766781" />
      </group>
    </>
  );
}

function MuseumScene({ stage, activeRoom, reducedMotion }: MuseumSceneProps) {
  if (stage === "hub") return <HubEnvironment />;
  if (stage === "room" || stage === "detail") return <RoomEnvironment roomId={activeRoom ?? ""} />;
  return <ArrivalScene stage={stage} reducedMotion={reducedMotion} />;
}

export default memo(MuseumScene);
