//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
  #(
    "prism",
    "// Prism: colored curves, disks, and a polygon halo.
// Drag the shape slider to change the petal count and spin the hues.
fn draw(shape_slider: Int) -> List(Path) {
  let petals = 5 + shape_slider / 20
  list.flatten([
    halo(shape_slider),
    orbits(1, 3 + shape_slider / 30, shape_slider),
    bloom(0, petals, shape_slider * 4),
    [Path(Disk(Point(0, 0), 22, gold), 0, 12, 2)],
  ])
}

fn halo(slider: Int) -> List(Path) {
  let sides = 5 + slider / 16
  let tilt = slider * 2
  [
    Path(Polygon(regular(sides, 320, tilt), spin(blue, slider * 3)), 0, 28, 2),
    Path(Fill(regular(sides, 78, 0 - tilt), shift(indigo, 30)), 6, 18, 1),
  ]
}

fn orbits(i: Int, n: Int, slider: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let radius = 90 + i * 32
      let angle = slider * 3 + i * 70
      [
        Path(Circle(Point(0, 0), radius, shift(spin(teal, i * 36), 10)), i * 3, i * 3 + 16, 2),
        Path(Disk(polar(0, 0, radius, angle), 7 + i * 2, spin(pink, angle)), i * 3 + 4, i * 3 + 12, 2),
        ..orbits(i + 1, n, slider)
      ]
    }
  }
}

fn bloom(i: Int, n: Int, hue: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let turn = 360 * i / n + hue
      let tip = polar(0, 0, 230, turn)
      let left = polar(0, 0, 130, turn - 36)
      let right = polar(0, 0, 130, turn + 36)
      [
        Path(Cubic(Point(0, 0), left, right, tip, spin(violet, turn)), i * 2, i * 2 + 12, 3),
        Path(Cubic(tip, polar(0, 0, 90, turn + 18), polar(0, 0, 90, turn - 18), Point(0, 0), spin(gold, turn)), i * 2 + 3, i * 2 + 14, 2),
        ..bloom(i + 1, n, hue)
      ]
    }
  }
}
",
  ),
]
