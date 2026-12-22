import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix
random.seed(7)
S = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
FONT = '/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf'

# ---------- materials ----------
class M:
    def __init__(s, name):
        s.m = bpy.data.materials.new(name); s.m.use_nodes = True
        s.t = s.m.node_tree; s.b = next(n for n in s.t.nodes if n.type == 'BSDF_PRINCIPLED')
        s.o = next(n for n in s.t.nodes if n.type == 'OUTPUT_MATERIAL')
    def n(s, kind, **kw):
        n = s.t.nodes.new(kind)
        for k, v in kw.items(): setattr(n, k, v)
        return n
    def l(s, a, b): s.t.links.new(a, b)
    def set(s, **kw):
        names = dict(color='Base Color', rough='Roughness', metal='Metallic', coat='Coat Weight', coatr='Coat Roughness', sheen='Sheen Weight', sheenr='Sheen Roughness', sheenc='Sheen Tint', trans='Transmission Weight', ior='IOR', emit='Emission Color', power='Emission Strength', sss='Subsurface Weight', spec='Specular IOR Level')
        for k, v in kw.items():
            i = s.b.inputs[names[k]]
            i.default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 else v
        return s
    def coord(s, scale=(1, 1, 1), rot=(0, 0, 0), kind='Object'):
        c = s.n('ShaderNodeTexCoord'); m = s.n('ShaderNodeMapping')
        m.inputs['Scale'].default_value = scale; m.inputs['Rotation'].default_value = rot
        s.l(c.outputs[kind], m.inputs['Vector']); return m.outputs['Vector']
    def noise(s, vec, scale, detail=4, rough=.5, dist=0):
        n = s.n('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
        n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = dist; s.l(vec, n.inputs['Vector']); return n.outputs['Fac'] if 'Fac' in n.outputs else n.outputs[0]
    def ramp(s, fac, stops):
        r = s.n('ShaderNodeValToRGB'); e = r.color_ramp.elements
        while len(e) < len(stops): e.new(.5)
        for el, (p, c) in zip(e, stops): el.position = p; el.color = (*c, 1) if isinstance(c, tuple) else (c, c, c, 1)
        s.l(fac, r.inputs['Fac']); return r.outputs['Color']
    def bump(s, h, strength=.2, dist=.01):
        b = s.n('ShaderNodeBump'); b.inputs['Strength'].default_value = strength; b.inputs['Distance'].default_value = dist
        s.l(h, b.inputs['Height']); s.l(b.outputs['Normal'], s.b.inputs['Normal'])
    def mix(s, fac, a, b, mode='MIX'):
        m = s.n('ShaderNodeMix', data_type='RGBA', blend_type=mode)
        ins = [i for i in m.inputs if i.enabled]
        for i, v in zip(ins, (fac, a, b)):
            if hasattr(v, 'links'): s.l(v, i)
            else: i.default_value = (*v, 1) if isinstance(v, tuple) else v
        return next(o for o in m.outputs if o.enabled)

def simple(name, **kw): return M(name).set(**kw).m
charcoal = M('charcoal').set(color=(.030, .027, .031), rough=.42, coat=.5, coatr=.12)
charcoal.bump(charcoal.noise(charcoal.coord((1, 1, 1)), 1.6, 1), .05, .02); charcoal = charcoal.m
bronze = simple('bronze', color=(.42, .25, .12), metal=1., rough=.28)
black = simple('black', color=(.012, .012, .013), rough=.42)
alu = simple('alu', color=(.55, .54, .53), metal=1., rough=.36)
steel = simple('steel', color=(.75, .75, .76), metal=1., rough=.18)
white = simple('white', color=(.80, .79, .77), rough=.45)
gloss = simple('gloss', color=(.82, .81, .80), rough=.16, coat=.4)
def paint(name, c):
    m = M(name).set(color=c, rough=.62); m.bump(m.noise(m.coord(), 220, 3), .04, .002); return m.m
cream = paint('cream', (.52, .445, .355)); ceil = paint('ceil', (.80, .78, .75)); lilac = paint('lilac', (.52, .43, .62)); wallw = paint('wallw', (.62, .57, .50))
plumwall = paint('plum', (.13, .035, .11))
walnut = M('walnut'); v = walnut.coord((1.2, 14, 14)); g = walnut.noise(v, 2.2, 6, .6, .6)
walnut.l(walnut.ramp(g, [(.3, (.030, .014, .008)), (.62, (.10, .048, .024))]), walnut.b.inputs['Base Color']); walnut.set(rough=.3, coat=.3, coatr=.2); walnut = walnut.m
def planks(name, dark, light, w, l, rough, axis=0, gap=.0016):
    m = M(name); rot = (0, 0, math.pi / 2) if axis else (0, 0, 0)
    v = m.coord(rot=rot); br = m.n('ShaderNodeTexBrick', offset=.37, offset_frequency=2)
    for k, x in dict(Scale=1, **{'Mortar Size': gap, 'Mortar Smooth': .3, 'Bias': 0, 'Brick Width': l, 'Row Height': w}).items(): br.inputs[k].default_value = x
    br.inputs['Color1'].default_value = (0, 0, 0, 1); br.inputs['Color2'].default_value = (1, 1, 1, 1); br.inputs['Mortar'].default_value = (.5, .5, .5, 1)
    m.l(v, br.inputs['Vector'])
    # shift the grain per plank
    add = m.n('ShaderNodeVectorMath', operation='MULTIPLY_ADD'); m.l(br.outputs['Color'], add.inputs[0]); add.inputs[1].default_value = (9, 5, 3); m.l(v, add.inputs[2])
    st = m.n('ShaderNodeMapping'); st.inputs['Scale'].default_value = (1.1, 16, 16); m.l(add.outputs[0], st.inputs['Vector'])
    grain = m.noise(st.outputs['Vector'], 2.0, 8, .62, .9)
    col = m.ramp(grain, [(.28, dark), (.7, light)])
    tone = m.ramp(br.outputs['Color'], [(0, .72), (1, 1.0)])
    col = m.mix(1., col, tone, 'MULTIPLY')
    col = m.mix(br.outputs['Fac'], col, tuple(c * .25 for c in dark))
    m.l(col, m.b.inputs['Base Color']); m.set(rough=rough)
    m.l(m.ramp(grain, [(0, rough - .08), (1, rough + .12)]), m.b.inputs['Roughness'])
    inv = m.n('ShaderNodeMath', operation='MULTIPLY_ADD'); m.l(br.outputs['Fac'], inv.inputs[0]); inv.inputs[1].default_value = -1.; m.l(grain, inv.inputs[2])
    m.bump(inv.outputs[0], .12, .003); return m.m
oak = planks('oak', (.20, .105, .048), (.44, .27, .145), .16, 1.5, .34, axis=1)
crate = planks('crate', (.13, .050, .018), (.28, .125, .050), 40, 60, .5, gap=0)
def tiles():
    m = M('marble'); v = m.coord(); br = m.n('ShaderNodeTexBrick', offset=.5)
    for k, x in dict(Scale=1, **{'Mortar Size': .0018, 'Mortar Smooth': .2, 'Brick Width': 1.2, 'Row Height': .6}).items(): br.inputs[k].default_value = x
    br.inputs['Color1'].default_value = (0, 0, 0, 1); br.inputs['Color2'].default_value = (1, 1, 1, 1)
    m.l(v, br.inputs['Vector'])
    add = m.n('ShaderNodeVectorMath', operation='MULTIPLY_ADD'); m.l(br.outputs['Color'], add.inputs[0]); add.inputs[1].default_value = (7, 4, 2); m.l(v, add.inputs[2])
    def vein(scale, width, dist):
        n = m.noise(add.outputs[0], scale, 7, .55, dist); a = m.n('ShaderNodeMath', operation='SUBTRACT'); m.l(n, a.inputs[0]); a.inputs[1].default_value = .5
        b = m.n('ShaderNodeMath', operation='ABSOLUTE'); m.l(a.outputs[0], b.inputs[0]); return m.ramp(b.outputs[0], [(0, 1.), (width, 0.)])
    base = m.mix(vein(.9, .022, 1.4), (.78, .765, .745), (.50, .43, .34)); base = m.mix(m.mix(.65, vein(2.2, .012, .8), (0., 0., 0.)), base, (.55, .50, .44))
    m.l(m.mix(br.outputs['Fac'], base, (.32, .30, .28)), m.b.inputs['Base Color']); m.set(rough=.14, coat=.3, coatr=.05); return m.m
marble = tiles()
def velvet(name, c, tint):
    m = M(name).set(rough=.85, sheen=.55, sheenr=.4, sheenc=(*tint, 1), spec=.12); v = m.coord(); n = m.noise(v, 5, 8, .68, .6)
    m.l(m.ramp(n, [(.32, tuple(x * .55 for x in c)), (.66, c)]), m.b.inputs['Base Color']); m.bump(m.noise(v, 700, 2), .15, .001); return m.m
orange = velvet('orange', (.235, .046, .010), (.95, .42, .18)); ink = velvet('inkfabric', (.02, .018, .022), (.4, .36, .42))
def cloth(name, c, s=900):
    m = M(name).set(color=c, rough=.85, sheen=.25); m.bump(m.noise(m.coord(), s, 2), .12, .001); return m.m
linen = cloth('linen', (.78, .76, .73)); blue = cloth('blue', (.36, .47, .66)); towel = cloth('towel', (.74, .66, .80), 260); curtain = cloth('curtain', (.70, .62, .50))
def thin(name, tint=(1, 1, 1), refl=1.45):
    m = M(name); tr = m.n('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value = (*tint, 1); gl = m.n('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .02
    lw = m.n('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; pw = m.n('ShaderNodeMath', operation='POWER'); m.l(lw.outputs['Facing'], pw.inputs[0]); pw.inputs[1].default_value = 4.5; f = m.n('ShaderNodeMath', operation='MULTIPLY_ADD'); m.l(pw.outputs[0], f.inputs[0]); f.inputs[1].default_value = .6; f.inputs[2].default_value = .035; mx = m.n('ShaderNodeMixShader'); m.l(f.outputs[0], mx.inputs[0]); m.l(tr.outputs[0], mx.inputs[1]); m.l(gl.outputs[0], mx.inputs[2]); m.l(mx.outputs[0], m.o.inputs[0]); return m.m
glass = thin('glass', (.95, .97, .96)); 
def frost():
    m = M('frost'); a = m.n('ShaderNodeBsdfTranslucent'); a.inputs[0].default_value = (.66, .56, .80, 1); d = m.n('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value = (.60, .52, .72, 1)
    r = m.n('ShaderNodeBsdfRefraction'); r.inputs['Roughness'].default_value = .55; r.inputs['IOR'].default_value = 1.02; r.inputs[0].default_value = (.80, .72, .92, 1)
    x = m.n('ShaderNodeMixShader'); x.inputs[0].default_value = .35; m.l(a.outputs[0], x.inputs[1]); m.l(d.outputs[0], x.inputs[2])
    y = m.n('ShaderNodeMixShader'); y.inputs[0].default_value = .45; m.l(x.outputs[0], y.inputs[1]); m.l(r.outputs[0], y.inputs[2]); m.l(y.outputs[0], m.o.inputs[0]); return m.m
frosted = frost()
def leafmat():
    m = M('leaf'); n = m.noise(m.coord(), 6, 3); c = m.ramp(n, [(.3, (.020, .070, .014)), (.7, (.075, .17, .035))]); m.l(c, m.b.inputs['Base Color']); m.set(rough=.38, coat=.15)
    t = m.n('ShaderNodeBsdfTranslucent'); m.l(c, t.inputs[0]); x = m.n('ShaderNodeMixShader'); x.inputs[0].default_value = .22; m.l(m.b.outputs[0], x.inputs[1]); m.l(t.outputs[0], x.inputs[2]); m.l(x.outputs[0], m.o.inputs[0]); return m.m
leaf = leafmat(); stem = simple('stem', color=(.16, .20, .05), rough=.5); soil = simple('soil', color=(.03, .02, .014), rough=.95)
bud = simple('bud', color=(.20, .09, .42), rough=.7, sheen=.4); mirror = simple('mirror', color=(.93, .93, .94), metal=1., rough=.0)
def glow(name, c, p): return simple(name, color=(0, 0, 0), emit=c, power=p, rough=1.)
WARM = (1., .74, .46); SOFT = (1., .86, .70); DAY = (.94, .96, 1.)
warmglow = glow('warmglow', WARM, 14); strip = glow('strip', SOFT, 5); cool = glow('cool', (1., .93, .84), 1.7); screen = glow('screen', (.42, .36, .62), 1.3); signglow = glow('signglow', (.62, .47, .80), 1.5)
bottle = simple('bottle', color=(.50, .22, .06), rough=.08, trans=.9); ceramic = simple('ceramic', color=(.62, .56, .66), rough=.3, coat=.5)
plasma = simple('plasma', color=(.80, .42, .06), rough=.12); blood = simple('blood', color=(.22, .008, .010), rough=.15)
stone = planks('stone', (.075, .07, .075), (.14, .13, .135), .6, .6, .2, gap=.004)

# ---------- shapes ----------
def link(name, me, mat=None, smooth=False, parent=None):
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    if mat: me.materials.append(mat)
    if smooth: me.shade_smooth()
    if parent: o.parent = parent
    return o
def box(name, lo, hi, mat, bevel=.004, parent=None, seg=2):
    lo, hi = Vector(lo), Vector(hi); me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((v.co.x * (hi.x - lo.x), v.co.y * (hi.y - lo.y), v.co.z * (hi.z - lo.z)))
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(hi - lo) * .45), segments=seg, profile=.5, affect='EDGES')
    bm.to_mesh(me); bm.free(); o = link(name, me, mat, bool(bevel), parent); o.location = (lo + hi) / 2
    if bevel: o.modifiers.new('wn', 'WEIGHTED_NORMAL')
    return o
def lathe(name, prof, mat, loc=(0, 0, 0), n=48, parent=None, smooth=True):
    me = bpy.data.meshes.new(name); vs = [(r * math.cos(a), r * math.sin(a), z) for r, z in prof for a in (2 * math.pi * i / n for i in range(n))]
    fs = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(prof) - 1) for i in range(n)]
    me.from_pydata(vs, [], fs); o = link(name, me, mat, smooth, parent); o.location = loc; return o
