# Mesh

Code here is for defining and building the planetary mesh.

The code in icosahedron.ts accomplishes the following:
- Triangle-based icosahedron mesh
- Recursive subdivision logic
- Vertices normalized to unit sphere
- Triangle faces used as tiles
- Face center computation
- Adjacency graph (neighbors per face)
- Provides createIcosahedronMesh(subdivisions) function to create mesh.