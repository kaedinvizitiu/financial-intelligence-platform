"""Original modular architecture, inspired by the approved reference brief.
Run with Blender --background --python this_file.py.
"""
import bpy
import os
import math

ROOT = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.open_mainfile(filepath=os.path.join(ROOT, "showroom/starship_showroom.blend"))

def metal(name, color):
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*color, 1)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Metallic"].default_value = 0.55
    shader.inputs["Roughness"].default_value = 0.42
    return material

hull = metal("Architecture hull / existing surface token", (17/255,16/255,26/255))
trim = metal("Architecture ribs / existing elevated token", (24/255,21/255,38/255))

def box(name, position, size):
    bpy.ops.mesh.primitive_cube_add(location=position)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(trim)
    bevel = obj.modifiers.new("Manufactured edge bevel", "BEVEL")
    bevel.width = 0.045
    bevel.segments = 2
    return obj

# A continuous chamfered lower hull unifies the three bay modules and bridge.
outline = [(-14,-4),(-11,-7),(-4,-7),(-3,-11),(3,-11),(4,-7),(11,-7),(14,-4),(14,3),(8,5),(4,13),(-4,13),(-8,5),(-14,3)]
vertices = [(x,y,z) for y in (-0.85,-0.4) for x,z in outline]
n = len(outline)
faces = [tuple(reversed(range(n))),tuple(range(n,2*n))]
faces += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
mesh = bpy.data.meshes.new("Original chamfered hull mesh")
mesh.from_pydata(vertices, [], faces)
mesh.update()
obj = bpy.data.objects.new("Continuous modular lower hull", mesh)
bpy.context.collection.objects.link(obj)
obj.data.materials.append(hull)
bevel = obj.modifiers.new("Armor edge bevel", "BEVEL")
bevel.width = 0.12
bevel.segments = 2

# Open room frames, cable trays and layered bulkhead panels; no roof occlusion.
for name,x,z in (("Research",-10,0),("Analysis",10,0),("Portfolio",0,9)):
    for side in (-3.15,3.15):
        for depth in (-2.6,2.6):
            box(f"{name} structural stanchion",(x+side,1.5,z+depth),(0.22,3,0.28))
        box(f"{name} longitudinal service rail",(x+side,2.95,z),(0.18,0.18,5.5))
    box(f"{name} rear equipment bulkhead",(x,1.4,z-2.85),(5.8,2.6,0.16))
    for offset in (-1.9,0,1.9):
        box(f"{name} recessed maintenance panel",(x+offset,1.35,z-2.73),(1.65,1.8,0.1))
        for slot in range(5):
            box(f"{name} ventilation louvre",(x+offset,0.65+slot*0.12,z-2.64),(1.2,0.035,0.06))
    box(f"{name} underfloor service channel",(x,-0.3,z),(1.2,0.22,5.3))

# Purposeful, original equipment using the approved operations/engineering brief.
for side in (-1, 1):
    # Evidence archive drawers flank the Research workstation.
    for level in range(4):
        box("Research evidence archive drawer",(-10+side*2.5,0.35+level*0.32,1.8),(0.85,0.27,0.8))
        box("Research archive handle",(-10+side*2.5,0.35+level*0.32,2.23),(0.4,0.055,0.08))
    # Compute modules, cooling ducts and removable access covers.
    box("Analysis cooling riser",(10+side*2.6,1.3,-2.1),(0.45,2.5,0.5))
    for level in range(6):
        box("Analysis processor cartridge",(10+side*2.15,0.5+level*0.27,-2.1),(0.7,0.2,0.65))
    box("Portfolio workstation side pedestal",(side*2.5,0.65,8.8),(0.85,1.2,1.4))
    # Flush rear-mounted ventilation replaces detached rectangular boxes.
    box("Integrated bay rear vent frame",(side*10,0.42,-2.98),(2.2,0.55,0.12))
    for slot in range(5):
        box("Integrated bay rear vent louvre",(side*10,0.22+slot*0.1,-3.06),(1.9,0.035,0.08))

