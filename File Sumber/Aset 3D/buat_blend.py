"""Mengubah Rumah_Sehat_Bebas_TBC_Final.glb menjadi berkas .blend.

Jalankan dari folder ini:
    blender --background --factory-startup --python buat_blend.py

Hasil: satu diorama lengkap dan satu berkas untuk tiap kelompok, pada folder Produk Final M16,
lalu disalin ke folder M11 supaya keduanya tetap sama.
"""
import math
import os
import shutil
import bpy

SINI = os.path.dirname(os.path.abspath(__file__))
GLB = os.path.join(SINI, 'Rumah_Sehat_Bebas_TBC_Final.glb')
KELUAR = os.path.join(SINI, '..', '..', 'M16 - Showcase dan Presentasi', 'Produk Final', 'Aset 3D Blender')
KELOMPOK = ['01_Struktur_Rumah', '02_Jendela_Ventilasi', '03_Tirai_Cahaya_Matahari', '04_Ruang_Tamu', '05_Kamar_Tidur',
            '06_Ruang_Keluarga', '07_Karakter_Manusia', '08_Halaman_dan_Tanaman', '09_Kondisi_Sebelum']


def warna_verteks():
    """Pastikan warna per titik ikut tampil: warna = tekstur x warna dasar x warna titik."""
    dipakai = {}
    for o in bpy.data.objects:
        if o.type == 'MESH' and o.data.color_attributes:
            for m in o.data.materials:
                dipakai[m.name] = o.data.color_attributes[0].name
    for nama, atribut in dipakai.items():
        nt = bpy.data.materials[nama].node_tree
        if any(n.type in ('VERTEX_COLOR', 'ATTRIBUTE') for n in nt.nodes):
            continue
        dasar = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color']
        kali = nt.nodes.new('ShaderNodeMix')
        kali.data_type, kali.blend_type = 'RGBA', 'MULTIPLY'
        kali.inputs[0].default_value = 1
        kali.location = (-220, 420)
        titik = nt.nodes.new('ShaderNodeVertexColor')
        titik.layer_name = atribut
        titik.location = (-460, 520)
        if dasar.is_linked:
            nt.links.new(dasar.links[0].from_socket, kali.inputs[6])
        else:
            kali.inputs[6].default_value = dasar.default_value
        nt.links.new(titik.outputs['Color'], kali.inputs[7])
        nt.links.new(kali.outputs[2], dasar)


def siapkan():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.fps = 24
    s.frame_start, s.frame_end = 1, 41
    bpy.ops.import_scene.gltf(filepath=GLB)
    warna_verteks()
    for nama in KELOMPOK:
        induk = bpy.data.objects[nama]
        k = bpy.data.collections.new(nama)
        s.collection.children.link(k)
        for o in [induk, *induk.children_recursive]:
            for lama in list(o.users_collection):
                lama.objects.unlink(o)
            k.objects.link(o)
    s.frame_set(s.frame_end)
    return s


def studio(s):
    k = bpy.data.collections.new('10_Kamera_dan_Cahaya')
    s.collection.children.link(k)
    kam = bpy.data.objects.new('Kamera_Utama', bpy.data.cameras.new('Kamera_Utama'))
    kam.location = (6.4, -6.6, 5.1)
    arah = bpy.data.objects.new('Titik_Pandang', None)
    arah.location = (0, 0, 0.7)
    pandang = kam.constraints.new('TRACK_TO')
    pandang.target, pandang.track_axis, pandang.up_axis = arah, 'TRACK_NEGATIVE_Z', 'UP_Y'
    kam.data.sensor_fit, kam.data.angle = 'VERTICAL', math.radians(40)
    mat = bpy.data.objects.new('Matahari_Pagi', bpy.data.lights.new('Matahari_Pagi', 'SUN'))
    mat.data.energy, mat.data.angle, mat.data.color = 3, 0.08, (1, 0.94, 0.84)
    mat.rotation_euler = (math.radians(42), 0, math.radians(38))
    for o in (kam, arah, mat):
        k.objects.link(o)
    s.camera = kam
    d = bpy.data.worlds.new('Langit_Pagi')
    d.use_nodes = True
    d.node_tree.nodes['Background'].inputs[0].default_value = (0.62, 0.82, 0.72, 1)
    d.node_tree.nodes['Background'].inputs[1].default_value = 0.8
    s.world = d
    s.render.resolution_x, s.render.resolution_y = 1600, 1200
    s.view_settings.view_transform = 'Standard'


def simpan(nama):
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.path.join(KELUAR, nama)), compress=True)


os.makedirs(os.path.join(KELUAR, 'Aset Terpisah'), exist_ok=True)
s = siapkan()
studio(s)
sebelum = s.collection.children['09_Kondisi_Sebelum']
sebelum.hide_viewport = sebelum.hide_render = True
segitiga = sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == 'MESH' for p in o.data.polygons)
print('HASIL', len(bpy.data.objects), 'objek', segitiga, 'segitiga', len(bpy.data.images), 'tekstur', len(bpy.data.actions), 'aksi')
simpan('Rumah_Sehat_Bebas_TBC_Final.blend')
s.render.filepath = os.path.abspath(os.path.join(KELUAR, 'Pratinjau.png'))
s.render.engine = 'CYCLES'
s.cycles.samples = 48
bpy.ops.render.render(write_still=True)
for nama in KELOMPOK:
    s = siapkan()
    for lain in KELOMPOK:
        if lain != nama:
            for o in list(bpy.data.collections[lain].objects):
                bpy.data.objects.remove(o, do_unlink=True)
            bpy.data.collections.remove(bpy.data.collections[lain])
    bpy.ops.outliner.orphans_purge(do_recursive=True)
    studio(s)
    simpan(os.path.join('Aset Terpisah', nama + '.blend'))
shutil.copytree(KELUAR, os.path.join(SINI, '..', '..', 'M11 - Produksi Aset dan Pengembangan Awal', 'Aset-3D-Blender'),
                dirs_exist_ok=True)
print('SELESAI')