def tube(name, pts, r, mat, parent=None, smooth=True):
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 4; c.use_fill_caps = True
    sp = c.splines.new('NURBS' if smooth else 'POLY'); sp.points.add(len(pts) - 1)
    for p, q in zip(sp.points, pts): p.co = (*q, 1)
    if smooth: sp.use_endpoint_u = True; sp.order_u = min(4, len(pts))
    o = bpy.data.objects.new(name, c); S.collection.objects.link(o); c.materials.append(mat)
    if parent: o.parent = parent
    return o
def text(body, loc, size, mat, rot=(math.pi / 2, 0, 0), depth=.008, align='CENTER'):
    c = bpy.data.curves.new(body, 'FONT'); c.body = body; c.font = bpy.data.fonts.load(FONT, check_existing=True); c.size = size; c.extrude = depth; c.align_x = align; c.align_y = 'CENTER'
    o = bpy.data.objects.new(body, c); S.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; c.materials.append(mat); return o
def light(kind, loc, power, color=SOFT, size=.1, rot=(0, 0, 0), spot=None, blend=.6, sy=None, vis=False):
    d = bpy.data.lights.new('l', kind); d.energy = power; d.color = color
    if kind == 'AREA': d.size = size; 
    if kind == 'AREA' and sy: d.shape = 'RECTANGLE'; d.size_y = sy
    if kind in ('SPOT', 'POINT'): d.shadow_soft_size = size
    if spot: d.spot_size = math.radians(spot); d.spot_blend = blend
    o = bpy.data.objects.new('l', d); S.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; o.visible_camera = vis; o.visible_glossy = vis or kind != 'AREA'; return o
