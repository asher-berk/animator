//# sourceMappingURL=render.mjs.map
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import * as $geometry from "./geometry.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import {
  Arc,
  Block,
  Box,
  Circle,
  ColorLine,
  Cubic,
  Curve,
  Disk,
  Fill,
  Line,
  Polygon,
} from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end, filled) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
    this.filled = filled;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end, filled) =>
  new RenderPath(points, thickness, color, start, end, filled);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;
export const RenderPath$RenderPath$filled = (value) => value.filled;
export const RenderPath$RenderPath$5 = (value) => value.filled;

function fill(points, path, color) {
  return new RenderPath(
    points,
    path.thickness,
    color,
    path.start,
    path.end,
    true,
  );
}

function stroke(points, path, color) {
  return new RenderPath(
    points,
    path.thickness,
    color,
    path.start,
    path.end,
    false,
  );
}

export function render_path(path, color) {
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    return stroke(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      path,
      color,
    );
  } else if ($ instanceof ColorLine) {
    let a = $.start;
    let b = $.end;
    let ink = $.color;
    return stroke(listPrepend(a, listPrepend(b, $List$Empty$const)), path, ink);
  } else if ($ instanceof Circle) {
    let center = $.center;
    let radius = $.radius;
    let ink = $.color;
    return stroke($geometry.arc_points(center, radius, 0.0, 360.0), path, ink);
  } else if ($ instanceof Disk) {
    let center = $.center;
    let radius = $.radius;
    let ink = $.color;
    return fill($geometry.arc_points(center, radius, 0.0, 360.0), path, ink);
  } else if ($ instanceof Arc) {
    let center = $.center;
    let radius = $.radius;
    let from = $.from;
    let sweep = $.sweep;
    let ink = $.color;
    return stroke($geometry.arc_points(center, radius, from, sweep), path, ink);
  } else if ($ instanceof Curve) {
    let start = $.start;
    let control = $.control;
    let finish = $.end;
    let ink = $.color;
    return stroke($geometry.quad_points(start, control, finish), path, ink);
  } else if ($ instanceof Cubic) {
    let start = $.start;
    let c1 = $.c1;
    let c2 = $.c2;
    let finish = $.end;
    let ink = $.color;
    return stroke($geometry.cubic_points(start, c1, c2, finish), path, ink);
  } else if ($ instanceof Polygon) {
    let points = $.points;
    let ink = $.color;
    return stroke($geometry.close_loop(points), path, ink);
  } else if ($ instanceof Fill) {
    let points = $.points;
    let ink = $.color;
    return fill($geometry.close_loop(points), path, ink);
  } else if ($ instanceof Box) {
    let corner = $.corner;
    let width = $.width;
    let height = $.height;
    let ink = $.color;
    return stroke(
      $geometry.close_loop($geometry.rect_points(corner, width, height)),
      path,
      ink,
    );
  } else {
    let corner = $.corner;
    let width = $.width;
    let height = $.height;
    let ink = $.color;
    return fill(
      $geometry.close_loop($geometry.rect_points(corner, width, height)),
      path,
      ink,
    );
  }
}
