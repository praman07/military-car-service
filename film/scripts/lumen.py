# LUMEN - Override Studios brand film / Blender 5.3 + Cycles
import bpy, sys, math, os, random

ARGV = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else []
def arg(k, d=None):
    for a in ARGV:
        if a.startswith(k+"="): return a.split("=",1)[1]
    return d
OUT     = arg("out", os.path.abspath("film/out/lookdev"))
SAMPLES = int(arg("samples", 64)); RESX = int(arg("resx",1280)); RESY = int(arg("resy",720))
SHOTS   = [s.strip() for s in arg("shots","A1,A2,B1,B2").split(",")]
ANIM    = arg("anim", "")
os.makedirs(OUT, exist_ok=True)
def P(*a): print("[lumen]",*a); sys.stdout.flush()

for col in (bpy.data.objects,bpy.data.meshes,bpy.data.materials,bpy.data.metaballs,
            bpy.data.lights,bpy.data.cameras,bpy.data.worlds,bpy.data.particles,bpy.data.node_groups):
    for it in list(col): col.remove(it)
for sc in list(bpy.data.scenes)[1:]: bpy.data.scenes.remove(sc)

prefs = bpy.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type='OPTIX'; prefs.get_devices()
    for d in prefs.devices: d.use = (d.type=='OPTIX')
    P("OptiX on:", sum(1 for d in prefs.devices if d.use))
except Exception as e: P("gpu warn:",e)

def setup_render(sc, exposure=0.0, samples=SAMPLES, look='AgX - Punchy'):
    sc.render.engine='CYCLES'
    c=sc.cycles
    c.device='GPU'; c.samples=samples
    c.use_adaptive_sampling=True; c.adaptive_threshold=0.012
    c.max_bounces=24; c.transmission_bounces=20; c.transparent_max_bounces=20
    c.glossy_bounces=8; c.volume_bounces=3
    c.caustics_reflective=True; c.caustics_refractive=True
    c.blur_glossy=0.8; c.use_light_tree=True
    try:
        c.use_denoising=True; c.denoiser='OPTIX'; c.denoising_prefilter='ACCURATE'
    except Exception as e: P("denoise warn:",e)
    r=sc.render
    r.resolution_x,r.resolution_y,r.resolution_percentage=RESX,RESY,100
    r.film_transparent=False
    r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGB'; r.image_settings.compression=15
    try:
        sc.view_settings.view_transform='AgX'; sc.view_settings.look=look
    except Exception:
        try: sc.view_settings.look='AgX - Base Contrast'
        except Exception as e: P("look warn:",e)
    sc.view_settings.exposure=exposure

def glare(sc, kind='Fog Glow', thresh=1.0, strength=0.35, size=0.6):
    try:
        ng=bpy.data.node_groups.new("Comp_"+sc.name,"CompositorNodeTree")
        ng.interface.new_socket("Image",in_out='INPUT',socket_type='NodeSocketColor')
        ng.interface.new_socket("Image",in_out='OUTPUT',socket_type='NodeSocketColor')
        gi=ng.nodes.new('NodeGroupInput'); gi.location=(-400,0)
        gl=ng.nodes.new('CompositorNodeGlare'); gl.location=(-120,0)
        go=ng.nodes.new('NodeGroupOutput'); go.location=(220,0)
        def s(n,v):
            try: gl.inputs[n].default_value=v
            except Exception: pass
        s('Type',kind); s('Quality','High'); s('Threshold',thresh)
        s('Strength',strength); s('Size',size); s('Smoothness',0.4)
        ng.links.new(gi.outputs[0],gl.inputs['Image']); ng.links.new(gl.outputs['Image'],go.inputs[0])
        sc.compositing_node_group=ng; sc.use_nodes=True
    except Exception as e: P("comp skipped:",e)