def empty(loc, rz=0):
    o = bpy.data.objects.new('e', None); S.collection.objects.link(o); o.location = loc; o.rotation_euler = (0, 0, rz); return o

L, R, H, D = -2.6, 3.2, 3.0, 8.0   # lounge walls, height, depth
# ---------- outside ----------
box('walk', (-9, -9, -.1), (9, -.02, 0), stone, 0)
FX0, FX1 = -.2, 2.9   # glass front
box('facL', (-9, -.18, 0), (FX0, 0, 5.4), charcoal, 0); box('facR', (FX1, -.18, 0), (9, 0, 5.4), charcoal, 0); box('facT', (FX0, -.18, 3.12), (FX1, 0, 5.4), charcoal, 0)
for x in (-6.2, -5, -3.8, -2.6, -1.4, 3.6, 4.8): box('seam', (x - .006, -.192, 0), (x + .006, -.17, 5.4), bronze, 0)
box('sign', (FX0 + .03, -.30, 2.56), (FX1 - .03, -.05, 3.10), lilac, .006)
text('LAVENDER AESTHETICS', ((FX0 + FX1) / 2, -.312, 2.90), .30, black); text('SKIN CARE CLINIC', ((FX0 + FX1) / 2, -.312, 2.67), .125, black)
box('signlamp', (FX0 + .1, -.62, 3.13), (FX1 - .1, -.58, 3.16), black, .004)
light('AREA', ((FX0 + FX1) / 2, -.60, 3.12), 15, WARM, 2.7, (math.radians(24), 0, 0), sy=.04)
def frame(x0, x1, y, h, parent=None, w=.05, d=.05, pane=glass, handle=None):
    box('f', (x0, y - d / 2, 0), (x0 + w, y + d / 2, h), alu, .003, parent); box('f', (x1 - w, y - d / 2, 0), (x1, y + d / 2, h), alu, .003, parent)
    box('f', (x0, y - d / 2, h - w), (x1, y + d / 2, h), alu, .003, parent); box('f', (x0, y - d / 2, 0), (x1, y + d / 2, .09), alu, .003, parent)
    box('p', (x0 + w, y - .004, .09), (x1 - w, y + .004, h - w), pane, 0, parent)
    if handle is not None: tube('h', [(handle, y - d / 2 - .045, .85), (handle, y - d / 2 - .045, 1.45)], .012, steel, parent, False)
frame(FX0, .72, -.09, 2.54); doorA = empty((0, 0, 0)); frame(.70, 1.92, -.03, 2.54, doorA, handle=.80); frame(1.90, FX1, -.09, 2.54)
box('mat', (.6, .25, 0), (2.1, 1.15, .012), ink, .004)
# ---------- lounge ----------
box('floor', (L, 0, -.1), (R, 6.0, 0), oak, 0); box('floor2', (L, 6.0, -.1), (R, D, 0), marble, 0); box('trim', (L, 5.99, -.05), (R, 6.01, .002), bronze, 0)
box('ceil', (L - .2, 0, H), (R + .2, D, H + .1), ceil, 0)
box('wallL', (L - .1, 0, 0), (L, D, H), charcoal, 0); box('wallR', (R, 0, 0), (R + .1, D, H), cream, 0)
for i in range(9): box('seam', (L - .02, .5 + i * .9 - .005, 0), (L + .004, .5 + i * .9 + .005, H), bronze, 0)
for z in (.95,): box('seamh', (L - .02, 0, z - .004), (L + .003, D, z + .004), bronze, 0)
box('skirt', (L, 0, 0), (L + .014, D, .09), black, .002); box('skirtR', (R - .014, 0, 0), (R, D, .09), white, .002)
def sconce(x, y, z, side=1):
    e = empty((x + side * .095, y, z)); prof = [(.062, -.15), (.020, 0), (.062, .15)]
    lathe('sc', prof, black, n=40, parent=e); lathe('sci', [(.058, -.149), (.017, -.004)], bronze, n=40, parent=e); lathe('sci', [(.017, .004), (.058, .149)], bronze, n=40, parent=e)
    box('arm', (-.10 * side if side > 0 else 0, -.012, -.012), (0 if side > 0 else .10, .012, .012), black, .002, e)
    for s in (1, -1):
        lathe('bulb', [(0, s * .10), (.034, s * .104), (.034, s * .112), (0, s * .116)], warmglow, n=16, parent=e)
        light('SPOT', (x + side * .095, y, z + s * .13), 60, WARM, .015, (math.pi if s > 0 else 0, 0, 0), 96, .7)
for y in (1.85, 3.65, 5.45): sconce(L, y, 1.78)
def track(x, y0, y1):
    box('tr', (x - .05, y0, H - .012), (x + .05, y1, H + .002), black, .002); 
    for y in [y0 + .35 + i * 1.15 for i in range(int((y1 - y0 - .3) / 1.15) + 1)]:
        lathe('can', [(.0, 0), (.036, 0), (.036, -.12), (.030, -.12), (.028, -.10)], black, (x, y, H - .02), 24); lathe('lens', [(0, -.104), (.028, -.104)], warmglow, (x, y, H - .02), 20)
        light('SPOT', (x, y, H - .16), 58, SOFT, .03, (0, 0, 0), 74, .8)
