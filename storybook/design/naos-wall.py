"""Render the shared Naos wall plan and its four construction stages in Blender."""

import math
from pathlib import Path
import random
import sys

import bpy
from mathutils import Vector


if "--" not in sys.argv or len(sys.argv[sys.argv.index("--") + 1:]) != 1:
    raise SystemExit("Pass one output directory after --.")
ROOT = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
ROOT.mkdir(parents=True, exist_ok=True)
WIDTH, LENGTH, DEPTH, HEIGHT = 0.42, 6.30, 4.62, 0.24
JOINT = 0.005
DOOR = (2.61, 3.69)


def cuts(start, stop, first):
    p = start
    step = first
    while stop - p > 0.0001:
        end = min(p + step, stop)
        if 0 < stop - end < WIDTH - 0.0001:
            end = stop
        yield p, end
        p, step = end, 2 * WIDTH


def wall_course(level):
    t, l, d = WIDTH, LENGTH, DEPTH
    if level % 2:
        for x in (0, l - t):
            for a, b in cuts(0, d, 2 * t):
                yield x, a, x + t, b
        start, stop, first = t, l - t, 1.5 * t
    else:
        start, stop, first = 0, l, (1 if level == 0 else 1.5) * t
        for x in (0, l - t):
            for a, b in cuts(t, d - t, (2 if level == 0 else 1.5) * t):
                yield x, a, x + t, b
    for a, b in cuts(start, stop, first):
        yield a, 0, b, t
    # Each course stops at the same two jambs, leaving the entry clear down to the ground.
    for lo, hi in ((start, DOOR[0]), (DOOR[1], stop)):
        for a, b in cuts(lo, hi, first):
            yield a, d - t, b, d