# ------------------------------------------------------------------ materials
def mat_liquid_glass(name,tint=(0.88,0.96,1.0),disp=0.55,film=430.0,absorb=(0.22,0.58,0.80),dens=0.30):
    m=bpy.data.materials.new(name); m.use_nodes=True
    nt=m.node_tree; b=nt.nodes["Principled BSDF"]; out=nt.nodes["Material Output"]
    b.inputs['Base Color'].default_value=(*tint,1)
    b.inputs['Roughness'].default_value=0.012
    b.inputs['IOR'].default_value=1.47
    b.inputs['Transmission Weight'].default_value=1.0
    b.inputs['Transmission Dispersion Scale'].default_value=disp
    b.inputs['Transmission Dispersion Abbe Number'].default_value=16.0
    b.inputs['Coat Weight'].default_value=0.40
    b.inputs['Coat Roughness'].default_value=0.02
    b.inputs['Thin Film Thickness'].default_value=film
    b.inputs['Thin Film IOR'].default_value=1.35
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.location=(-760,-320)
    nz.inputs['Scale'].default_value=1.9; nz.inputs['Detail'].default_value=7.0
    nz.inputs['Roughness'].default_value=0.52
    bm=nt.nodes.new('ShaderNodeBump'); bm.location=(-470,-320)
    bm.inputs['Strength'].default_value=0.055
    nt.links.new(nz.outputs['Fac'],bm.inputs['Height']); nt.links.new(bm.outputs['Normal'],b.inputs['Normal'])
    ab=nt.nodes.new('ShaderNodeVolumeAbsorption'); ab.location=(-250,-640)
    ab.inputs['Color'].default_value=(*absorb,1); ab.inputs['Density'].default_value=dens
    nt.links.new(ab.outputs['Volume'],out.inputs['Volume'])
    return m

def mat_lumen_core(name,strength=3.2):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree
    for n in list(nt.nodes):
        if n.bl_idname=='ShaderNodeBsdfPrincipled': nt.nodes.remove(n)
    out=nt.nodes["Material Output"]
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.location=(-840,0)
    nz.inputs['Scale'].default_value=2.6; nz.inputs['Detail'].default_value=9.0
    nz.inputs['Distortion'].default_value=1.8; nz.inputs['Roughness'].default_value=0.6
    rp=nt.nodes.new('ShaderNodeValToRGB'); rp.location=(-580,0); cr=rp.color_ramp
    cr.elements[0].position=0.34; cr.elements[0].color=(1.0,0.26,0.03,1)
    cr.elements[1].position=0.66; cr.elements[1].color=(0.10,0.72,1.0,1)
    e=cr.elements.new(0.50); e.color=(1.0,0.74,0.30,1)
    em=nt.nodes.new('ShaderNodeEmission'); em.location=(-300,0)
    em.inputs['Strength'].default_value=strength
    nt.links.new(nz.outputs['Fac'],rp.inputs['Factor'])
    nt.links.new(rp.outputs['Color'],em.inputs['Color'])
    nt.links.new(em.outputs['Emission'],out.inputs['Surface'])
    return m

def mat_emit(name,col,strength):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree
    for n in list(nt.nodes):
        if n.bl_idname=='ShaderNodeBsdfPrincipled': nt.nodes.remove(n)
    em=nt.nodes.new('ShaderNodeEmission')
    em.inputs['Color'].default_value=(*col,1); em.inputs['Strength'].default_value=strength
    nt.links.new(em.outputs['Emission'],nt.nodes["Material Output"].inputs['Surface'])
    return m

def mat_floor(name,col=(0.010,0.012,0.016),rough=0.085):
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=m.node_tree.nodes["Principled BSDF"]
    b.inputs['Base Color'].default_value=(*col,1)
    b.inputs['Roughness'].default_value=rough
    b.inputs['Specular IOR Level'].default_value=0.75
    return m