track(-1.2, .5, 6.9); track(1.7, .5, 6.9)
box('strip', (.22, .8, H - .006), (.28, 6.6, H + .002), strip, 0); light('AREA', (.25, 3.7, H - .03), 58, SOFT, .08, sy=5.8)
def chair(x, y, rz, mat=orange, cushion=True, s=1.):
    e = empty((x, y, 0), rz); e.scale = (s,) * 3; me = bpy.data.meshes.new('shell'); bm = bmesh.new(); N = 36; rows = []
    # back shell: open toward -y
    for i in range(N + 1):
        a = math.radians(-38 + (256) * i / N); t = abs(i / N - .5) * 2; top = .76 - .15 * (t ** 2.4); ring = []
        for r, z in ((.335, .16), (.335, .34), (.330, top - .05), (.352, top - .008), (.385, top), (.418, top - .012), (.436, top - .06), (.425, .34), (.405, .14)):
            sx = 1.03; ring.append(bm.verts.new((r * sx * math.cos(a), r * math.sin(a) * 1.0, z)))
        rows.append(ring)
    for a, b in zip(rows, rows[1:]):
        for j in range(len(a)): bm.faces.new((a[j], b[j], b[(j + 1) % len(a)], a[(j + 1) % len(a)]))
    bm.faces.new(rows[0]); bm.faces.new(rows[-1][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free()
    o = link('shell', me, mat, True, e); m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 2
    def pad(z0, z1, r, puff, name='seat', mt=mat):
        me = bpy.data.meshes.new(name); bm = bmesh.new(); K = 40; rr = []
        for f, z in ((.0, z0), (.90, z0), (.99, z0 + .02), (1., (z0 + z1) / 2), (.985, z1 - .022), (.90, z1), (.55, z1 + puff), (0, z1 + puff * 1.15)):
            rr.append([bm.verts.new((r * f * math.copysign(abs(math.cos(2 * math.pi * i / K)) ** .72, math.cos(2 * math.pi * i / K)), r * f * math.copysign(abs(math.sin(2 * math.pi * i / K)) ** .72, math.sin(2 * math.pi * i / K)) - .03, z)) for i in range(K)] if f else [bm.verts.new((0, -.03, z))])
        for a, b in zip(rr, rr[1:]):
            for i in range(K):
                q = [a[i % len(a)], a[(i + 1) % len(a)], b[(i + 1) % len(b)], b[i % len(b)]]; q = list(dict.fromkeys(q)); 
                if len(q) > 2: bm.faces.new(q)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free(); o = link(name, me, mt, True, e); m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 1; return o
    pad(.12, .29, .335, 0); pad(.295, .43, .325, .022)
    for px, py in ((.24, .22), (-.24, .22), (.24, -.27), (-.24, -.27)): lathe('leg', [(.0, 0), (.013, 0), (.018, .14), (0, .14)], bronze, (px, py, 0), 16, e)
    if cushion:
        c = box('cush', (-.18, .06, .44), (.18, .17, .74), ink, .05, e, 5); c.rotation_euler = (math.radians(-14), 0, math.radians(random.uniform(-8, 8))); mm = c.modifiers.new('s', 'SUBSURF'); mm.levels = mm.render_levels = 1
    return e
# armchairs face the middle of the room (shell opens toward -y, so rotate)
for i, y in enumerate((3.15, 4.05, 4.95)): chair(L + .62, y, math.radians(90 + (3, -5, 2)[i]), cushion=i != 1)
for i, y in enumerate((3.4, 4.35)): chair(R - .62, y, math.radians(-90 + (-4, 6)[i]), cushion=i == 0)
def table(x, y):
    e = empty((x, y, 0), .05); box('top', (-.32, -.55, .36), (.32, .55, .40), walnut, .006, e); box('gl', (-.25, -.48, .399), (.25, .48, .405), black, .002, e); box('low', (-.29, -.52, .12), (.29, .52, .145), walnut, .004, e)
    for a in (-.29, .25):
        for b in (-.52, .48): box('lg', (a, b, 0), (a + .04, b + .04, .36), walnut, .003, e)
    for i in range(4): o = box('mag', (-.13, -.36 + i * .004, .406 + i * .006), (.09, -.06 + i * .004, .411 + i * .006), (lilac, white, plumwall, white)[i], .001, e); o.rotation_euler = (0, 0, .1 * i - .1)
    lathe('cup', [(0, .406), (.026, .406), (.036, .49), (.033, .49), (.024, .412), (0, .412)], gloss, (.08, .22, 0), 32, e); lathe('tea', [(0, .478), (.032, .478)], walnut, (.08, .22, 0), 32, e)
table(L + 1.62, 4.05)
def palm(x, y, z, n=11, scale=1., seed=1):
    rnd = random.Random(seed); vs, fs = [], []; e = empty((x, y, z)); e.scale = (scale,) * 3
    for k in range(n):
        az = 2 * math.pi * k / n + rnd.uniform(-.25, .25); lean = rnd.uniform(.25, .85); ln = rnd.uniform(.95, 1.45); pts = []
        for i in range(17):
            t = i / 16; r = lean * ln * (t ** 1.5) * .72; h = ln * (t - .42 * lean * t ** 2.6); pts.append(Vector((r * math.cos(az) + .03 * math.cos(az), r * math.sin(az) + .03 * math.sin(az), h)))
        tube('rachis', [tuple(p) for p in pts[::2]], .0055, stem, e)
        side = Vector((-math.sin(az), math.cos(az), 0))
        for i in range(5, 17):
            for sub in (0, .5):
                if i == 16 and sub: continue
                p = pts[i] if not sub else (pts[i] + pts[i + 1]) / 2; d = (pts[min(i + 1, 16)] - pts[max(i - 1, 0)]).normalized(); t = (i + sub) / 16; L_ = .33 * math.sin(math.pi * min(1, .22 + .80 * (t - .28) / .72)) ** .8 + .05
                for sgn in (1, -1):
                    out = (side * sgn * .86 + d * .62 + Vector((0, 0, .10 + rnd.uniform(-.1, .1)))).normalized(); up = out.cross(d).normalized() * sgn; w = .0135; q = len(vs); wd = d * w
                    for f, ww in ((0, .35), (.25, 1.), (.6, .85), (1., .04)):
                        c = p + out * (L_ * f) + Vector((0, 0, -.16 * L_ * f * f * 1.6)); vs += [c - wd * ww + Vector((0, 0, .003)), c + Vector((0, 0, -.002)), c + wd * ww + Vector((0, 0, .003))]
                    for a in range(3): fs += [(q + a * 3, q + a * 3 + 1, q + a * 3 + 4, q + a * 3 + 3), (q + a * 3 + 1, q + a * 3 + 2, q + a * 3 + 5, q + a * 3 + 4)]
    me = bpy.data.meshes.new('palm'); me.from_pydata(vs, [], fs); link('palm', me, leaf, True, e); return e
def planter(x0, y0, x1, y1, h, count):
    n = 4; 
    for i in range(n): box('slat', (x0, y0, i * h / n + .004), (x1, y1, (i + 1) * h / n - .004), crate, .004)
    box('soil', (x0 + .03, y0 + .03, h - .05), (x1 - .03, y1 - .03, h + .002), soil, 0)
    for i in range(count): t = (i + .5) / count; palm(x0 + (x1 - x0) * (t if x1 - x0 > y1 - y0 else .5), y0 + (y1 - y0) * (t if y1 - y0 >= x1 - x0 else .5), h - .02, 12, .92 + .1 * (i % 2), 11 + i)
planter(R - .52, 1.35, R - .06, 2.75, .56, 3); planter(L + .06, 6.35, L + .5, 7.6, .56, 2)
# reception
DX0, DX1, DY = -1.35, .75, 6.75
box('desk', (DX0, DY, 0), (DX1, DY + .08, 1.06), white, .004); box('deskb', (DX0, DY + .08, 0), (DX0 + .06, DY + .65, 1.06), white, .004); box('deskc', (DX1 - .06, DY + .08, 0), (DX1, DY + .65, 1.06), white, .004)
box('deskt', (DX0 - .03, DY - .05, 1.06), (DX1 + .03, DY + .30, 1.10), walnut, .004); box('kick', (DX0 + .02, DY - .004, 0), (DX1 - .02, DY, .08), black, 0)
for i in range(1, 6): box('groove', (DX0 + i * .35 - .003, DY - .003, .1), (DX0 + i * .35 + .003, DY + .01, 1.05), bronze, 0)
box('mon', (-.75, DY + .42, 1.02), (-.25, DY + .45, 1.34), black, .006); box('monst', (-.53, DY + .43, .8), (-.47, DY + .46, 1.05), black, .003)
lathe('vase', [(0, 0), (.045, 0), (.065, .06), (.05, .15), (.032, .19), (.036, .21), (.030, .21), (.028, .19)], ceramic, (.42, DY + .12, 1.10), 40)
def lavender(x, y, z, n=22, h=.30, seed=3):
    rnd = random.Random(seed); e = empty((x, y, z)); vs, fs = [], []
    for k in range(n):
        az = rnd.uniform(0, 6.28); ln = h * rnd.uniform(.8, 1.15); lean = rnd.uniform(.05, .45); top = Vector((ln * lean * math.cos(az), ln * lean * math.sin(az), ln)); tube('st', [(0, 0, 0), tuple(top * .5 + Vector((0, 0, .02))), tuple(top)], .0012, stem, e)
        for i in range(16):
            for j in range(5):
                a = 1.2566 * j + i * .6; t = .70 + .36 * i / 16; c = top * t + Vector((math.cos(a) * .0075, math.sin(a) * .0075, rnd.uniform(-.002, .002))) * (1.15 - .5 * i / 16); s = .0058; q = len(vs)
                vs += [c + Vector(v) * s for v in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1.5), (0, 0, -1.2))]; fs += [(q + a_, q + b_, q + c_) for a_, b_, c_ in ((0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5))]
    me = bpy.data.meshes.new('buds'); me.from_pydata(vs, [], fs); link('buds', me, bud, True, e)
