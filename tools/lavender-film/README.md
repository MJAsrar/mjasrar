# Lavender Aesthetics scroll film

The clinic on `/demo3` is a Blender scene built in code. Blender 5.3, Cycles on Metal.

```sh
cd tools/lavender-film
blender -b --factory-startup -P render.py -- wide 1440 810 40 out/wide 0:478 3
blender -b --factory-startup -P render.py -- tall 720 1280 40 out/tall 0:319 2
blender -b --factory-startup -P sets.py -- 1500 96 out/stills
```

The camera path has 160 steps. The last number is how many pictures to make per step: 3 for desktop, 2 for phones.

Convert the frames with `cwebp -q 68 -m 6 -sharp_yuv` into `public/demos/lavender/film/wide-478` and `tall-319`. Browsers keep these files without checking for changes, so put a new render in a new folder and name it in `film-data.ts`.

- `clinic.py`: rooms, materials, lights
- `path.py`: camera path and when the doors open
- `sets.py`: pictures for the inner pages
- `app/(demos)/demo3/film-data.ts`: frame folders, counts, and which frame each scene stops on
