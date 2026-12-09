# Spherical Triangle Excess Lab

Set **Sphere radius** to compare the unit-sphere area with the physical area, which grows with radius squared. The vertex angles are unchanged.

Move three vertices on a unit sphere and compare side arcs, interior angles, and spherical excess.

[Open the browser app](https://surfingcoder.com/apps/spherical-triangle-excess-lab/)

![Browser capture of the working app](docs/demo.webp)

Select a preset and adjust the three latitudes and longitudes. The table compares the angle at each vertex and its opposite side. Coincident or collinear configurations are reported explicitly.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
