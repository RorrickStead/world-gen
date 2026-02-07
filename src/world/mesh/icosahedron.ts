import { Vec3, Face, IcosahedronMesh } from "./types";
import { normalize, add, scale } from "./vector";

/**
 * Create the base (unsubdivided) icosahedron.
 * This gives us 12 vertices and 20 triangular faces.
 */
function createBaseIcosahedron(): {
  vertices: Vec3[];
  faces: [number, number, number][];
} {
  // Golden ratio
  const t = (1 + Math.sqrt(5)) / 2;

// Raw vertex coordinates
const rawVertices = [
  [-1,  t,  0], [ 1,  t,  0], [-1, -t,  0], [ 1, -t,  0],
  [ 0, -1,  t], [ 0,  1,  t], [ 0, -1, -t], [ 0,  1, -t],
  [ t,  0, -1], [ t,  0,  1], [-t,  0, -1], [-t,  0,  1],
] satisfies Vec3[];

// Project all vertices onto unit sphere
const vertices = rawVertices.map(normalize);


// Each face references three vertex indices
const faces: [number, number, number][] = [
    [0,11,5], [0,5,1], [0,1,7], [0,7,10], [0,10,11],
    [1,5,9], [5,11,4], [11,10,2], [10,7,6], [7,1,8],
    [3,9,4], [3,4,2], [3,2,6], [3,6,8], [3,8,9],
    [4,9,5], [2,4,11], [6,2,10], [8,6,7], [9,8,1],
    ];
  return { vertices, faces };
}

/**
 * Subdivide each triangular face into four smaller triangles.
 * All new vertices are projected back onto the sphere.
 */
function subdivide(
  vertices: Vec3[],
  faces: [number, number, number][]
): { vertices: Vec3[]; faces: [number, number, number][] } {

  // Prevent duplicate midpoints across shared edges
  const midpointCache = new Map<string, number>();
  const newVertices = [...vertices];

  function midpoint(a: number, b: number): number {
    // Create a consistent key for the edge
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;

    const cached = midpointCache.get(key);
    if (cached !== undefined) return cached;

    // Compute midpoint and normalize it to the sphere
    const mid = normalize(
      scale(add(newVertices[a], newVertices[b]), 0.5)
    );

    const index = newVertices.length;
    newVertices.push(mid);
    midpointCache.set(key, index);

    return index;
  }

  const newFaces: [number, number, number][] = [];

  for (const [a, b, c] of faces) {
    const ab = midpoint(a, b);
    const bc = midpoint(b, c);
    const ca = midpoint(c, a);

    // Replace original face with four smaller ones
    newFaces.push(
      [a, ab, ca],
      [b, bc, ab],
      [c, ca, bc],
      [ab, bc, ca]
    );
  }

  return { vertices: newVertices, faces: newFaces };
}

//Compute the normalized center of a triangular face.
function faceCenter(
  face: [number, number, number],
  vertices: Vec3[]
): Vec3 {
  const v0 = vertices[face[0]];
  const v1 = vertices[face[1]];
  const v2 = vertices[face[2]];

  return normalize([
    (v0[0] + v1[0] + v2[0]) / 3,
    (v0[1] + v1[1] + v2[1]) / 3,
    (v0[2] + v1[2] + v2[2]) / 3,
  ]);
}

//Build neighbor lists by finding faces that share edges.
function buildAdjacency(
  faces: [number, number, number][]
): number[][] {

  const edgeMap = new Map<string, number[]>();
  const neighbors: number[][] = faces.map(() => []);

  faces.forEach((face, faceIndex) => {
    for (let i = 0; i < 3; i++) {
      const a = face[i];
      const b = face[(i + 1) % 3];
      const key = a < b ? `${a}_${b}` : `${b}_${a}`;

      if (!edgeMap.has(key)) edgeMap.set(key, []);
      edgeMap.get(key)!.push(faceIndex);
    }
  });

  // Any edge shared by two faces makes them neighbors
  edgeMap.forEach(faceIndices => {
    if (faceIndices.length === 2) {
      const [f1, f2] = faceIndices;
      neighbors[f1].push(f2);
      neighbors[f2].push(f1);
    }
  });

  return neighbors;
}