# Original rounded agent stand-ins, exported with the architecture for inspection.
agent_colors = (("Research",-9.05,2,"#38bdf8"),("Analysis",11.9,1.6,"#ec4899"),("Portfolio",1.9,10.6,"#34d399"))
for role,x,z,color in agent_colors:
    rgb = tuple(int(color[i:i+2],16)/255 for i in (1,3,5))
    body_material = metal(role + " agent body",rgb)
    body_material.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (*rgb,1)
    body_material.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 0.3
    def agent_part(label, position, size, rounded=False):
        if rounded:
            bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,location=position)
            part = bpy.context.object
            part.dimensions = size
            bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
            for polygon in part.data.polygons: polygon.use_smooth = True
        else:
            part = box(role + " console agent " + label,position,size)
            part.data.materials.clear()
        part.name = role + " console agent " + label
        part.data.materials.append(body_material)
        return part
    agent_part("torso",(x,1.1,z),(0.64,0.95,0.36) if role=="Portfolio" else (0.56,0.72,0.36),role=="Research")
    head_y = 1.9 if role=="Portfolio" else 1.7
    agent_part("head",(x,head_y,z),(0.36,0.4,0.33) if role=="Portfolio" else (0.42,0.44,0.36),role!="Analysis")
    for side in (-1,1):
        agent_part("upper arm",(x+side*0.37,1.08,z),(0.17,0.58,0.2),True)
        agent_part("leg",(x+side*0.16,0.5,z),(0.18,0.65,0.23))
        agent_part("boot",(x+side*0.16,0.2,z+0.08),(0.24,0.15,0.38))
        agent_part("shoulder joint",(x+side*0.34,1.35,z),(0.21,0.21,0.24),True)
    visor = box(role + " console agent visor",(x,head_y,z+0.2),(0.29,0.075,0.03))
    visor.data.materials.clear(); visor.data.materials.append(bpy.data.materials.get("Recess"))
    if role=="Analysis":
        agent_part("backpack compute module",(x,1.15,z-0.28),(0.4,0.45,0.2))
    if role=="Portfolio":
        agent_part("officer cap",(x,2.12,z+0.04),(0.56,0.09,0.43))
        for side in (-1,1):
            agent_part("uniform shoulder",(x+side*0.39,1.48,z),(0.22,0.16,0.38))
        belt=box(role+" console agent uniform belt",(x,0.87,z+0.2),(0.58,0.075,0.035))
        belt.data.materials.clear(); belt.data.materials.append(bpy.data.materials.get("Recess"))
        badge=box(role+" console agent insignia",(x+0.14,1.22,z+0.2),(0.1,0.075,0.03))
        badge.data.materials.clear(); badge.data.materials.append(bpy.data.materials.get("Quantum Violet"))

# Manufactured perimeter rails follow the chamfered hull rather than a box frame.
for side in (-1, 1):
    # Non-weapon navigation sensors and aft propulsion/service nacelles.
    sensor = box("Forward navigation sensor housing",(side*2,-0.15,-9.8),(0.7,0.5,1.6))
    sensor.rotation_euler.y = side*0.15
    box("Forward sensor recessed face",(side*2,-0.12,-10.65),(0.5,0.24,0.08))
    for z in (8.5,10.5):
        box("Aft nacelle mounting foot",(side*5,-0.2,z),(0.85,0.35,0.45))
    box("Aft service nacelle",(side*5,0.35,9.5),(1.25,0.9,3.1))
    for fin in range(4):
        box("Aft thermal management vane",(side*5,0.35,8.5+fin*0.55),(1.45,0.55,0.08))
    box("Aft thrust aperture surround",(side*5,0.35,11.1),(1.4,1,0.22))

for i,(x,z) in enumerate(outline):
    nx,nz = outline[(i+1)%n]
    length = math.hypot(nx-x,nz-z)
    rail = box("Segmented exterior armor rim",((x+nx)/2,-0.32,(z+nz)/2),(length,0.13,0.14))
    rail.rotation_euler.y = -math.atan2(nz-z,nx-x)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT,"starship_architecture.blend"))
bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT,"../../apps/web/public/assets/starship_architecture.glb"), export_format="GLB", export_apply=True)
