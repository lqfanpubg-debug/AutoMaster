import bpy, math, sys, os
from mathutils import Vector
from math import sin, cos, pi
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=48
scene.cycles.use_denoising=False
scene.render.resolution_x=576
scene.render.resolution_y=324
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGBA'
scene.render.film_transparent=True
scene.render.fps=16
scene.frame_start=1;scene.frame_end=32
scene.render.threads_mode='FIXED';scene.render.threads=8
scene.view_settings.view_transform='AgX'
scene.world.color=(.08,.08,.08)
def mat(name,c,rough=.32,metal=.85):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 return m
cast=mat('Graphite cast alloy',(.14,.15,.15),.40)
steel=mat('Machined steel',(.57,.60,.61),.27)
dark=mat('Blackened steel',(.045,.052,.056),.29)
chrome=mat('Polished chrome',(.74,.76,.76),.18)
gold=mat('Warm brass',(.46,.29,.12),.27)
gasket=mat('Gasket',(.023,.026,.027),.8,.15)
def finish(o,name,m,bevel=0):
 o.name=name;o.data.materials.append(m)
 if bevel:
  mod=o.modifiers.new('Machined edge','BEVEL');mod.width=bevel;mod.segments=2
  mod=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o
def cube(name,loc,dimensions,m,bevel=.05):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.dimensions=dimensions;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return finish(o,name,m,bevel)
def cyl(name,loc,r,depth,m,axis='z',vertices=48,bevel=.025):
 bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=depth,location=loc);o=bpy.context.object
 if axis=='x':o.rotation_euler[1]=pi/2
 if axis=='y':o.rotation_euler[0]=pi/2
 finish(o,name,m,bevel)
 for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
 return o
def torus(name,loc,major,minor,m,axis='z'):
 bpy.ops.mesh.primitive_torus_add(major_radius=major,minor_radius=minor,major_segments=40,minor_segments=8,location=loc);o=bpy.context.object
 if axis=='x':o.rotation_euler[1]=pi/2
 if axis=='y':o.rotation_euler[0]=pi/2
 finish(o,name,m)
 for p in o.data.polygons:p.use_smooth=True
 return o
def ring_section(name,x,r0,r1,z0,z1,a0,a1,m):
 # rear cutaway sleeve: open towards camera (negative Y)
 n=40;verts=[];faces=[]
 for j in range(n+1):
  a=a0+(a1-a0)*j/n
  verts.extend([(x+r*cos(a),r*sin(a),z) for r,z in [(r0,z0),(r1,z0),(r1,z1),(r0,z1)]])
 for j in range(n):
  for k in range(4):faces.append((4*j+k,4*j+(k+1)%4,4*(j+1)+(k+1)%4,4*(j+1)+k))
 faces.extend([(3,2,1,0),(4*n,4*n+1,4*n+2,4*n+3)])
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update();o=bpy.data.objects.new(name,mesh);scene.collection.objects.link(o);finish(o,name,m,.018)
 return o
def empty(name,loc):
 o=bpy.data.objects.new(name,None);scene.collection.objects.link(o);o.location=loc;return o
def parent(o,p):
 w=o.matrix_world.copy();o.parent=p;o.matrix_world=w
def rod_between(name,a,b,r,m):
 a,b=Vector(a),Vector(b);o=cyl(name,(a+b)/2,r,(b-a).length,m);o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();return o
xs=[-2.85,-.95,.95,2.85]
# rear cast housing: upper head, ribbed crankcase and end caps
cube('Rear cylinder block',(0,.83,2.06),(7.7,.50,2.6),cast,.14)
cube('Crankcase rear wall',(0,.64,.20),(7.8,.65,1.1),cast,.15)
cube('Sump lower flange',(0,.05,-.35),(8.05,1.95,.26),cast,.10)
cube('Oil pan',(0,.21,-.67),(7.62,1.60,.45),dark,.18)
for z in [-.79,-.67,-.55]:
 cube('Oil pan pressed ribs',(0,-.63,z),(7.30,.09,.07),cast,.025)
