//// Convert each shape into a list of points called a RenderPath.

import geometry
import shape.{
  type Path, type Point, Arc, Block, Box, Circle, ColorLine, Cubic, Curve, Disk,
  Fill, Line, Polygon,
}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a
/// second) between which the reveal runs — so the renderer's clock needs no shape
/// knowledge. These are the starter's fields, unchanged: a filled shape (Disk,
/// Block, Fill) is marked by fill_prefix at the front of its color instead of an
/// extra field, so a plain Line reaches setDrawing exactly as before.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

/// Put in front of a color to ask canvas.mjs to fill the revealed portion of the
/// path as well as stroke it. canvas.mjs strips it before drawing.
pub const fill_prefix = "fill:"

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

pub fn render_path(path: Path, color: String) -> RenderPath {
  case path.shape {
    Line(a, b) -> stroke([a, b], path, color)
    ColorLine(a, b, ink) -> stroke([a, b], path, ink)
    Circle(center, radius, ink) ->
      stroke(geometry.arc_points(center, radius, 0.0, 360.0), path, ink)
    Disk(center, radius, ink) ->
      fill(geometry.arc_points(center, radius, 0.0, 360.0), path, ink)
    Arc(center, radius, from, sweep, ink) ->
      stroke(geometry.arc_points(center, radius, from, sweep), path, ink)
    Curve(start, control, finish, ink) ->
      stroke(geometry.quad_points(start, control, finish), path, ink)
    Cubic(start, c1, c2, finish, ink) ->
      stroke(geometry.cubic_points(start, c1, c2, finish), path, ink)
    Polygon(points, ink) -> stroke(geometry.close_loop(points), path, ink)
    Fill(points, ink) -> fill(geometry.close_loop(points), path, ink)
    Box(corner, width, height, ink) ->
      stroke(geometry.close_loop(geometry.rect_points(corner, width, height)), path, ink)
    Block(corner, width, height, ink) ->
      fill(geometry.close_loop(geometry.rect_points(corner, width, height)), path, ink)
  }
}

fn stroke(points: List(Point), path: Path, color: String) -> RenderPath {
  RenderPath(points, path.thickness, color, path.start, path.end)
}

fn fill(points: List(Point), path: Path, color: String) -> RenderPath {
  RenderPath(points, path.thickness, fill_prefix <> color, path.start, path.end)
}
