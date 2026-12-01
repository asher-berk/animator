//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "prism",
            "// Prism: colored curves, disks, and a polygon halo.\n// Drag the shape slider to change the petal count and spin the hues.\nfn draw(shape_slider: Int) -> List(Path) {\n  let petals = 5 + shape_slider / 20\n  list.flatten([\n    halo(shape_slider),\n    orbits(1, 3 + shape_slider / 30, shape_slider),\n    bloom(0, petals, shape_slider * 4),\n    [Path(Disk(Point(0, 0), 22, gold), 0, 12, 2)],\n  ])\n}\n\nfn halo(slider: Int) -> List(Path) {\n  let sides = 5 + slider / 16\n  let tilt = slider * 2\n  [\n    Path(Polygon(regular(sides, 320, tilt), spin(blue, slider * 3)), 0, 28, 2),\n    Path(Fill(regular(sides, 78, 0 - tilt), shift(indigo, 30)), 6, 18, 1),\n  ]\n}\n\nfn orbits(i: Int, n: Int, slider: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let radius = 90 + i * 32\n      let angle = slider * 3 + i * 70\n      [\n        Path(Circle(Point(0, 0), radius, shift(spin(teal, i * 36), 10)), i * 3, i * 3 + 16, 2),\n        Path(Disk(polar(0, 0, radius, angle), 7 + i * 2, spin(pink, angle)), i * 3 + 4, i * 3 + 12, 2),\n        ..orbits(i + 1, n, slider)\n      ]\n    }\n  }\n}\n\nfn bloom(i: Int, n: Int, hue: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let turn = 360 * i / n + hue\n      let tip = polar(0, 0, 230, turn)\n      let left = polar(0, 0, 130, turn - 36)\n      let right = polar(0, 0, 130, turn + 36)\n      [\n        Path(Cubic(Point(0, 0), left, right, tip, spin(violet, turn)), i * 2, i * 2 + 12, 3),\n        Path(Cubic(tip, polar(0, 0, 90, turn + 18), polar(0, 0, 90, turn - 18), Point(0, 0), spin(gold, turn)), i * 2 + 3, i * 2 + 14, 2),\n        ..bloom(i + 1, n, hue)\n      ]\n    }\n  }\n}\n",
          ],
          $List$Empty$const,
        ),
      ),
    ),
  ),
);