cube('Cylinder head gasket',(0,.05,3.40),(7.95,1.93,.11),gold,.03)
cube('Cylinder head',(0,.10,3.66),(7.95,1.98,.43),cast,.10)
cube('Milled head face',(0,-.90,3.59),(7.77,.10,.26),steel,.025)
cube('Cam cover',(0,.16,3.99),(7.65,1.63,.32),dark,.13)
for x in [-3.35,-1.7,0,1.7,3.35]:
 cube('Cam cover rib',(x,.16,4.14),(.16,1.38,.13),cast,.04)
 for y in [-.75,.78]:cyl('Cover fastener',(x,y,4.14),.115,.12,chrome,vertices=8)
for x in [-3.8,-1.9,0,1.9,3.8]:
 cube('Cast block vertical ribs',(x,.28,2.02),(.20,1.48,2.48),cast,.07)
 for z in [1.01,2.99]:cyl('Side flange fastener',(x,-.53,z),.12,.13,steel,'y',vertices=6)
# sleeves (rear half and flanges), pistons, moving conrods
pistons=[];cranks=[];rods=[];pins=[];beam=0.46;length=1.86
for i,x in enumerate(xs):
 ring_section('Honed cylinder sleeve',x,.715,.86,1.10,3.38,-.08,pi+.08,steel)
 ring_section('Cast cylinder outer wall',x,.86,.98,1.17,3.32,0,pi,cast)
 for z in [1.14,3.29]:
  ring_section('Milled cylinder lip',x,.704,.99,z,z+.09,-.09,pi+.09,chrome)
 for z in [1.60,1.93,2.26,2.59,2.92]:
  ring_section('Cooling jacket rib',x,.96,1.015,z,z+.05,.10,pi-.10,cast)
 # piston geometry built about origin then moved
 p=empty('Piston assembly '+str(i),(x,0,2.42));pistons.append(p)
 parts=[cyl('Piston skirt',(x,0,2.42),.675,.52,steel),
        cyl('Piston crown',(x,0,2.72),.69,.13,chrome),
        cyl('Piston lower skirt',(x,0,2.15),.62,.13,steel)]
 for z in [2.67,2.58,2.48]:parts.append(torus('Compression ring',(x,0,z),.677,.026,dark))
 parts.append(cyl('Wrist pin',(x,-.04,2.33),.17,1.19,chrome,'y'))
 parts.append(cyl('Wrist pin cap',(x,-.65,2.33),.11,.04,dark,'y'))
 for o in parts:parent(o,p)
 # shaft along X; crank lobes spin about X, counterweight and visible pin
 c=empty('Crank web '+str(i),(x,0,.49));cranks.append(c)
 for dx in [-.42,.42]:
  # rounded eccentric web, link rod between journal and offset pin
  web=cyl('Crank counterweight',(x+dx,0,.49),.59,.23,cast,'x')
  arm=cube('Crank throw',(x+dx,0,.70),(.24,.57,.73),steel,.13)
  parent(web,c);parent(arm,c)
 pin=cyl('Crankpin',(x,0,.95),.225,.94,chrome,'x')
 parent(pin,c)
 # animated conrod assembly: shaft along local Z, front-facing forged I beam and journals
 rod=empty('Connecting rod '+str(i),(x,0,0));rods.append(rod)
 # created in local world, origin at Z=0, full beam length along z
 for o in [cube('Forged connecting rod beam',(x,0,length/2),(.28,.28,length-.38),steel,.10),
           cube('Recessed rod web',(x,-.153,length/2),(.10,.033,length-.56),dark,.03),
           cyl('Big end bearing',(x,0,0),.32,.37,steel,'x'),
           cyl('Small end bearing',(x,0,length),.20,.33,steel,'x')]:parent(o,rod)
 # bolt heads on bottom face (front)
 for dx in [-.13,.13]:
  o=cyl('Conrod bolt',(x+dx,-.2,.10),.075,.09,chrome,'y',vertices=6);parent(o,rod)