lavender(.42, DY + .12, 1.28)
# partition: solid wall behind reception with their sign, sliding frosted panel to the right
PX0, PX1 = 1.05, 2.35
box('part', (L, D, 0), (PX0, D + .1, H), wallw, 0); box('part', (PX1, D, 0), (R, D + .1, H), wallw, 0); box('part', (PX0, D, 2.45), (PX1, D + .1, H), wallw, 0); box('part2', (R, D, 0), (3.9, D + .1, H), wallw, 0)
box('panel', (-1.55, D - .05, 1.30), (.70, D - .02, 2.25), lilac, .006); text('LAVENDER AESTHETICS', (-.425, D - .058, 1.88), .245, black); text('SKIN CARE CLINIC', (-.425, D - .058, 1.67), .115, black)
light('AREA', (-.42, D - .32, 2.86), 20, WARM, 2.0, (math.radians(24), 0, 0), sy=.05)
box('fr', (PX0 - .05, D - .03, 0), (PX0, D + .13, 2.5), alu, .003); box('fr', (PX1, D - .03, 0), (PX1 + .05, D + .13, 2.5), alu, .003); box('fr', (PX0 - .05, D - .03, 2.45), (PX1 + .05, D + .13, 2.5), alu, .003)
doorB = empty((0, 0, 0)); frame(PX0, PX1, D + .15, 2.45, doorB, .05, .04, frosted, handle=PX0 + .10)
# ---------- treatment room ----------
TX0, TX1, TY0, TY1 = -1.6, 3.9, D + .1, 13.0
box('tfloor', (TX0, D + .02, -.1), (TX1, TY1, 0), marble, 0); box('tceil', (TX0, D + .05, 2.9), (TX1, TY1, 3.0), ceil, 0)
box('twl', (TX0 - .1, D + .05, 0), (TX0, TY1, 3), cream, 0); box('twr', (TX1, D + .05, 0), (TX1 + .1, TY1, 3), cream, 0); box('twb', (TX0, TY1, 0), (TX1, TY1 + .1, 3), cream, 0)
for a in ((TX0, TY0, TX0 + .014, TY1), (TX1 - .014, TY0, TX1, TY1), (TX0, TY1 - .014, TX1, TY1)): box('sk', (a[0], a[1], 0), (a[2], a[3], .09), white, .002)
for x in (.2, 2.7):
    box('pan', (x - .3, 9.1, 2.892), (x + .3, 10.3, 2.902), cool, 0); light('AREA', (x, 9.7, 2.87), 13, SOFT, .6, sy=1.2)
    box('pan', (x - .3, 11.2, 2.892), (x + .3, 12.4, 2.902), cool, 0); light('AREA', (x, 11.8, 2.87), 8, SOFT, .6, sy=1.2)
def drape(x0, x1, y, z1, axis='x', mat=curtain, amp=.035, waves=11, z0=.02):
    me = bpy.data.meshes.new('drape'); n = waves * 14; vs = []; fs = []; rnd = random.Random(4); ph = [rnd.uniform(-.6, .6) for _ in range(waves + 2)]
    for j, z in enumerate((z0, z0 + .6, z1 - .5, z1)):
        for i in range(n + 1):
            t = i / n; k = t * waves; w = math.sin(2 * math.pi * k + ph[int(k)] * .7) * amp * (1.15 - .35 * z / z1); u = x0 + (x1 - x0) * t; vs.append((u, y + w, z) if axis == 'x' else (y + w, u, z))
    for j in range(3): fs += [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for i in range(n)]
    me.from_pydata(vs, [], fs); return link('drape', me, mat, True)