def mat_grass(name):
    m=bpy.data.materials.new(name); m.use_nodes=True
    nt=m.node_tree; b=nt.nodes["Principled BSDF"]
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.location=(-900,100)
    nz.inputs['Scale'].default_value=34.0; nz.inputs['Detail'].default_value=10.0
    nz.inputs['Roughness'].default_value=0.62
    rp=nt.nodes.new('ShaderNodeValToRGB'); rp.location=(-640,100); cr=rp.color_ramp
    cr.elements[0].position=0.30; cr.elements[0].color=(0.010,0.048,0.004,1)
    cr.elements[1].position=0.74; cr.elements[1].color=(0.085,0.250,0.016,1)
    nt.links.new(nz.outputs['Fac'],rp.inputs['Factor'])
    nt.links.new(rp.outputs['Color'],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=0.62
    b.inputs['Sheen Weight'].default_value=0.05
    b.inputs['Sheen Roughness'].default_value=0.4
    b.inputs['Sheen Tint'].default_value=(0.55,0.80,0.35,1)
    b.inputs['Subsurface Weight'].default_value=0.14
    b.inputs['Subsurface Radius'].default_value=(0.06,0.26,0.03)
    b.inputs['Subsurface Scale'].default_value=0.03
    nz2=nt.nodes.new('ShaderNodeTexNoise'); nz2.location=(-900,-300)
    nz2.inputs['Scale'].default_value=560.0; nz2.inputs['Detail'].default_value=4.0
    bm=nt.nodes.new('ShaderNodeBump'); bm.location=(-620,-300)
    bm.inputs['Strength'].default_value=0.30
    nt.links.new(nz2.outputs['Fac'],bm.inputs['Height']); nt.links.new(bm.outputs['Normal'],b.inputs['Normal'])
    return m

# ------------------------------------------------------------------ helpers
def smooth(ob,l=1,rl=2):
    for p in ob.data.polygons: p.use_smooth=True
    s=ob.modifiers.new("sub",'SUBSURF'); s.levels,s.render_levels=l,rl; return ob

def area_light(sc,name,loc,rot,power,color,sx,sy=None,vis_cam=False):
    ld=bpy.data.lights.new(name,'AREA'); ld.energy=power; ld.color=color
    ld.shape='RECTANGLE' if sy else 'SQUARE'; ld.size=sx
    if sy: ld.size_y=sy
    ob=bpy.data.objects.new(name,ld); ob.location=loc; ob.rotation_euler=rot
    sc.collection.objects.link(ob); ob.visible_camera=vis_cam; ob.visible_glossy=False
    return ob

def make_camera(sc,name,loc,target,lens=50.0,fstop=2.2,focus_ob=None):
    cd=bpy.data.cameras.new(name); cd.lens=lens
    cd.dof.use_dof=True; cd.dof.aperture_fstop=fstop; cd.dof.aperture_blades=8
    cam=bpy.data.objects.new(name,cd); cam.location=loc; sc.collection.objects.link(cam)
    tgt=bpy.data.objects.new(name+"_t",None); tgt.location=target; sc.collection.objects.link(tgt)
    con=cam.constraints.new('TRACK_TO'); con.target=tgt
    con.track_axis='TRACK_NEGATIVE_Z'; con.up_axis='UP_Y'
    cd.dof.focus_object=focus_ob or tgt
    sc.camera=cam
    return cam,tgt

# ------------------------------------------------------------------ v3 materials
def mat_water(name):
    """liquid glass surface: pure transmission + micro ripple normal"""
    m=bpy.data.materials.new(name); m.use_nodes=True
    nt=m.node_tree; b=nt.nodes["Principled BSDF"]
    b.inputs['Base Color'].default_value=(0.80,0.92,1.0,1)
    b.inputs['Roughness'].default_value=0.065
    b.inputs['IOR'].default_value=1.333
    b.inputs['Transmission Weight'].default_value=1.0
    b.inputs['Transmission Dispersion Scale'].default_value=0.25
    b.inputs['Transmission Dispersion Abbe Number'].default_value=24.0
    tc=nt.nodes.new('ShaderNodeTexCoord');  tc.location=(-1240,-260)
    mp=nt.nodes.new('ShaderNodeMapping');   mp.location=(-1060,-260)
    mp.inputs['Scale'].default_value=(16.0,6.5,16.0)
    wv=nt.nodes.new('ShaderNodeTexWave');   wv.location=(-860,-260)
    wv.wave_type='RINGS'; wv.bands_direction='X'; wv.wave_profile='SIN'
    wv.inputs['Scale'].default_value=6.5
    wv.inputs['Distortion'].default_value=11.0
    wv.inputs['Detail'].default_value=3.0
    wv.inputs['Detail Scale'].default_value=1.4
    nz=nt.nodes.new('ShaderNodeTexNoise');  nz.location=(-860,-520)
    nz.inputs['Scale'].default_value=320.0; nz.inputs['Detail'].default_value=8.0
    mx=nt.nodes.new('ShaderNodeMix');       mx.location=(-620,-380)
    mx.data_type='FLOAT'; mx.inputs[0].default_value=0.35
    bm=nt.nodes.new('ShaderNodeBump');      bm.location=(-420,-380)
    bm.inputs['Strength'].default_value=0.52
    nt.links.new(tc.outputs['Object'],mp.inputs['Vector'])
    nt.links.new(mp.outputs['Vector'],wv.inputs['Vector'])
    nt.links.new(wv.outputs['Fac'],mx.inputs[2])
    nt.links.new(nz.outputs['Fac'],mx.inputs[3])
    nt.links.new(mx.outputs[0],bm.inputs['Height'])
    nt.links.new(bm.outputs['Normal'],b.inputs['Normal'])
    return m

def mat_lumen_volume(name, dens=9.0, emit=3.0):
    """luminous liquid suspended INSIDE glass - volumetric, not a hard sphere"""
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree
    for n in list(nt.nodes):
        if n.bl_idname=='ShaderNodeBsdfPrincipled': nt.nodes.remove(n)
    out=nt.nodes["Material Output"]
    pv=nt.nodes.new('ShaderNodeVolumePrincipled'); pv.location=(-280,0)
    pv.inputs['Color'].default_value=(0.62,0.80,1.0,1)
    pv.inputs['Anisotropy'].default_value=0.62
    pv.inputs['Emission Color'].default_value=(1.0,0.46,0.12,1)
    pv.inputs['Emission Strength'].default_value=emit
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.location=(-900,-120)
    nz.inputs['Scale'].default_value=8.5; nz.inputs['Detail'].default_value=12.0
    nz.inputs['Distortion'].default_value=2.2; nz.inputs['Roughness'].default_value=0.62
    rp=nt.nodes.new('ShaderNodeValToRGB'); rp.location=(-640,-120); cr=rp.color_ramp
    cr.elements[0].position=0.22; cr.elements[0].color=(0,0,0,1)
    cr.elements[1].position=0.95; cr.elements[1].color=(1,1,1,1)
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.location=(-450,-120)
    mr.inputs['To Min'].default_value=0.0; mr.inputs['To Max'].default_value=dens
    nt.links.new(nz.outputs['Fac'],rp.inputs['Factor'])
    nt.links.new(rp.outputs['Color'],mr.inputs['Value'])
    nt.links.new(mr.outputs['Result'],pv.inputs['Density'])
    # emission must follow the same noise, else the volume glows as a flat blob
    me=nt.nodes.new('ShaderNodeMapRange'); me.location=(-450,160)
    me.inputs['To Min'].default_value=0.0
    me.inputs['To Max'].default_value=emit
    nt.links.new(rp.outputs['Color'],me.inputs['Value'])
    nt.links.new(me.outputs['Result'],pv.inputs['Emission Strength'])
    # emission tint swirls amber -> cyan
    rp2=nt.nodes.new('ShaderNodeValToRGB'); rp2.location=(-640,180); c2=rp2.color_ramp
    c2.elements[0].position=0.36; c2.elements[0].color=(1.0,0.30,0.05,1)
    c2.elements[1].position=0.70; c2.elements[1].color=(0.10,0.74,1.0,1)
    e3=c2.elements.new(0.52); e3.color=(1.0,0.78,0.34,1)
    nt.links.new(nz.outputs['Fac'],rp2.inputs['Factor'])
    nt.links.new(rp2.outputs['Color'],pv.inputs['Emission Color'])
    nt.links.new(pv.outputs['Volume'],out.inputs['Volume'])
    return m

def panel(sc,name,loc,rot,scale,col,strength,shadow=False,vis_cam=False):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc,rotation=rot)
    o=bpy.context.active_object; o.name=name; o.scale=scale
    o.data.materials.append(mat_emit(name+"_m",col,strength))
    o.visible_shadow=shadow; o.visible_camera=vis_cam
    return o

