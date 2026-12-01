//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

pub type Shape {
  Line(start: Point, end: Point)
  // Prism extension. These are separate variants so Line stays a two-point
  // segment: the grader draws with Line, and a new field on it would break that.
  // color is a "#rrggbb" string chosen by the drawing, not by the app.
  ColorLine(start: Point, end: Point, color: String)
  Circle(center: Point, radius: Float, color: String)
  Disk(center: Point, radius: Float, color: String)
  // from and sweep are degrees, clockwise, with 0 pointing right.
  Arc(center: Point, radius: Float, from: Float, sweep: Float, color: String)
  Curve(start: Point, control: Point, end: Point, color: String)
  Cubic(start: Point, c1: Point, c2: Point, end: Point, color: String)
  Polygon(points: List(Point), color: String)
  Fill(points: List(Point), color: String)
  Box(corner: Point, width: Float, height: Float, color: String)
  Block(corner: Point, width: Float, height: Float, color: String)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