drape(TY0 + .05, 11.2, TX0 + .16, 2.72, 'y'); tube('rail', [(TX0 + .16, TY0, 2.75), (TX0 + .16, 11.4, 2.75)], .014, steel, None, False)
# bed
BX0, BX1, BY0, BY1 = 2.05, 2.80, 9.75, 11.70
bed = empty((0, 0, 0)); box('bb', (BX0 + .12, BY0 + .2, .06), (BX1 - .12, BY1 - .2, .50), white, .02); box('bk', (BX0 + .16, BY0 + .24, 0), (BX1 - .16, BY1 - .24, .06), black, 0)
box('mat1', (BX0, BY0, .52), (BX1, BY1 - .62, .66), linen, .045, None, 5); hd = box('mat2', (BX0, BY1 - .60, .56), (BX1, BY1, .70), linen, .045, None, 5); hd.rotation_euler = (math.radians(14), 0, 0); hd.location.z += .05
def sheet():
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=90, y_subdivisions=110, size=1, location=((BX0 + BX1) / 2, BY0 + .62, .80)); o = bpy.context.object; o.scale = (1.22, 1.38, 1); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    for v in o.data.vertices: v.co.z += .03 * math.sin(v.co.x * 9 + v.co.y * 4) + random.uniform(-.004, .004)
    o.data.materials.append(blue); o.data.shade_smooth(); c = o.modifiers.new('cl', 'CLOTH'); c.settings.quality = 6; c.settings.mass = .25; c.settings.bending_stiffness = .4; c.collision_settings.use_self_collision = False; c.collision_settings.distance_min = .006
    cols = [x for x in S.objects if x.name.split('.')[0] in ('mat1', 'bb')]
    for x in cols: x.modifiers.new('col', 'COLLISION'); x.collision.thickness_outer = .006; x.collision.cloth_friction = 40
    S.frame_start, S.frame_end = 1, 60
    for f in range(1, 61): S.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me; 
    for x in cols: x.modifiers.remove(x.modifiers['col'])
    s = o.modifiers.new('so', 'SOLIDIFY'); s.thickness = .003; s = o.modifiers.new('ss', 'SUBSURF'); s.levels = s.render_levels = 1; S.frame_set(1); return o
sheet()
pil = box('pillow', (BX0 + .12, BY1 - .52, .74), (BX1 - .12, BY1 - .16, .85), towel, .05, None, 6); pil.rotation_euler = (math.radians(14), 0, 0)
def roll(x, y, z, r, w, mat, axis='x'):
    pts = [(r * (1 - .72 * i / 60) * math.cos(i * .33), r * (1 - .72 * i / 60) * math.sin(i * .33)) for i in range(61)]; me = bpy.data.meshes.new('roll'); vs = [(s * w / 2, a, b) if axis == 'x' else (a, s * w / 2, b) for s in (-1, 1) for a, b in pts]; me.from_pydata(vs, [], [(i, i + 1, 62 + i, 61 + i) for i in range(60)]); o = link('roll', me, mat, True); o.location = (x, y, z + r); m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = .011; m = o.modifiers.new('b', 'SUBSURF'); m.levels = m.render_levels = 1; return o
# facial trolley
def trolley(x, y, rz=0):
    e = empty((x, y, 0), rz)
    for a in (-.21, .21):
        for b in (-.17, .17): tube('pole', [(a, b, .06), (a, b, .98)], .010, steel, e, False); lathe('wheel', [(0, 0), (.022, 0), (.026, .02), (.022, .05), (0, .05)], black, (a, b, 0), 20, e)
    for z in (.22, .58, .90): box('sh', (-.23, -.19, z), (.23, .19, z + .02), gloss, .004, e)
    box('unit', (-.19, -.15, .92), (.19, .15, 1.13), gloss, .03, e, 4); s = box('scr', (-.12, -.156, .97), (.12, -.148, 1.09), screen, .006, e)
    for i in range(3): lathe('knob', [(.0, .0), (.017, .0), (.017, .014), (0, .014)], steel, (-.15 + i * .15, 0, 0), 24, e).location = (-.09 + i * .09, 0, 1.13)
    for i in range(4): lathe('btl', [(0, 0), (.026, 0), (.028, .01), (.028, .085), (.012, .10), (.012, .125), (0, .125)], bottle if i % 2 else ceramic, (-.14 + i * .092, .02, .60), 28, e)
    for i in range(3):
        lathe('hp', [(0, 0), (.007, 0), (.013, .03), (.015, .12), (.010, .15), (0, .15)], steel if i else white, (.215, -.10 + i * .1, 1.0), 20, e); tube('hose', [(.215, -.10 + i * .1, 1.0), (.27, -.10 + i * .1, .86), (.30, -.05 + i * .05, .62), (.24, 0, .52), (.18, .05, .68), (.17, .10, .93)], .0055, black if i else white, e)
    return e
trolley(1.62, 11.15, math.radians(20))
# magnifier lamp over the bed
light('SPOT', (2.70, 11.17, 1.57), 26, SOFT, .09, (0, 0, 0), 100, .9)
tube('arm', [(3.25, 11.75, 0), (3.25, 11.75, 1.62)], .014, steel, None, False); tube('arm2', [(3.25, 11.75, 1.62), (3.0, 11.5, 1.86), (2.74, 11.22, 1.62)], .010, steel, None, False); lathe('lb', [(0, 0), (.17, 0), (.17, .03), (0, .03)], white, (3.25, 11.75, 0), 40)
rg = lathe('ring', [(.085, -.012), (.125, -.014), (.13, 0), (.125, .016), (.085, .014)], white, (2.70, 11.17, 1.60), 56); rg.rotation_euler = (.25, -.2, 0); r2 = lathe('ringl', [(.09, -.0145), (.12, -.0155)], cool, (2.70, 11.17, 1.60), 56); r2.rotation_euler = (.25, -.2, 0)
# poster in their colours, with no face or offer on it
box('post', (TX1 - .03, 9.5, 1.15), (TX1 - .005, 11.0, 2.15), lilac, .004); text('LAVENDER AESTHETICS', (TX1 - .036, 10.25, 1.76), .165, black, (math.pi / 2, 0, -math.pi / 2)); text('SKIN CARE CLINIC', (TX1 - .036, 10.25, 1.60), .08, black, (math.pi / 2, 0, -math.pi / 2))
# vanity and mirror
VX = .75
box('van', (VX - .85, TY1 - .46, .62), (VX + .85, TY1, .82), walnut, .004); box('vant', (VX - .88, TY1 - .49, .82), (VX + .88, TY1, .855), marble, .004)
box('vl', (VX - .001, TY1 - .463, .63), (VX + .001, TY1 - .455, .81), black, 0)
def arch(w, z0, z1, y, mat, grow=0, depth=.0):
    r = w / 2 + grow; zc = z1 - w / 2; pts = [(VX - r, z0 - grow), (VX + r, z0 - grow)] + [(VX + r * math.cos(a), zc + r * math.sin(a)) for a in (math.pi * i / 40 for i in range(41))]; me = bpy.data.meshes.new('arch'); bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, z)) for x, z in pts])
    if depth: 
        g = bmesh.ops.extrude_face_region(bm, geom=[f]); [setattr(v, 'co', v.co + Vector((0, depth, 0))) for v in g['geom'] if isinstance(v, bmesh.types.BMVert)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me); bm.free(); return link('arch', me, mat)
