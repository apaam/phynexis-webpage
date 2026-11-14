---
title: "Phynexis Viewer"
description: Open a Phynexis dump in 荷视. The exporter writes a case file; a remote server converts the case while the window draws it locally.
---

荷视 (Heshi) opens a finished dump: a DEM export, an OpenFOAM case, or both together. The window draws the scene. Filters that read the mesh run on the machine that holds the files.

A current Phynexis export writes that case file for you. Older dumps still open: point 荷视 at the directory that contains the `.vtk`, `.vtk.series`, or `.foam` files.

## Open a result

In the desktop app, **Open** asks for a `.viewer` file or a folder. The same path works from the command line, which serves the page and opens a browser:

```bash
phynexis-viewer open path/to/random-packing-geometric.viewer
```

A raw case directory is accepted in place of the file. The first open converts it into a cache and builds a default scene. The next open reuses that package.

ParaView recipes for the same VTK files stay in [ParaView rendering](paraview-rendering.md). A Cycles still of a prepared scene is [Blender rendering](blender-rendering.md); `phynexis-viewer blender` renders one from a package.

## The case file

Beside a DEM dump or an OpenFOAM case, the exporter writes `<directory-name>.viewer`:

```json
{
  "format": "phynexis-viewer/case",
  "version": 1,
  "source": "phynexis.exporter",
  "name": "random-packing-geometric",
  "reader": "netdem",
  "path": "."
}
```

`reader` selects how the directory is read:

| `reader` | The directory contains |
|----------|------------------------|
| `netdem` | A DEM dump (`particles.vtk.series` and the channels written with it) |
| `openfoam` | An OpenFOAM case. `path` is the `.foam` stub, and the exporter creates that stub when it is missing |
| `composite` | An OpenFOAM case with a DEM series beside it, usually under `dem/`. `particles` names that series directory |

A file you edited yourself is left alone, as long as `source` is not `phynexis.exporter`. When the exporter does rewrite its own file, a `pipeline` or `scene` you already stored in it is copied forward.

## In the window

Time, color, visibility, and the camera stay in the window. The pipeline editor runs slice, threshold, isosurface, streamlines, and glyph on the case, then the window shows the result. Export writes a still or a short animation from the current view.

## A case on another machine

Leave the files where the run wrote them. On that machine, start the conversion server and name each directory that should appear as a folder:

```bash
phynexis-viewer server start --detach --host <address> --root <cases>
```

With no `--host`, the server listens on the loopback address. `--host` is any address the desktop can reach. The first start writes `~/.config/phynexis-viewer/server-key` and prints that path. Paste the key into the connect dialog once. The window remembers the host and the key; the control beside the field shows or hides the key. A later connect to a saved host uses the key stored for that host.

**Open** lists the current directory, starting at the home directory. The path and Up move between directories. The places column jumps to Home or a folder opened before. A case folder or a `.viewer` file reuses a package already built for it, or starts one: a single frame first, then the rest. The server reads the case, runs the pipeline filters, and writes the package. The window draws it.

```bash
phynexis-viewer server status
phynexis-viewer server restart
phynexis-viewer server stop
```

`restart` keeps the previous address, port, and roots when you omit the flags. `serve` runs the same server in the foreground and does not record a process to stop later. `server status` prints the key file path, not the key.