# ================================================================== SCENE A
def build_A():
    sc=bpy.data.scenes.new("A_LIQUID"); bpy.context.window.scene=sc
    setup_render(sc, exposure=0.35)
    sc.frame_start,sc.frame_end=1,120

    w=bpy.data.worlds.new("W_A"); sc.world=w; w.use_nodes=True
    wb=w.node_tree.nodes["Background"]
    wb.inputs['Color'].default_value=(0.006,0.010,0.020,1)
    wb.inputs['Strength'].default_value=1.0

    glass = mat_liquid_glass("A_Glass",disp=0.62,film=450.0,absorb=(0.18,0.52,0.84),dens=0.20)
    water = mat_water("A_Water")
    lume  = mat_lumen_volume("A_Lume",dens=2.2,emit=9.0)

    # dark bed under the water
    bpy.ops.mesh.primitive_plane_add(size=120,location=(0,0,-0.45))
    bed=bpy.context.active_object; bed.name="A_bed"
    bed.data.materials.append(mat_floor("A_bed_m",col=(0.006,0.008,0.012),rough=0.22))

    # rippling liquid surface
    bpy.ops.mesh.primitive_plane_add(size=50,location=(0,0,0))
    wa=bpy.context.active_object; wa.name="A_water"
    s=wa.modifiers.new("sub",'SUBSURF'); s.subdivision_type='SIMPLE'; s.levels,s.render_levels=6,8
    tx=bpy.data.textures.new("ripple",'CLOUDS'); tx.noise_scale=0.09; tx.noise_depth=5
    dm=wa.modifiers.new("disp",'DISPLACE'); dm.texture=tx; dm.strength=0.11; dm.mid_level=0.5
    wa.data.materials.append(water)
    for p in wa.data.polygons: p.use_smooth=True

    # hero form: glass shell + volumetric luminous liquid inside
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6,radius=1.02,location=(0,0,0.62))
    hero=bpy.context.active_object; hero.name="A_hero"
    for p in hero.data.polygons: p.use_smooth=True
    t3=bpy.data.textures.new("heroW",'CLOUDS'); t3.noise_scale=1.1
    hw=hero.modifiers.new("warp",'DISPLACE'); hw.texture=t3; hw.strength=0.10; hw.mid_level=0.5
    hero.data.materials.append(glass)

    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=0.34,location=(0,0,0.30))
    lu=bpy.context.active_object; lu.name="A_lume"
    for p in lu.data.polygons: p.use_smooth=True
    lu.data.materials.append(lume)
    lu.visible_shadow=False
    lu.rotation_euler=(0,0,0); lu.keyframe_insert("rotation_euler",frame=1)
    lu.rotation_euler=(0.35,0.22,math.radians(120)); lu.keyframe_insert("rotation_euler",frame=120)

    # droplets: varied sizes, foreground ones go to bokeh
    random.seed(11)
    drops=[(-2.30,-0.85,0.30,0.30),(2.55,-1.15,0.38,0.38),(-1.55,2.10,0.24,0.24),
           (1.95,2.45,0.44,0.44),(-3.10,1.30,0.20,0.20),(3.35,0.95,0.26,0.26),
           (-0.95,-2.35,0.17,0.17),(1.05,-2.60,0.21,0.21),(0.10,3.60,0.33,0.33),
           (-2.70,3.45,0.28,0.28),(2.95,3.10,0.22,0.22)]
    for i,(x,y,z,r) in enumerate(drops):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4,radius=r,location=(x,y,z*0.92))
        o=bpy.context.active_object; o.name="A_d%d"%i
        for p in o.data.polygons: p.use_smooth=True
        o.scale=(1,1,0.86)
        o.data.materials.append(glass)
        o.location.z = r*0.70
        o.keyframe_insert("location",frame=1)
        o.location.z = r*0.70 + 0.07*math.sin(i*1.4)
        o.keyframe_insert("location",frame=120)

    # light architecture: soft gradient panels placed OUTSIDE the frame
    panel(sc,"A_pL",(-7.6, 5.2,4.4),(math.radians(58),0,math.radians(-40)),(3.4,5.0,1),(1.0,0.40,0.09),78.0)
    panel(sc,"A_pR",( 7.8, 5.8,3.8),(math.radians(60),0,math.radians( 38)),(3.0,4.6,1),(0.06,0.62,1.0),95.0)
    panel(sc,"A_pT",( 0.0, 5.6,5.4),(math.radians(28),0,0),               (6.2,2.2,1),(0.82,0.90,1.0), 15.0)
    panel(sc,"A_pB",(-0.4,-9.8,2.6),(math.radians(104),0,0),              (8.0,2.4,1),(0.30,0.52,1.0), 1.2)

    area_light(sc,"A_key",(4.4,-2.6,4.6),(math.radians(48),0,math.radians(58)), 320,(1.0,0.74,0.46),4.0)
    area_light(sc,"A_rim",(-4.8,3.8,2.2),(math.radians(76),0,math.radians(-124)),620,(0.26,0.78,1.0),2.4,6.0)
    area_light(sc,"A_spec",(0.6,1.2,5.2),(0,0,0),                                200,(1.0,0.96,0.92),0.6)

    cam,tgt=make_camera(sc,"A_cam",(1.30,-6.80,1.05),(0.0,0.0,0.70),lens=50.0,fstop=2.4,focus_ob=hero)
    cam.location=(1.70,-7.30,1.30); cam.keyframe_insert("location",frame=1)
    cam.location=(-0.70,-5.90,0.62); cam.keyframe_insert("location",frame=120)
    cam.data.lens=46.0; cam.data.keyframe_insert("lens",frame=1)
    cam.data.lens=66.0; cam.data.keyframe_insert("lens",frame=120)
    glare(sc,'Fog Glow',thresh=0.85,strength=0.40,size=0.60)
    return sc