arch(1.05, 1.02, 2.38, TY1 - .046, mirror); arch(1.05, 1.02, 2.38, TY1 - .044, bronze, .012, .022); arch(1.05, 1.02, 2.38, TY1 - .012, warmglow if False else strip, -.02, .004)
for sx in (-1, 1): light('AREA', (VX + sx * .60, TY1 - .03, 1.7), 7, WARM, .05, (math.pi / 2, 0, 0), sy=1.1)
light('AREA', (VX, TY1 - .75, 2.80), 16, SOFT, .9, (math.radians(-18), 0, 0), sy=.1)
lathe('vase2', [(0, 0), (.04, 0), (.055, .05), (.045, .13), (.028, .17), (.032, .19), (.027, .19), (.025, .17)], ceramic, (VX + .56, TY1 - .24, .855), 40); lavender(VX + .56, TY1 - .24, 1.0, 26, .30, 9)
for i, (dx, dy, h) in enumerate(((-.62, -.20, 1.), (-.52, -.26, .8), (-.70, -.30, .7))): lathe('vb', [(0, 0), (.028, 0), (.030, .008), (.030, .10 * h), (.013, .115 * h), (.013, .15 * h), (0, .15 * h)], bottle if i != 1 else gloss, (VX + dx, TY1 + dy, .855), 30)
for i in range(3): box('tw', (VX + .02, TY1 - .36, .857 + i * .034), (VX + .30, TY1 - .14, .889 + i * .034), towel if i != 1 else linen, .014, None, 4)
bw = lathe('bowl', [(0, 0), (.06, 0), (.13, .05), (.135, .055), (.125, .055), (.06, .012), (0, .012)], ceramic, (VX - .26, TY1 - .28, .855), 48)
# world: dusk
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; bg = next(n for n in W.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.10, .15, .30, 1); bg.inputs[1].default_value = .5
light('AREA', (0, -9, 5), 90, (.55, .68, 1.), 7, (math.radians(62), 0, 0), sy=4)
for x in (-3.2, -1.0): light('SPOT', (x, -.55, 3.4), 30, WARM, .03, (math.radians(9), 0, 0), 60, .7)
def globe(x, y, z): lathe('g', [(0, -.05)] + [(.05 * math.sin(math.pi * i / 12), -.05 * math.cos(math.pi * i / 12)) for i in range(1, 13)], warmglow, (x, y, z), 20)
# ---------- render settings ----------
def setup(w, h, spp):
    S.render.engine = 'CYCLES'; p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = d.type == 'METAL'
    c = S.cycles; c.device = 'GPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 8; c.diffuse_bounces = 4; c.glossy_bounces = 4; c.transmission_bounces = 6; c.transparent_max_bounces = 12; c.sample_clamp_indirect = 6; c.caustics_reflective = c.caustics_refractive = False; c.blur_glossy = .6
    try: c.denoising_use_gpu = True
    except Exception: pass
    S.render.use_persistent_data = True; S.render.resolution_x, S.render.resolution_y = w, h; S.render.resolution_percentage = 100
    S.view_settings.view_transform = 'AgX'
    try: S.view_settings.look = 'AgX - Medium High Contrast'
    except Exception: pass
    S.view_settings.exposure = EXPO; S.render.image_settings.file_format = 'PNG' 
EXPO = 1.1
cam = bpy.data.cameras.new('c'); C = bpy.data.objects.new('c', cam); S.collection.objects.link(C); S.camera = C; cam.sensor_width = cam.sensor_height = 36; cam.clip_start = .03
def look(p, t, lens=24, sx=0, sy=0, focus=None, fstop=4):
    C.location = p; C.rotation_euler = (Vector(t) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); cam.lens = lens; cam.shift_x, cam.shift_y = sx, sy; cam.dof.use_dof = focus is not None
    if focus is not None: cam.dof.focus_distance = focus; cam.dof.aperture_fstop = fstop

def room(ox, wall=None, floor=None):
    wall = wall or cream; box('sf', (ox - 3, -2, -.1), (ox + 3, 4, 0), floor or marble, 0); box('sw', (ox - 3, 3, 0), (ox + 3, 3.1, 3), wall, 0); box('swl', (ox - 3.1, -2, 0), (ox - 3, 4, 3), wall, 0); box('swr', (ox + 3, -2, 0), (ox + 3.1, 4, 3), wall, 0); box('sc', (ox - 3, -2, 2.95), (ox + 3, 4, 3.05), ceil, 0); box('sk', (ox - 3, 2.986, 0), (ox + 3, 3, .09), white, .002); box('sb', (ox - 3, -2.1, 0), (ox + 3, -2, 3), wall, 0)
