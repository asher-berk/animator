//// Sampling for the Prism shapes, plus degree-based sine and cosine.
//// The canvas only strokes polylines, so circles and curves become points here.
//// Angles are degrees, clockwise, because the canvas y axis grows downward.
//// 0 points to the right.

import gleam/float
import gleam/int
import gleam/list
import shape.{type Point, Point}

const pi = 3.141592653589793

const tau = 6.283185307179586

const quad_steps = 24

const cubic_steps = 32

/// Sine of an angle in degrees.
pub fn sin_deg(degrees: Float) -> Float {
  sin_rad(reduce_rad(degrees *. pi /. 180.0))
}

/// Cosine of an angle in degrees.
pub fn cos_deg(degrees: Float) -> Float {
  sin_deg(degrees +. 90.0)
}

/// Points along the arc. A sweep of ±360 (or more, which is clamped) is closed
/// exactly, so a full circle has no seam. radius is taken as a length.
pub fn arc_points(
  center: Point,
  radius: Float,
  from: Float,
  sweep: Float,
) -> List(Point) {
  let radius = float.absolute_value(radius)
  case radius <. 0.5 {
    True -> []
    False -> {
      let sweep = clamp_sweep(sweep)
      let steps = arc_steps(sweep)
      let at = fn(t) { at_angle(center, radius, from +. sweep *. t) }
      case float.absolute_value(sweep) >. 359.5 {
        True -> close_loop(sample_open(steps, at))
        False -> sample(steps, at)
      }
    }
  }
}

/// A quadratic Bezier from start through control to finish, including both ends.
pub fn quad_points(start: Point, control: Point, finish: Point) -> List(Point) {
  sample(quad_steps, fn(t) {
    let u = 1.0 -. t
    Point(
      u *. u *. start.x +. 2.0 *. u *. t *. control.x +. t *. t *. finish.x,
      u *. u *. start.y +. 2.0 *. u *. t *. control.y +. t *. t *. finish.y,
    )
  })
}

/// A cubic Bezier from start through c1 and c2 to finish, including both ends.
pub fn cubic_points(
  start: Point,
  c1: Point,
  c2: Point,
  finish: Point,
) -> List(Point) {
  sample(cubic_steps, fn(t) {
    let u = 1.0 -. t
    let uu = u *. u
    let tt = t *. t
    Point(
      uu *. u *. start.x
        +. 3.0 *. uu *. t *. c1.x
        +. 3.0 *. u *. tt *. c2.x
        +. tt *. t *. finish.x,
      uu *. u *. start.y
        +. 3.0 *. uu *. t *. c1.y
        +. 3.0 *. u *. tt *. c2.y
        +. tt *. t *. finish.y,
    )
  })
}

/// The four corners of an axis-aligned rectangle, not yet closed.
pub fn rect_points(
  corner: Point,
  width: Float,
  height: Float,
) -> List(Point) {
  let x = corner.x
  let y = corner.y
  [
    corner,
    Point(x +. width, y),
    Point(x +. width, y +. height),
    Point(x, y +. height),
  ]
}

/// Repeat the first point at the end so the last segment closes the outline.
pub fn close_loop(points: List(Point)) -> List(Point) {
  case points {
    [] -> []
    [first, ..] -> list.append(points, [first])
  }
}

fn at_angle(center: Point, radius: Float, degrees: Float) -> Point {
  Point(
    center.x +. radius *. cos_deg(degrees),
    center.y +. radius *. sin_deg(degrees),
  )
}

fn clamp_sweep(sweep: Float) -> Float {
  case sweep >. 360.0 {
    True -> 360.0
    False ->
      case sweep <. -360.0 {
        True -> -360.0
        False -> sweep
      }
  }
}

// About one sample every 4 degrees, with enough samples that a short arc
// still looks curved and a full turn stays under a hundred points.
fn arc_steps(sweep: Float) -> Int {
  let n = float.round(float.absolute_value(sweep) /. 4.0)
  case n < 8 {
    True -> 8
    False ->
      case n > 90 {
        True -> 90
        False -> n
      }
  }
}

// t runs through 0, 1/steps, ..., 1 so both endpoints are exact.
fn sample(steps: Int, at: fn(Float) -> Point) -> List(Point) {
  do_sample(0, steps, at, [])
}

fn do_sample(
  i: Int,
  steps: Int,
  at: fn(Float) -> Point,
  acc: List(Point),
) -> List(Point) {
  case i > steps {
    True -> list.reverse(acc)
    False ->
      do_sample(
        i + 1,
        steps,
        at,
        [at(int.to_float(i) /. int.to_float(steps)), ..acc],
      )
  }
}

// t runs through 0, 1/steps, ..., (steps-1)/steps. close_loop supplies t = 1.
fn sample_open(steps: Int, at: fn(Float) -> Point) -> List(Point) {
  do_sample_open(0, steps, at, [])
}

fn do_sample_open(
  i: Int,
  steps: Int,
  at: fn(Float) -> Point,
  acc: List(Point),
) -> List(Point) {
  case i >= steps {
    True -> list.reverse(acc)
    False ->
      do_sample_open(
        i + 1,
        steps,
        at,
        [at(int.to_float(i) /. int.to_float(steps)), ..acc],
      )
  }
}

fn reduce_rad(rad: Float) -> Float {
  let turns = rad /. tau
  let frac = turns -. float.floor(turns)
  let wrapped = frac *. tau
  case wrapped >. pi {
    True -> wrapped -. tau
    False -> wrapped
  }
}

// Taylor series through the x^17 term. reduce_rad keeps x in [-pi, pi], where
// this is accurate well past a pixel on the canvas.
fn sin_rad(x: Float) -> Float {
  let x2 = x *. x
  let t1 = x
  let t3 = t1 *. x2 /. 6.0
  let t5 = t3 *. x2 /. 20.0
  let t7 = t5 *. x2 /. 42.0
  let t9 = t7 *. x2 /. 72.0
  let t11 = t9 *. x2 /. 110.0
  let t13 = t11 *. x2 /. 156.0
  let t15 = t13 *. x2 /. 210.0
  let t17 = t15 *. x2 /. 272.0
  t1 -. t3 +. t5 -. t7 +. t9 -. t11 +. t13 -. t15 +. t17
}
