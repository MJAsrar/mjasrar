import sys, time, os; exec(open('clinic.py').read()); exec(open('path.py').read())
a = sys.argv[sys.argv.index('--') + 1:]; cut, w, h, spp, out = a[0], int(a[1]), int(a[2]), int(a[3]), a[4]; frames = [int(x) for x in a[5].split(',')] if ',' in a[5] or a[5].isdigit() else list(range(*[int(x) for x in a[5].split(':')]))
os.makedirs(out, exist_ok=True); setup(w, h, spp); cam.sensor_fit = 'HORIZONTAL' if cut == 'wide' else 'VERTICAL'
for k in frames:
    f = os.path.abspath(f'{out}/{k:03d}.png')
    if os.path.exists(f): continue
    p, t = spline(WIDE if cut == 'wide' else TALL, k); doorA.location.x, doorB.location.x = doors(k); look(p, t, 24, -.10 if cut == 'wide' else 0, 0 if cut == 'wide' else -.10)
    S.render.filepath = f; t0 = time.time(); bpy.ops.render.render(write_still=True); print('DONE', cut, k, round(time.time() - t0, 1), flush=True)
