import { Float } from "@react-three/drei";
import { useMemo, useState } from "react";
import * as THREE from "three";
import { rooms } from "../museum/MuseumHub";

const roomColors: Record<string, string> = {
  "planet-climate": "#75d3b8",
  "human-health": "#ef9aa8",
  "intelligence-technology": "#7da5ff",
  "beyond-earth": "#b18be8",
  "way-we-live": "#f0b765",
  "human-creativity": "#e477c4",
};

const portals: Array<[number, number, number]> = [
  [-6.4, 1.5, -2.6],
  [-3.8, -1.35, -1.3],
  [-1.4, 1.9, -3],
  [1.5, -1.75, -2.4],
  [4.1, 1.25, -2.1],
  [6.45, -0.65, -3.4],
];

function Portal({ position, color, index }: {
  position: [number, number, number];
  color: string;
  index: number;
}) {
  const [active, setActive] = useState(false);
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#332743",
    emissive: new THREE.Color(color),
    emissiveIntensity: active ? 1.7 : 0.65,
    roughness: 0.34,
    metalness: 0.58,
  }), [active, color]);
  return (
    <group
      position={position}
      rotation={[0, (index % 2 ? -1 : 1) * 0.09, 0]}
      onPointerOver={() => setActive(true)}
      onPointerOut={() => setActive(false)}
    >
      <mesh position={[-0.65, 0, 0]} castShadow>
        <boxGeometry args={[0.16, 2.3, 0.24]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh position={[0.65, 0, 0]} castShadow>
        <boxGeometry args={[0.16, 2.3, 0.24]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh position={[0, 1.14, 0]}>
        <boxGeometry args={[1.42, 0.16, 0.26]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh position={[0, -0.02, -0.08]}>
        <planeGeometry args={[1.18, 2.16]} />
        <meshBasicMaterial color={color} transparent opacity={active ? 0.17 : 0.075} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -1.2, 0.02]}>
        <boxGeometry args={[1.75, 0.06, 0.52]} />
        <meshStandardMaterial color="#c6b8d6" emissive={color} emissiveIntensity={0.28} roughness={0.6} metalness={0.7} />
      </mesh>
      <pointLight position={[0, 0.45, 0.45]} color={color} intensity={active ? 4.5 : 1.35} distance={3.5} />
    </group>
  );
}

export function HubEnvironment() {
  return (
    <>
      <color attach="background" args={["#100b19"]} />
      <fog attach="fog" args={["#100b19", 17, 44]} />
      <ambientLight intensity={0.55} color="#cabee0" />
      <hemisphereLight args={["#d7c8f4", "#1a1424", 0.7]} />
      <pointLight position={[0, 4, 3]} color="#b4a0f4" intensity={48} distance={20} />
      <pointLight position={[0, -3, 2]} color="#d58ba9" intensity={19} distance={16} />
      <mesh position={[0, -3.15, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[11, 80]} />
        <meshStandardMaterial color="#1c1425" metalness={0.4} roughness={0.74} />
      </mesh>
      {[2.4, 3.8, 6.1, 8.5].map((radius, index) => (
        <mesh key={radius} position={[0, -3.1 + index * 0.012, -1.35]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius, radius + 0.018, 96]} />
          <meshBasicMaterial color={index % 2 ? "#b493dc" : "#c798af"} transparent opacity={0.32 - index * 0.045} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <group position={[0, -0.12, -1.5]}>
        <mesh position={[0, 0, -0.4]} scale={[1.12, 1.12, 0.6]}>
          <sphereGeometry args={[1, 36, 24]} />
          <meshPhysicalMaterial color="#45355d" emissive="#734b93" emissiveIntensity={0.35} roughness={0.24} metalness={0.58} clearcoat={0.9} />
        </mesh>
        <mesh rotation={[0.15, 0.2, -0.08]} scale={[1.05, 0.74, 0.4]}>
          <torusGeometry args={[1.8, 0.08, 12, 100]} />
          <meshStandardMaterial color="#d6c3e8" emissive="#a58add" emissiveIntensity={0.85} metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh rotation={[0.36, -0.27, 0.42]} scale={[0.9, 1.18, 0.38]}>
          <torusGeometry args={[1.48, 0.035, 10, 100]} />
          <meshStandardMaterial color="#e5c4d2" emissive="#ad6b8f" emissiveIntensity={0.65} metalness={0.84} roughness={0.2} />
        </mesh>
        <Float speed={0.25} floatIntensity={0.1} rotationIntensity={0.08}>
          <mesh position={[0, 0, 0.8]}>
            <octahedronGeometry args={[0.27, 0]} />
            <meshStandardMaterial color="#e7d9fa" emissive="#be9dff" emissiveIntensity={1.7} metalness={0.3} roughness={0.18} />
          </mesh>
        </Float>
      </group>
      {portals.map((position, index) => (
        <Portal key={rooms[index].id} position={position} color={roomColors[rooms[index].id]} index={index} />
      ))}
      <pointLight position={[-7, 2, 0]} color="#86d5c1" intensity={7} distance={8} />
      <pointLight position={[6.5, -1, 1]} color="#d984b6" intensity={7} distance={8} />
    </>
  );
}

export function RoomEnvironment({ roomId }: { roomId: string }) {
  const color = roomColors[roomId] ?? "#b493dc";
  return (
    <>
      <color attach="background" args={["#100b19"]} />
      <fog attach="fog" args={["#100b19", 13, 36]} />
      <ambientLight intensity={0.52} color="#cfc5db" />
      <hemisphereLight args={[color, "#1a1424", 0.62]} />
      <pointLight position={[0, 3.5, 2]} color={color} intensity={55} distance={18} />
      <pointLight position={[-5, -1, 0]} color="#a28ae0" intensity={18} distance={14} />
      <group position={[0, -1.4, -4]}>
        <mesh position={[0, 0, -1]} scale={[7.7, 4.6, 0.2]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#1a1424" roughness={0.82} metalness={0.24} />
        </mesh>
        <mesh position={[0, 0.12, -0.86]} scale={[6.7, 3.6, 0.03]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial color={color} transparent opacity={0.085} />
        </mesh>
        <mesh position={[0, -2.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[24, 14]} />
          <meshStandardMaterial color="#17111f" roughness={0.68} metalness={0.42} />
        </mesh>
        {[-5.8, 5.8].map((x) => (
          <mesh key={x} position={[x, 0.2, -0.48]}>
            <boxGeometry args={[0.12, 5, 0.3]} />
            <meshStandardMaterial color="#655476" emissive={color} emissiveIntensity={0.28} metalness={0.8} roughness={0.3} />
          </mesh>
        ))}
      </group>
      {[2.2, 4.1, 6.7].map((radius, index) => (
        <mesh key={radius} position={[0, -2.35 + index * 0.01, -1]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius, radius + 0.016, 96]} />
          <meshBasicMaterial color={color} transparent opacity={0.24 - index * 0.045} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <Float speed={0.18} floatIntensity={0.18} rotationIntensity={0.08}>
        <mesh position={[0, 0.2, -1.5]} rotation={[0.25, 0.4, 0.12]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={0.55} metalness={0.36} roughness={0.22} clearcoat={0.9} />
        </mesh>
      </Float>
    </>
  );
}