# ================================================================== SCENE B
def build_B():
    sc=bpy.data.scenes.new("B_FIELD"); bpy.context.window.scene=sc
    setup_render(sc, exposure=-1.75)
    sc.frame_start,sc.frame_end=1,180

    w=bpy.data.worlds.new("W_B"); sc.world=w; w.use_nodes=True
    nt=w.node_tree; bgn=nt.nodes["Background"]
    sky=nt.nodes.new('ShaderNodeTexSky'); sky.location=(-320,0)
    sky.sky_type='MULTIPLE_SCATTERING'
    sky.sun_elevation=math.radians(32.0)
    sky.sun_rotation=math.radians(-116)
    sky.sun_intensity=1.0
    sky.sun_size=math.radians(1.2)
    sky.altitude=0.0
    sky.air_density=1.0
    sky.aerosol_density=0.20
    sky.ozone_density=2.3
    sky.ground_albedo=0.18
    nt.links.new(sky.outputs['Color'],bgn.inputs['Color'])
    bgn.inputs['Strength'].default_value=1.0

    grass=mat_grass("B_Grass")
    glass=mat_liquid_glass("B_Glass",disp=0.66,film=400.0,absorb=(0.24,0.60,0.82),dens=0.18)
    lume =mat_lumen_volume("B_Lume",dens=0.9,emit=1.1)

    bpy.ops.mesh.primitive_plane_add(size=600,location=(0,0,0))
    g=bpy.context.active_object; g.name="B_ground"
    s=g.modifiers.new("sub",'SUBSURF'); s.subdivision_type='SIMPLE'; s.levels,s.render_levels=5,6
    tx=bpy.data.textures.new("hills",'CLOUDS'); tx.noise_scale=0.75
    dm=g.modifiers.new("disp",'DISPLACE'); dm.texture=tx; dm.strength=4.5; dm.mid_level=0.5
    g.data.materials.append(grass)
    for p in g.data.polygons: p.use_smooth=True

    # grass blades - foreground patch, dense, long enough to read
    # native Cycles hair strands - far more reliable than object instancing
    try:
        blade_m=mat_grass("B_Blade_m")
        bm_b=blade_m.node_tree.nodes["Principled BSDF"]
        bm_b.inputs['Subsurface Weight'].default_value=0.26   # backlit blade glow
        bm_b.inputs['Roughness'].default_value=0.48
        for pname,(py,psz,cnt,ln) in {"B_patchA":(1.6,14,60000,0.30),
                                      "B_patchB":(7.0,26,52000,0.40)}.items():
            bpy.ops.mesh.primitive_plane_add(size=psz,location=(0,py,0.02))
            patch=bpy.context.active_object; patch.name=pname
            patch.data.materials.append(blade_m)
            patch.modifiers.new("blades",'PARTICLE_SYSTEM')
            st=patch.particle_systems[0].settings
            st.type='HAIR'
            st.count=cnt
            st.hair_length=ln
            st.render_type='PATH'
            st.use_advanced_hair=True
            st.root_radius=0.55
            st.tip_radius=0.0
            st.radius_scale=0.010
            st.use_hair_bspline=True
            st.hair_step=4
            st.child_type='INTERPOLATED'
            st.child_percent=4
            st.rendered_child_count=6
            st.child_radius=0.09
            st.child_roundness=0.6
            st.kink='CURL'; st.kink_amplitude=0.035; st.kink_frequency=0.6
            st.brownian_factor=0.012
            patch.show_instancer_for_render=False
        P("strands ok")
    except Exception as e: P("strands skipped:",e)

    forms=[]
    for i,(x,y,z,s_) in enumerate([(0.55,2.45,0.44,0.44),(-1.45,4.70,0.58,0.58),
                                   (2.75,7.40,0.36,0.36),(-3.50,10.4,0.74,0.74),
                                   (1.45,14.2,0.52,0.52),(4.6,19.0,0.9,0.9)]):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=s_,location=(x,y,z))
        o=bpy.context.active_object; o.name="B_form%d"%i
        for p in o.data.polygons: p.use_smooth=True
        o.data.materials.append(glass)
        t2=bpy.data.textures.new("w%d"%i,'CLOUDS'); t2.noise_scale=0.9
        wm=o.modifiers.new("warp",'DISPLACE'); wm.texture=t2; wm.strength=s_*0.18; wm.mid_level=0.5
        forms.append(o)

    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4,radius=0.26,location=(0.55,2.45,0.44))
    bc=bpy.context.active_object; bc.name="B_lume"
    for p in bc.data.polygons: p.use_smooth=True
    bc.data.materials.append(lume); bc.visible_shadow=False

    # thin golden-hour haze, kept well away from the lens
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,70,16))
    hz=bpy.context.active_object; hz.name="B_haze"; hz.scale=(200,110,32)
    hm=bpy.data.materials.new("B_haze_m"); hm.use_nodes=True; hnt=hm.node_tree
    for n in list(hnt.nodes):
        if n.bl_idname=='ShaderNodeBsdfPrincipled': hnt.nodes.remove(n)
    vs=hnt.nodes.new('ShaderNodeVolumeScatter')
    vs.inputs['Density'].default_value=0.00035
    vs.inputs['Anisotropy'].default_value=0.72
    vs.inputs['Color'].default_value=(1.0,0.95,0.86,1)
    hnt.links.new(vs.outputs['Volume'],hnt.nodes["Material Output"].inputs['Volume'])
    hz.data.materials.append(hm); hz.visible_shadow=False; hz.visible_camera=True

    cam,tgt=make_camera(sc,"B_cam",(-0.30,-1.35,0.52),(0.55,2.45,0.98),lens=42.0,fstop=2.0,focus_ob=forms[0])
    cam.location=(-0.55,-2.00,0.44); cam.keyframe_insert("location",frame=1)
    cam.location=( 0.55, 1.10,0.80); cam.keyframe_insert("location",frame=180)
    tgt.location=(0.55,2.45,0.98); tgt.keyframe_insert("location",frame=1)
    tgt.location=(-1.45,4.70,1.25); tgt.keyframe_insert("location",frame=180)
    glare(sc,'Fog Glow',thresh=1.25,strength=0.26,size=0.72)
    return sc

