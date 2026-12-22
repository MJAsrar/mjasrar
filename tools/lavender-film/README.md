# Lavender Aesthetics scroll film

The clinic on `/demo3` is a Blender scene built in code. Blender 5.3, Cycles on Metal.

```sh
cd tools/lavender-film
blender -b --factory-startup -P render.py -- wide 1440 810 40 out/wide 0:160
blender -b --factory-startup -P render.py -- tall 720 1280 40 out/tall 0:160
blender -b --factory-startup -P sets.py -- 1500 96 out/stills
```

Convert the frames with `cwebp -q 68` into `public/demos/lavender/film/{wide,tall}/000.webp` onwards.

- `clinic.py`: rooms, materials, lights
- `path.py`: camera path and when the doors open
- `sets.py`: pictures for the inner pages
- `app/(demos)/demo3/film-data.ts`: which frame each scene stops on
