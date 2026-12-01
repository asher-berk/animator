//// Drawing a program: call its draw function on the shape slider's value and
//// convert the list it returns into the Paths the animator renders.
////
//// The user's integers become the Float fields the geometry needs.

import errors.{type EvalError, BadDrawing, PathLimit}
import evaluator.{type GlobalFrame, type Value, VData, VInt, VList}
import gleam/int
import gleam/list
import gleam/result
import limits
import palette
import shape.{
  type Path, type Point, type Shape, Arc, Block, Box, Circle, ColorLine, Cubic,
  Curve, Disk, Fill, Line, Path, Point, Polygon,
}

// A polygon or fill longer than this is cut off. The renderer walks every
// point of every path on each frame.
const max_polygon_points = 2000

/// Call the program's draw function on shape_slider, returning its list of
/// paths or the evaluation error, so the app can show failures.
pub fn try_draw(
  shape_slider: Int,
  global: GlobalFrame,
) -> Result(List(Path), EvalError) {
  case evaluator.run("draw", [VInt(shape_slider)], global) {
    Ok(VList(items)) ->
      // The step allowance bounds what evaluation can build, but the
      // renderer redraws every path each frame, so a finished drawing is
      // also capped.
      case list.length(items) > limits.path_limit {
        True -> Error(PathLimit)
        False -> list.try_map(items, to_path)
      }
    Ok(_) -> Error(BadDrawing("return value of draw is not a list"))
    Error(err) -> Error(err)
  }
}

fn to_path(v: Value) -> Result(Path, EvalError) {
  case v {
    VData("Path", [shape, VInt(start), VInt(end), VInt(thickness)]) -> {
      use s <- result.try(to_shape(shape))
      Ok(Path(
        s,
        int.to_float(start),
        int.to_float(end),
        int.to_float(thickness),
      ))
    }
    _ -> Error(BadDrawing("some element is not a well-formed path"))
  }
}

fn to_shape(v: Value) -> Result(Shape, EvalError) {
  case v {
    VData("Line", [start, end]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      Ok(Line(a, b))
    }
    VData("ColorLine", [start, end, color]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      use ink <- result.try(to_color(color))
      Ok(ColorLine(a, b, ink))
    }
    VData("Circle", [center, VInt(radius), color]) -> {
      use c <- result.try(to_point(center))
      use ink <- result.try(to_color(color))
      Ok(Circle(c, int.to_float(radius), ink))
    }
    VData("Circle", _) ->
      Error(BadDrawing("Circle expects a center, a radius, and a Color"))
    VData("Disk", [center, VInt(radius), color]) -> {
      use c <- result.try(to_point(center))
      use ink <- result.try(to_color(color))
      Ok(Disk(c, int.to_float(radius), ink))
    }
    VData("Disk", _) ->
      Error(BadDrawing("Disk expects a center, a radius, and a Color"))
    VData("Arc", [center, VInt(radius), VInt(from), VInt(sweep), color]) -> {
      use c <- result.try(to_point(center))
      use ink <- result.try(to_color(color))
      Ok(Arc(
        c,
        int.to_float(radius),
        int.to_float(from),
        int.to_float(sweep),
        ink,
      ))
    }
    VData("Arc", _) ->
      Error(BadDrawing(
        "Arc expects a center, a radius, a start angle, a sweep, and a Color",
      ))
    VData("Curve", [start, control, finish, color]) -> {
      use a <- result.try(to_point(start))
      use control <- result.try(to_point(control))
      use b <- result.try(to_point(finish))
      use ink <- result.try(to_color(color))
      Ok(Curve(a, control, b, ink))
    }
    VData("Curve", _) ->
      Error(BadDrawing("Curve expects a start, a control, an end, and a Color"))
    VData("Cubic", [start, c1, c2, finish, color]) -> {
      use a <- result.try(to_point(start))
      use c1 <- result.try(to_point(c1))
      use c2 <- result.try(to_point(c2))
      use b <- result.try(to_point(finish))
      use ink <- result.try(to_color(color))
      Ok(Cubic(a, c1, c2, b, ink))
    }
    VData("Cubic", _) ->
      Error(BadDrawing(
        "Cubic expects a start, two controls, an end, and a Color",
      ))
    VData("Polygon", [points, color]) -> {
      use pts <- result.try(to_points(points))
      use ink <- result.try(to_color(color))
      Ok(Polygon(pts, ink))
    }
    VData("Polygon", _) ->
      Error(BadDrawing("Polygon expects a list of Points and a Color"))
    VData("Fill", [points, color]) -> {
      use pts <- result.try(to_points(points))
      use ink <- result.try(to_color(color))
      Ok(Fill(pts, ink))
    }
    VData("Fill", _) ->
      Error(BadDrawing("Fill expects a list of Points and a Color"))
    VData("Box", [corner, VInt(width), VInt(height), color]) -> {
      use c <- result.try(to_point(corner))
      use ink <- result.try(to_color(color))
      Ok(Box(c, int.to_float(width), int.to_float(height), ink))
    }
    VData("Box", _) ->
      Error(BadDrawing("Box expects a corner, a width, a height, and a Color"))
    VData("Block", [corner, VInt(width), VInt(height), color]) -> {
      use c <- result.try(to_point(corner))
      use ink <- result.try(to_color(color))
      Ok(Block(c, int.to_float(width), int.to_float(height), ink))
    }
    VData("Block", _) ->
      Error(BadDrawing("Block expects a corner, a width, a height, and a Color"))
    _ -> Error(BadDrawing("a Path's shape must be a recognized shape"))
  }
}

fn to_color(v: Value) -> Result(String, EvalError) {
  case v {
    VData("Color", [VInt(r), VInt(g), VInt(b)]) -> Ok(palette.hex(r, g, b))
    _ -> Error(BadDrawing("expected a Color, such as red or Color(220, 64, 72)"))
  }
}

fn to_points(v: Value) -> Result(List(Point), EvalError) {
  case v {
    VList(items) -> list.try_map(list.take(items, max_polygon_points), to_point)
    _ -> Error(BadDrawing("expected a list of Points"))
  }
}

fn to_point(v: Value) -> Result(Point, EvalError) {
  case v {
    VData("Point", [VInt(x), VInt(y)]) ->
      Ok(Point(int.to_float(x), int.to_float(y)))
    _ -> Error(BadDrawing("expected a Point"))
  }
}