def sets():
    # laser: a tower machine beside a bed end
    X = 20.; room(X); light('AREA', (X - 1.6, .6, 2.85), 42, SOFT, .9, (0, math.radians(-18), 0)); light('AREA', (X + 1.8, 2.0, 2.85), 16, WARM, .5)
    e = empty((X + .55, 1.55, 0), math.radians(-24)); box('lb', (-.23, -.30, .10), (.23, .30, .98), gloss, .05, e, 6); box('lf', (-.18, -.306, .16), (.18, -.29, .62), ink, .03, e, 4); box('lh', (-.21, -.24, .98), (.21, .22, 1.10), charcoal, .04, e, 5)
    sc = box('ls', (-.20, -.025, -.14), (.20, .025, .14), black, .02, e, 4); sc.location = (0, -.10, 1.30); sc.rotation_euler = (math.radians(-20), 0, 0); sd = box('ld', (-.175, -.030, -.115), (.175, -.024, .115), screen, .008, e); sd.location = (0, -.1254, 1.3092); sd.rotation_euler = (math.radians(-20), 0, 0); tube('ln', [(0, -.06, 1.06), (0, -.07, 1.22)], .03, black, e, False)
    for a in (-.18, .18):
        for b in (-.24, .24): lathe('lw', [(0, 0), (.035, 0), (.04, .03), (.035, .07), (0, .07)], black, (a, b, .02), 24, e)
    h = empty((-.33, -.10, .93)); h.parent = e; h.rotation_euler = (.25, .1, 0); lathe('hg', [(0, -.14), (.022, -.14), (.026, -.08), (.024, .02), (.036, .07), (.036, .13), (.030, .135), (0, .135)], gloss, (0, 0, 0), 32, h); lathe('hr', [(.0365, .085), (.0372, .09), (.0372, .10), (.0365, .105)], bronze, (0, 0, 0), 32, h); box('hold', (-.29, -.16, .86), (-.21, -.04, .90), black, .01, e)
    tube('hs', [(-.33, -.08, .80), (-.36, -.10, .55), (-.40, -.02, .30), (-.33, .12, .22), (-.24, .18, .42), (-.22, .16, .70)], .016, black, e)
    box('bd', (X - 2.2, 1.5, .10), (X - .55, 2.2, .52), white, .02); box('bm', (X - 2.3, 1.42, .54), (X - .46, 2.28, .68), linen, .045, None, 5)
    for i in range(3): box('tw', (X - .98, 1.62, .685 + i * .05), (X - .60, 1.95, .733 + i * .05), towel if i != 1 else linen, .02, None, 5)
    gx = empty((X - 1.30, 1.72, .70), .5)
    for q in (-1, 1): lathe('gg', [(0, 0), (.030, 0), (.034, .012), (.030, .022), (0, .024)], black, (q * .036, 0, 0), 32, gx)
    tube('gb', [(-.012, 0, .014), (0, .006, .02), (.012, 0, .014)], .003, black, gx); tube('gs', [(.07, 0, .01), (.10, .08, .008), (.02, .16, .006), (-.08, .14, .006), (-.07, 0, .01)], .003, ink, gx)
    # prp: tubes in a rack with a centrifuge behind
    X = 40.; room(X); box('ct', (X - 1.4, .9, .84), (X + 1.4, 1.7, .88), marble, .004); box('cb', (X - 1.4, .94, 0), (X + 1.4, 1.7, .84), walnut, .003); box('cw', (X - 3, 1.7, 0), (X + 3, 1.8, 3), cream, 0); light('AREA', (X - 1.0, .4, 2.2), 26, SOFT, .8, (math.radians(20), math.radians(-24), 0)); light('AREA', (X + .9, 1.5, 1.9), 7, WARM, .3)
    def rack(x, y):
        for z in (.905, .945): box('rk', (x - .125, y - .032, z), (x + .125, y + .032, z + .005), gloss, .002)
        for a in (-.12, .12): box('re', (x + a - .004, y - .032, .88), (x + a + .004, y + .032, .95), gloss, .002)
        tg = thin('tubeglass', (.97, .98, .97))
        for i in range(5):
            u = x - .088 + i * .044; full = i != 3; lathe('tb', [(0, .885), (.0075, .888), (.0088, .897), (.0088, 1.0)], tg, (u, y, 0), 28); lathe('cp', [(.0098, .995), (.0105, .998), (.0105, 1.018), (.0092, 1.021), (0, 1.021)], plumwall, (u, y, 0), 28)
            lathe('bl', [(0, .887), (.0070, .890), (.0082, .898), (.0082, .930), (0, .930)], blood, (u, y, 0), 28); lathe('gl', [(0, .9305), (.0082, .9305), (.0082, .9335), (0, .9335)], linen, (u, y, 0), 28); lathe('pl', [(0, .934), (.0082, .934), (.0082, .972 - .004 * (i % 2)), (0, .972 - .004 * (i % 2))], plasma, (u, y, 0), 28)
    rack(X + .10, 1.08); ce = empty((X + .52, 1.40, .88), -.3); box('ce', (-.20, -.17, .02), (.20, .17, .20), gloss, .05, ce, 6); lathe('cl', [(.165, .20), (.165, .225), (.14, .25), (0, .262)], charcoal, (0, .01, 0), 56, ce); box('cs', (-.09, -.174, .07), (.09, -.166, .13), screen, .006, ce); lathe('ck', [(0, 0), (.02, 0), (.02, .015), (0, .015)], steel, (0, 0, 0), 28, ce).matrix_local = Matrix.Translation((.14, -.17, .10)) @ Matrix.Rotation(math.pi / 2, 4, 'X')
    box('tray', (X - .34, .99, .88), (X - .08, 1.17, .888), steel, .003); box('gz', (X - .31, 1.02, .889), (X - .23, 1.10, .905), linen, .004); box('gz', (X - .305, 1.023, .906), (X - .228, 1.097, .918), linen, .004); lathe('sb', [(0, 0), (.028, 0), (.030, .008), (.030, .09), (.013, .105), (.013, .14), (0, .14)], bottle, (X - .18, 1.44, .88), 32); lathe('sb', [(0, 0), (.028, 0), (.030, .008), (.030, .07), (.013, .085), (.013, .115), (0, .115)], ceramic, (X - .28, 1.47, .88), 32)
    # consult: a desk with two armchairs
    X = 60.; room(X, None, oak); box('pw', (X - 3, 2.94, 0), (X + 3, 2.99, 3), charcoal, 0)
    for i in range(7): box('seam', (X - 2.7 + i * .9 - .005, 2.93, 0), (X - 2.7 + i * .9 + .005, 2.95, 3), bronze, 0)
    for x in (-1.35, 1.35):
        e = empty((X + x, 2.84, 1.80)); lathe('sc', [(.062, -.15), (.020, 0), (.062, .15)], black, n=40, parent=e)
        for q in (1, -1): lathe('bulb', [(0, q * .10), (.034, q * .104), (.034, q * .112), (0, q * .116)], warmglow, n=16, parent=e); light('SPOT', (X + x, 2.84, 1.80 + q * .13), 60, WARM, .015, (math.pi if q > 0 else 0, 0, 0), 96, .7)
    box('dt', (X - .85, 1.35, .72), (X + .85, 2.05, .76), walnut, .006); box('dl', (X - .80, 1.45, 0), (X - .76, 1.95, .72), black, .003); box('dl', (X + .76, 1.45, 0), (X + .80, 1.95, .72), black, .003); box('dm', (X - .76, 1.88, .30), (X + .76, 1.90, .72), walnut, .003)
    chair(X - .48, .72, math.radians(168)); chair(X + .55, .66, math.radians(196), cushion=False)
    lathe('vase', [(0, 0), (.045, 0), (.065, .06), (.05, .15), (.032, .19), (.036, .21), (.030, .21), (.028, .19)], ceramic, (X + .55, 1.78, .76), 40); lavender(X + .55, 1.78, .94, 24, .3, 21)
    box('nb', (X - .22, 1.48, .761), (X + .02, 1.80, .775), plumwall, .003).rotation_euler = (0, 0, .12); tube('pen', [(X + .08, 1.50, .766), (X + .12, 1.64, .766)], .004, bronze, None, False); m_ = empty((X - .52, 1.72, .76), .25); lathe('mb', [(0, 0), (.08, 0), (.08, .008), (.012, .014), (.008, .12)], bronze, (0, 0, 0), 40, m_); mm_ = lathe('mr', [(0, 0), (.095, 0), (.10, .005), (.095, .01), (0, .01)], mirror, (0, 0, .21), 56, m_); mm_.rotation_euler = (math.radians(78), 0, 0)
    light('AREA', (X - .2, .8, 2.88), 46, SOFT, 1.2, sy=.5); light('AREA', (X - 2.4, .0, 2.4), 22, SOFT, .8, (math.radians(30), math.radians(-40), 0))
    tb = [(X - 2.55, 2.1)]; planter(X - 2.85, 2.2, X - 1.95, 2.62, .5, 2)
