// Shared types used by world generation, rendering, and editing

export type Vec3 = [number, number, number];

/**
 * A single triangular tile on the globe.
 * Faces are our "tiles" for simulation.
 */
export interface Face {
  /** Unique face identifier */
  id: number;

  /** Indices into the vertex array */
  vertices: [number, number, number];

  /** Normalized center point on the unit sphere */
  center: Vec3;

  /** Adjacent face IDs (usually 3) */
  neighbors: number[];
}

/**
 * Complete triangle-based spherical mesh
 */
export interface IcosahedronMesh {
  /** All vertices on the sphere */
  vertices: Vec3[];

  /** Triangle faces (tiles) */
  faces: Face[];
}