# main crankshaft journals between rod planes
for x in [-3.80,-1.90,0,1.90,3.80]:
 cyl('Main journal',(x,0,.49),.27,.91,chrome,'x')
 torus('Main bearing ring',(x,0,.49),.35,.055,cast,'x')
# front and back ends and flywheel
cyl('Crankshaft extension',(4.20,0,.49),.25,.78,steel,'x')
cyl('Flywheel',(4.63,0,.49),.92,.33,cast,'x')
torus('Flywheel machined rim',(4.83,0,.49),.79,.075,chrome,'x')
cyl('Flywheel hub',(4.84,0,.49),.33,.16,steel,'x')
for k in range(30):
 a=2*pi*k/30
 o=cube('Flywheel ring gear tooth',(4.65,.91*cos(a),.49+.91*sin(a)),(.30,.13,.14),steel,.015);o.rotation_euler[0]=a
for k in range(6):
 a=2*pi*k/6;cyl('Flywheel bolt',(4.96,.21*cos(a),.49+.21*sin(a)),.067,.06,gold,'x',vertices=6)
# left pulley and oil line
cyl('Crank pulley',(-4.16,0,.49),.55,.29,dark,'x')
for x in [-4.26,-4.12,-4.0]:torus('Pulley belt groove',(x,0,.49),.48,.037,steel,'x')
# spark plugs and subtle brass terminals along head face
for x in xs:
 cyl('Spark plug base',(x,.02,3.88),.13,.21,gold,vertices=6)
 cyl('Spark plug insulator',(x,.02,4.09),.086,.20,steel)
# Intake manifold along rear top
for x in xs:
 rod_between('Intake runners',(x,1.0,3.62),(x,1.65,3.32),.25,cast)
rod_between('Intake manifold',(-3.45,1.65,3.32),(3.45,1.65,3.32),.34,cast)
# lighting
def light(name,loc,power,color,size,target=(0,0,2)):
 bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
light('Large softbox',(1,-8,8),1600,(1,.87,.72),7)
light('Warm rim',(-5,3,7),1750,(1,.62,.31),5)
light('Steel edge',(6,-1,5),1350,(.72,.84,1),4)
light('Low reflection',(0,-5,-1),350,(1,.77,.48),5)
bpy.ops.object.camera_add(location=(8.0,-17.5,8.0));cam=bpy.context.object;cam.rotation_euler=(Vector((.1,0,1.75))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=12.4;scene.camera=cam
# Physical slider-crank animation, opposing pairs 180 deg apart.
def set_pose(k):
 theta=2*pi*k/32
 for i,x in enumerate(xs):
  angle=theta+(pi if i in (1,2) else 0)
  c=cranks[i];c.rotation_euler[0]=angle
  cy=-beam*sin(angle);cz=.49+beam*cos(angle)
  pz=cz+math.sqrt(length*length-cy*cy)
  pistons[i].location=(x,0,pz+.09)
  a=Vector((x,cy,cz));b=Vector((x,0,pz))
  rods[i].location=a
  rods[i].rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
 bpy.context.view_layer.update()
for k in range(33):
 set_pose(k);frame=k+1
 for o in [*cranks,*pistons,*rods]:
  o.keyframe_insert(data_path='location',frame=frame);o.keyframe_insert(data_path='rotation_euler',frame=frame)
for o in [*cranks,*pistons,*rods]:
 for f in o.animation_data.action.fcurves:
  for k in f.keyframe_points:k.interpolation='LINEAR'
scene.frame_set(5)
out=os.path.abspath('engine-work')
os.makedirs(out+'/frames',exist_ok=True)
if '--preview' in sys.argv:
 scene.render.filepath=out+'/preview.png';bpy.ops.render.render(write_still=True)
else:
 scene.render.filepath=out+'/frames/f';bpy.ops.render.render(animation=True)