# ================================================================== run
A=build_A(); B=build_B()
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath("film/lumen.blend"))
P("saved film/lumen.blend")

import time
if ANIM:
    sc = A if ANIM.upper().startswith("A") else B
    bpy.context.window.scene=sc
    sc.render.fps=24
    try:
        sc.render.image_settings.file_format='FFMPEG'
        sc.render.ffmpeg.format='MPEG4'
        sc.render.ffmpeg.codec='H264'
        sc.render.ffmpeg.constant_rate_factor='HIGH'
        sc.render.ffmpeg.ffmpeg_preset='GOOD'
        sc.render.ffmpeg.gopsize=12
        sc.render.filepath=os.path.join(OUT, sc.name+".mp4")
        P("output: mp4")
    except Exception as e:
        P("ffmpeg unavailable, PNG sequence instead:",e)
        sc.render.image_settings.file_format='PNG'
        sc.render.filepath=os.path.join(OUT, sc.name+"_")
    P("ANIM",sc.name,sc.frame_start,"-",sc.frame_end,"->",sc.render.filepath)
    t0=time.time(); bpy.ops.render.render(animation=True, scene=sc.name)
    P("anim done %.1fs"%(time.time()-t0))
else:
    JOBS={"A1":(A,1),"A2":(A,70),"A3":(A,118),"B1":(B,1),"B2":(B,96),"B3":(B,176)}
    for k in SHOTS:
        if k not in JOBS: continue
        sc,fr=JOBS[k]; bpy.context.window.scene=sc; sc.frame_set(fr)
        sc.render.filepath=os.path.join(OUT,k+".png")
        t0=time.time(); P("render",k,sc.name,"f",fr)
        bpy.ops.render.render(write_still=True,scene=sc.name)
        P("  ->",k,"%.1fs"%(time.time()-t0))
P("done")
