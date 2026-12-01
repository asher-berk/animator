//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class ColorLine extends $CustomType {
  constructor(start, end, color) {
    super();
    this.start = start;
    this.end = end;
    this.color = color;
  }
}
export const Shape$ColorLine = (start, end, color) =>
  new ColorLine(start, end, color);
export const Shape$isColorLine = (value) => value instanceof ColorLine;
export const Shape$ColorLine$start = (value) => value.start;
export const Shape$ColorLine$0 = (value) => value.start;
export const Shape$ColorLine$end = (value) => value.end;
export const Shape$ColorLine$1 = (value) => value.end;
export const Shape$ColorLine$color = (value) => value.color;
export const Shape$ColorLine$2 = (value) => value.color;

export class Circle extends $CustomType {
  constructor(center, radius, color) {
    super();
    this.center = center;
    this.radius = radius;
    this.color = color;
  }
}
export const Shape$Circle = (center, radius, color) =>
  new Circle(center, radius, color);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;
export const Shape$Circle$color = (value) => value.color;
export const Shape$Circle$2 = (value) => value.color;

export class Disk extends $CustomType {
  constructor(center, radius, color) {
    super();
    this.center = center;
    this.radius = radius;
    this.color = color;
  }
}
export const Shape$Disk = (center, radius, color) =>
  new Disk(center, radius, color);
export const Shape$isDisk = (value) => value instanceof Disk;
export const Shape$Disk$center = (value) => value.center;
export const Shape$Disk$0 = (value) => value.center;
export const Shape$Disk$radius = (value) => value.radius;
export const Shape$Disk$1 = (value) => value.radius;
export const Shape$Disk$color = (value) => value.color;
export const Shape$Disk$2 = (value) => value.color;

export class Arc extends $CustomType {
  constructor(center, radius, from, sweep, color) {
    super();
    this.center = center;
    this.radius = radius;
    this.from = from;
    this.sweep = sweep;
    this.color = color;
  }
}
export const Shape$Arc = (center, radius, from, sweep, color) =>
  new Arc(center, radius, from, sweep, color);
export const Shape$isArc = (value) => value instanceof Arc;
export const Shape$Arc$center = (value) => value.center;
export const Shape$Arc$0 = (value) => value.center;
export const Shape$Arc$radius = (value) => value.radius;
export const Shape$Arc$1 = (value) => value.radius;
export const Shape$Arc$from = (value) => value.from;
export const Shape$Arc$2 = (value) => value.from;
export const Shape$Arc$sweep = (value) => value.sweep;
export const Shape$Arc$3 = (value) => value.sweep;
export const Shape$Arc$color = (value) => value.color;
export const Shape$Arc$4 = (value) => value.color;

export class Curve extends $CustomType {
  constructor(start, control, end, color) {
    super();
    this.start = start;
    this.control = control;
    this.end = end;
    this.color = color;
  }
}
export const Shape$Curve = (start, control, end, color) =>
  new Curve(start, control, end, color);
export const Shape$isCurve = (value) => value instanceof Curve;
export const Shape$Curve$start = (value) => value.start;
export const Shape$Curve$0 = (value) => value.start;
export const Shape$Curve$control = (value) => value.control;
export const Shape$Curve$1 = (value) => value.control;
export const Shape$Curve$end = (value) => value.end;
export const Shape$Curve$2 = (value) => value.end;
export const Shape$Curve$color = (value) => value.color;
export const Shape$Curve$3 = (value) => value.color;

export class Cubic extends $CustomType {
  constructor(start, c1, c2, end, color) {
    super();
    this.start = start;
    this.c1 = c1;
    this.c2 = c2;
    this.end = end;
    this.color = color;
  }
}
export const Shape$Cubic = (start, c1, c2, end, color) =>
  new Cubic(start, c1, c2, end, color);
export const Shape$isCubic = (value) => value instanceof Cubic;
export const Shape$Cubic$start = (value) => value.start;
export const Shape$Cubic$0 = (value) => value.start;
export const Shape$Cubic$c1 = (value) => value.c1;
export const Shape$Cubic$1 = (value) => value.c1;
export const Shape$Cubic$c2 = (value) => value.c2;
export const Shape$Cubic$2 = (value) => value.c2;
export const Shape$Cubic$end = (value) => value.end;
export const Shape$Cubic$3 = (value) => value.end;
export const Shape$Cubic$color = (value) => value.color;
export const Shape$Cubic$4 = (value) => value.color;

export class Polygon extends $CustomType {
  constructor(points, color) {
    super();
    this.points = points;
    this.color = color;
  }
}
export const Shape$Polygon = (points, color) => new Polygon(points, color);
export const Shape$isPolygon = (value) => value instanceof Polygon;
export const Shape$Polygon$points = (value) => value.points;
export const Shape$Polygon$0 = (value) => value.points;
export const Shape$Polygon$color = (value) => value.color;
export const Shape$Polygon$1 = (value) => value.color;

export class Fill extends $CustomType {
  constructor(points, color) {
    super();
    this.points = points;
    this.color = color;
  }
}
export const Shape$Fill = (points, color) => new Fill(points, color);
export const Shape$isFill = (value) => value instanceof Fill;
export const Shape$Fill$points = (value) => value.points;
export const Shape$Fill$0 = (value) => value.points;
export const Shape$Fill$color = (value) => value.color;
export const Shape$Fill$1 = (value) => value.color;

export class Box extends $CustomType {
  constructor(corner, width, height, color) {
    super();
    this.corner = corner;
    this.width = width;
    this.height = height;
    this.color = color;
  }
}
export const Shape$Box = (corner, width, height, color) =>
  new Box(corner, width, height, color);
export const Shape$isBox = (value) => value instanceof Box;
export const Shape$Box$corner = (value) => value.corner;
export const Shape$Box$0 = (value) => value.corner;
export const Shape$Box$width = (value) => value.width;
export const Shape$Box$1 = (value) => value.width;
export const Shape$Box$height = (value) => value.height;
export const Shape$Box$2 = (value) => value.height;
export const Shape$Box$color = (value) => value.color;
export const Shape$Box$3 = (value) => value.color;

export class Block extends $CustomType {
  constructor(corner, width, height, color) {
    super();
    this.corner = corner;
    this.width = width;
    this.height = height;
    this.color = color;
  }
}
export const Shape$Block = (corner, width, height, color) =>
  new Block(corner, width, height, color);
export const Shape$isBlock = (value) => value instanceof Block;
export const Shape$Block$corner = (value) => value.corner;
export const Shape$Block$0 = (value) => value.corner;
export const Shape$Block$width = (value) => value.width;
export const Shape$Block$1 = (value) => value.width;
export const Shape$Block$height = (value) => value.height;
export const Shape$Block$2 = (value) => value.height;
export const Shape$Block$color = (value) => value.color;
export const Shape$Block$3 = (value) => value.color;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
