import * as THREE from "three";

export function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function makeStarField(count: number, seed = 2046) {
  const random = seededRandom(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (random() - 0.5) * 55;
    positions[i * 3 + 1] = (random() - 0.5) * 34;
    positions[i * 3 + 2] = -4 - random() * 40;
    const tint = random();
    const color = new THREE.Color().setHSL(
      tint > 0.82 ? 0.78 : tint > 0.58 ? 0.91 : 0.67,
      0.42,
      0.7 + random() * 0.28,
    );
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

export function makeRockGeometry(seed: number, detail = 1) {
  const geometry = new THREE.IcosahedronGeometry(1, detail);
  const random = seededRandom(seed);
  const positions = geometry.attributes.position;
  const vertex = new THREE.Vector3();

  for (let i = 0; i < positions.count; i += 1) {
    vertex.fromBufferAttribute(positions, i);
    const variation = 0.82 + random() * 0.34;
    vertex.multiplyScalar(variation);
    positions.setXYZ(i, vertex.x, vertex.y, vertex.z);
  }

  geometry.computeVertexNormals();
  return geometry;
}