def normal_cube(name, location, size, material, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(material)
    if bevel:
        modifier = obj.modifiers.new("Dressed edge", "BEVEL")
        modifier.width = bevel
        modifier.segments = 2
        obj.modifiers.new("Flat stone faces", "WEIGHTED_NORMAL")
    return obj


def material(name, color):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = 0.9
    return mat


def point_at(obj, point):
    obj.rotation_euler = (Vector(point) - obj.location).to_track_quat("-Z", "Y").to_euler()


def make_model():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    random.seed(18)
    limestone = [
        material("Pale limestone", (0.68 + k * 0.007, 0.58 + k * 0.007, 0.46 + k * 0.008))
        for k in range(9)
    ]
    ground = material("Level construction ground", (0.42, 0.34, 0.25))
    normal_cube("One flat ground plane", (3, 2, -0.07), (200, 200, 0.14), ground)
    courses = []
    for level in range(3):
        boxes = list(wall_course(level))
        area = sum((x2 - x1) * (y2 - y1) for x1, y1, x2, y2 in boxes)
        ring_area = LENGTH * DEPTH - (LENGTH - 2 * WIDTH) * (DEPTH - 2 * WIDTH)
        assert math.isclose(area, ring_area - (DOOR[1] - DOOR[0]) * WIDTH)
        near_corner = next(box for box in boxes if math.isclose(box[2], LENGTH) and math.isclose(box[1], 0))
        right_face_joint = near_corner[3]
        assert math.isclose(right_face_joint, WIDTH * (2 if level % 2 else 1))
        for i, (x1, y1, x2, y2) in enumerate(boxes):
            assert math.isclose(min(x2 - x1, y2 - y1), WIDTH)
            assert 0 <= x1 < x2 <= LENGTH and 0 <= y1 < y2 <= DEPTH
            assert (
                min(x2, LENGTH - WIDTH) - max(x1, WIDTH) < 0.0001
                or min(y2, DEPTH - WIDTH) - max(y1, WIDTH) < 0.0001
            )
            if y2 > DEPTH - WIDTH + 0.0001:
                assert min(x2, DOOR[1]) - max(x1, DOOR[0]) < 0.0001
            for x3, y3, x4, y4 in boxes[:i]:
                overlap = min(x2, x4) - max(x1, x3), min(y2, y4) - max(y1, y3)
                assert min(overlap) < 0.0001, overlap
        stones = []
        for i, (x1, y1, x2, y2) in enumerate(boxes):
            name = f"Course {level + 1}, ashlar {i + 1}"
            obj = normal_cube(
                name,
                ((x1 + x2) / 2, (y1 + y2) / 2, (level + 0.5) * HEIGHT),
                (x2 - x1 - JOINT, y2 - y1 - JOINT, HEIGHT - JOINT),
                random.choice(limestone),
                bevel=0.005,
            )
            stones.append(obj)
        courses.append(stones)
    front = sorted(
        (stone for stone in courses[2] if stone.location.y < WIDTH),
        key=lambda stone: stone.location.x, reverse=True,
    )
    turning = [stone for stone in courses[2] if stone.location.x > LENGTH - WIDTH and stone.location.y < 3.05]
    built = set(front[:5] + turning)
    moving = front[5]
    stock_locations = (
        (1.37, -1.16, 0, .68, .47, HEIGHT, -.07),
        (2.08, -1.10, 0, .71, .47, HEIGHT, .06),
        (1.72, -1.13, HEIGHT, .94, .36, .20, .04),
        (2.87, -.88, 0, .89, .41, HEIGHT, .24),
        (1.19, -1.96, 0, .51, .39, .21, -.21),
        (2.41, -1.76, 0, .45, .34, .18, .4),
    )
    stock = []
    for i, (x, y, bed, length, depth, height, rotation) in enumerate(stock_locations):
        stone = normal_cube(
            "Dressed ashlar ready for the wall", (x, y, bed + height / 2),
            (length, depth, height), limestone[i], bevel=.005,
        )
        stone.rotation_euler.z = rotation
        stock.append(stone)
    bpy.ops.object.camera_add(location=(11.65, -7.3, 4.7))
    camera = bpy.context.object
    camera.data.lens = 40
    point_at(camera, (3.70, 1.30, 0.23))
    bpy.context.scene.camera = camera
    bpy.ops.object.light_add(type="SUN", location=(0, 0, 6))
    sun = bpy.context.object
    sun.data.energy = 2.4
    sun.data.angle = 0.11
    point_at(sun, (3.0, 2.4, 0.0))
    scene = bpy.context.scene
    scene.world.use_nodes = True
    scene.world.node_tree.nodes["Background"].inputs[0].default_value = (.58, .69, .86, 1)
    scene.world.node_tree.nodes["Background"].inputs[1].default_value = .38
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 12
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1200
    scene.render.resolution_y = 800
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    return scene, camera, courses, built, moving, stock


scene, camera, courses, built, moving, stock = make_model()
seated_x = moving.location.x
for label, count in (("chapter", 1), ("lead", 2), ("action", 2), ("finished", 3), ("close_action", 2)):
    working = label in ("action", "close_action")
    for i, course in enumerate(courses):
        for stone in course:
            stone.hide_render = i >= count
            if label == "chapter" and i == 0:
                x, y = stone.location.x, stone.location.y
                stone.hide_render = not (
                    (y < WIDTH and x > LENGTH - 3.80) or (x > LENGTH - WIDTH and y < 3.25)
                )
            if working and i == 2:
                stone.hide_render = stone not in built and stone != moving
    moving.location.x = seated_x - .055 if working else seated_x
    for stone in stock:
        stone.hide_render = not working
    scene.render.use_border = label == "close_action"
    if scene.render.use_border:
        scene.render.use_crop_to_border = True
        scene.render.border_min_x, scene.render.border_max_x = .10, .86
        scene.render.border_min_y, scene.render.border_max_y = .12, .88
    scene.render.filepath = str(ROOT / (label + ".png"))
    bpy.ops.render.render(write_still=True)

scene.render.use_border = False
for course in courses:
    for stone in course:
        stone.hide_render = False
moving.location.x = seated_x
for stone in stock:
    stone.hide_render = True
camera.data.type = "ORTHO"
camera.data.ortho_scale = 8.3
camera.location = (LENGTH * .5, DEPTH * .5, 6)
camera.rotation_euler = (0, 0, 0)
scene.render.filepath = str(ROOT / "plan.png")
bpy.ops.render.render(write_still=True)
