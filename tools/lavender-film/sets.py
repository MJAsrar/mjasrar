import sys, time, os; exec(open('clinic.py').read()); sets(); a = sys.argv[sys.argv.index('--') + 1:]; w, spp, out = int(a[0]), int(a[1]), a[2]; os.makedirs(out, exist_ok=True); setup(w, w * 2 // 3, spp); cam.sensor_fit = 'HORIZONTAL'
V = {'laser': ((19.55, -.75, 1.35), (19.95, 1.6, .92), 34, 2.3, 5.6), 'prp': ((40.10, .44, 1.10), (40.17, 1.10, .965), 42, .66, 4.0), 'consult': ((58.35, -1.45, 1.42), (60.05, 1.7, .92), 28, 3.2, 8), 'lounge': ((1.95, 1.15, 1.40), (-1.6, 5.6, .92), 27, 4.6, 8), 'facial': ((1.25, 9.05, 1.42), (2.25, 11.2, .86), 32, 2.4, 5.6), 'mirror': ((.62, 11.05, 1.42), (.78, 13, 1.38), 27, 1.9, 5.6)}
doorA.location.x, doorB.location.x = 0, 0
for k in (a[3].split(',') if len(a) > 3 else V):
    p, t, l, f, fs = V[k]; look(p, t, l, 0, 0, f, fs); S.render.filepath = os.path.abspath(f'{out}/{k}.png'); t0 = time.time(); bpy.ops.render.render(write_still=True); print('DONE', k, round(time.time() - t0, 1), flush=True)
