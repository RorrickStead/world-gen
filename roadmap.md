# Roadmap

Overarching technical items for a functional tool.

## Map Creation and Editing
Develop methods for randomly creating and editing different aspects 
of the planet.

Begin with generating a icosahedron to represent a sphere mathmatically.
This translates easily to a 2D Fuller projection.

### Procedural Generation

Define inputs and variables needed to allow for random-ish map generation
- Random Seed
- Elevation
- Temperature
- Rainfall
- Biomes

### Editor UI
Provide methods for altering a map either in 2D or 3D

- Paint brush
    - Elevation
    - Biome
    - River
- Map State
    - Undo change
    - Redo change (undo the undo)



## Map Representation
Represent a generated map as both a globe and a 2D map

### 3D Representation
Create a globe.

### 2D Representation
Create a map.

#### Map Projections
Different ways to translate 3D and 2D space.

There is an abundance of types of map projections.
Starting from a list of map types, incorporate overtime.   

Types of Maps
- Fuller
- Mercator
- Aitoff
- Azimuthal Equidistant
- Behrmann
- Berghaus Star AAG
- Bonne
- Cassini
- Mollweide
- Miller Cylindrical
- Compact Miller
- Craster Parabolic
- Cube
- Cylindrical Equal Area
- Eckert-1
- Eckert-2
- Eckert-3
- Equidistant Conic
- Equidistant Cylindrical
- Equidistant Cylindrical ARC
- Flatter Plar Quartic
- Gall Stereographic
- Goode Homolosine Land
- Goode Homolosine Ocean
- Hammer Aitoff
- Hotine
- Loximuthal
- Natural Earth
- North Pole Gnomonic
- North Pole Lambert Azimuthal Equal Area
- North Pole Orthographic
- Patterson
- Plate Carée
- Polyconic
- Quartic Authalic
- Robinson
- Sinusoidal
- South Pole Azimuthal Equidistant
- South Pole Stereographic
- Earth from Space
- Stereographic
- Times
- Two-point Equidistant
- Van der Grinten
- Vertical Perspective
- Wagner
- Wagner-2
- Winkel-1
- Winkel Tripel

## Resource Layers
A planet will need objects to live on it. Develop different ways to ascribe
what resides in a given location.

- People
- Nations

## Education
Develop material to educate users on both using the tool and cartography.

### Tool

- Develop tool tips

### Cartography

- History
- Nominclature
- How to read a map
    - Reading different map projections
- Different map types
    - Geography
    - Elevation
    - Political
- Glossary

## Tech Stack
Which tools will be used to accomplish these goals.

- Typescript
    - Canvas + WebGL (2D rendering)
    - Three.js (3D rendering)
    - d3-Geo (map projections)
    - React (Browser UI)
    - Vite (Typescript build tool)
- GitHub Pages
    - Host website to interact with the tool in a browser
- Docker
    - Keep development consistent using containers
