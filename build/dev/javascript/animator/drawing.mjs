//# sourceMappingURL=drawing.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $errors from "./errors.mjs";
import { BadDrawing, EvalError$PathLimit$const } from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { VData, VInt, VList } from "./evaluator.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
} from "./gleam.mjs";
import * as $limits from "./limits.mjs";
import * as $palette from "./palette.mjs";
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
  Path,
  Point,
  Polygon,
} from "./shape.mjs";

const max_polygon_points = 2000;

function to_color(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(
        new BadDrawing("expected a Color, such as red or Color(220, 64, 72)"),
      );
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("expected a Color, such as red or Color(220, 64, 72)"),
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(
            new BadDrawing(
              "expected a Color, such as red or Color(220, 64, 72)",
            ),
          );
        } else if ($2.tail instanceof $Empty) {
          let $3 = $.head;
          if ($3 instanceof VInt) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let $5 = $2.head;
              if ($5 instanceof VInt && v.tag === "Color") {
                let r = $3[0];
                let g = $4[0];
                let b = $5[0];
                return new Ok($palette.hex(r, g, b));
              } else {
                return new Error(
                  new BadDrawing(
                    "expected a Color, such as red or Color(220, 64, 72)",
                  ),
                );
              }
            } else {
              return new Error(
                new BadDrawing(
                  "expected a Color, such as red or Color(220, 64, 72)",
                ),
              );
            }
          } else {
            return new Error(
              new BadDrawing(
                "expected a Color, such as red or Color(220, 64, 72)",
              ),
            );
          }
        } else {
          return new Error(
            new BadDrawing(
              "expected a Color, such as red or Color(220, 64, 72)",
            ),
          );
        }
      }
    }
  } else {
    return new Error(
      new BadDrawing("expected a Color, such as red or Color(220, 64, 72)"),
    );
  }
}

function to_point(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("expected a Point"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(new BadDrawing("expected a Point"));
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt && v.tag === "Point") {
            let x = $2[0];
            let y = $3[0];
            return new Ok(new Point($int.to_float(x), $int.to_float(y)));
          } else {
            return new Error(new BadDrawing("expected a Point"));
          }
        } else {
          return new Error(new BadDrawing("expected a Point"));
        }
      } else {
        return new Error(new BadDrawing("expected a Point"));
      }
    }
  } else {
    return new Error(new BadDrawing("expected a Point"));
  }
}

function to_points(v) {
  if (v instanceof VList) {
    let items = v[0];
    return $list.try_map($list.take(items, max_polygon_points), to_point);
  } else {
    return new Error(new BadDrawing("expected a list of Points"));
  }
}

function to_shape(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      let $1 = v.tag;
      if ($1 === "Circle") {
        return new Error(
          new BadDrawing("Circle expects a center, a radius, and a Color"),
        );
      } else if ($1 === "Disk") {
        return new Error(
          new BadDrawing("Disk expects a center, a radius, and a Color"),
        );
      } else if ($1 === "Arc") {
        return new Error(
          new BadDrawing(
            "Arc expects a center, a radius, a start angle, a sweep, and a Color",
          ),
        );
      } else if ($1 === "Curve") {
        return new Error(
          new BadDrawing(
            "Curve expects a start, a control, an end, and a Color",
          ),
        );
      } else if ($1 === "Cubic") {
        return new Error(
          new BadDrawing(
            "Cubic expects a start, two controls, an end, and a Color",
          ),
        );
      } else if ($1 === "Polygon") {
        return new Error(
          new BadDrawing("Polygon expects a list of Points and a Color"),
        );
      } else if ($1 === "Fill") {
        return new Error(
          new BadDrawing("Fill expects a list of Points and a Color"),
        );
      } else if ($1 === "Box") {
        return new Error(
          new BadDrawing("Box expects a corner, a width, a height, and a Color"),
        );
      } else if ($1 === "Block") {
        return new Error(
          new BadDrawing(
            "Block expects a corner, a width, a height, and a Color",
          ),
        );
      } else {
        return new Error(
          new BadDrawing("a Path's shape must be a recognized shape"),
        );
      }
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        let $2 = v.tag;
        if ($2 === "Circle") {
          return new Error(
            new BadDrawing("Circle expects a center, a radius, and a Color"),
          );
        } else if ($2 === "Disk") {
          return new Error(
            new BadDrawing("Disk expects a center, a radius, and a Color"),
          );
        } else if ($2 === "Arc") {
          return new Error(
            new BadDrawing(
              "Arc expects a center, a radius, a start angle, a sweep, and a Color",
            ),
          );
        } else if ($2 === "Curve") {
          return new Error(
            new BadDrawing(
              "Curve expects a start, a control, an end, and a Color",
            ),
          );
        } else if ($2 === "Cubic") {
          return new Error(
            new BadDrawing(
              "Cubic expects a start, two controls, an end, and a Color",
            ),
          );
        } else if ($2 === "Polygon") {
          return new Error(
            new BadDrawing("Polygon expects a list of Points and a Color"),
          );
        } else if ($2 === "Fill") {
          return new Error(
            new BadDrawing("Fill expects a list of Points and a Color"),
          );
        } else if ($2 === "Box") {
          return new Error(
            new BadDrawing(
              "Box expects a corner, a width, a height, and a Color",
            ),
          );
        } else if ($2 === "Block") {
          return new Error(
            new BadDrawing(
              "Block expects a corner, a width, a height, and a Color",
            ),
          );
        } else {
          return new Error(
            new BadDrawing("a Path's shape must be a recognized shape"),
          );
        }
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          let $3 = v.tag;
          if ($3 === "Line") {
            let start = $.head;
            let end = $1.head;
            return $result.try$(
              to_point(start),
              (a) => {
                return $result.try$(
                  to_point(end),
                  (b) => { return new Ok(new Line(a, b)); },
                );
              },
            );
          } else if ($3 === "Circle") {
            return new Error(
              new BadDrawing("Circle expects a center, a radius, and a Color"),
            );
          } else if ($3 === "Disk") {
            return new Error(
              new BadDrawing("Disk expects a center, a radius, and a Color"),
            );
          } else if ($3 === "Arc") {
            return new Error(
              new BadDrawing(
                "Arc expects a center, a radius, a start angle, a sweep, and a Color",
              ),
            );
          } else if ($3 === "Curve") {
            return new Error(
              new BadDrawing(
                "Curve expects a start, a control, an end, and a Color",
              ),
            );
          } else if ($3 === "Cubic") {
            return new Error(
              new BadDrawing(
                "Cubic expects a start, two controls, an end, and a Color",
              ),
            );
          } else if ($3 === "Polygon") {
            let points = $.head;
            let color = $1.head;
            return $result.try$(
              to_points(points),
              (pts) => {
                return $result.try$(
                  to_color(color),
                  (ink) => { return new Ok(new Polygon(pts, ink)); },
                );
              },
            );
          } else if ($3 === "Fill") {
            let points = $.head;
            let color = $1.head;
            return $result.try$(
              to_points(points),
              (pts) => {
                return $result.try$(
                  to_color(color),
                  (ink) => { return new Ok(new Fill(pts, ink)); },
                );
              },
            );
          } else if ($3 === "Box") {
            return new Error(
              new BadDrawing(
                "Box expects a corner, a width, a height, and a Color",
              ),
            );
          } else if ($3 === "Block") {
            return new Error(
              new BadDrawing(
                "Block expects a corner, a width, a height, and a Color",
              ),
            );
          } else {
            return new Error(
              new BadDrawing("a Path's shape must be a recognized shape"),
            );
          }
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            let $4 = v.tag;
            if ($4 === "ColorLine") {
              let start = $.head;
              let end = $1.head;
              let color = $2.head;
              return $result.try$(
                to_point(start),
                (a) => {
                  return $result.try$(
                    to_point(end),
                    (b) => {
                      return $result.try$(
                        to_color(color),
                        (ink) => { return new Ok(new ColorLine(a, b, ink)); },
                      );
                    },
                  );
                },
              );
            } else if ($4 === "Circle") {
              let $5 = $1.head;
              if ($5 instanceof VInt) {
                let center = $.head;
                let color = $2.head;
                let radius = $5[0];
                return $result.try$(
                  to_point(center),
                  (c) => {
                    return $result.try$(
                      to_color(color),
                      (ink) => {
                        return new Ok(new Circle(c, $int.to_float(radius), ink));
                      },
                    );
                  },
                );
              } else {
                return new Error(
                  new BadDrawing(
                    "Circle expects a center, a radius, and a Color",
                  ),
                );
              }
            } else if ($4 === "Disk") {
              let $5 = $1.head;
              if ($5 instanceof VInt) {
                let center = $.head;
                let color = $2.head;
                let radius = $5[0];
                return $result.try$(
                  to_point(center),
                  (c) => {
                    return $result.try$(
                      to_color(color),
                      (ink) => {
                        return new Ok(new Disk(c, $int.to_float(radius), ink));
                      },
                    );
                  },
                );
              } else {
                return new Error(
                  new BadDrawing("Disk expects a center, a radius, and a Color"),
                );
              }
            } else if ($4 === "Arc") {
              return new Error(
                new BadDrawing(
                  "Arc expects a center, a radius, a start angle, a sweep, and a Color",
                ),
              );
            } else if ($4 === "Curve") {
              return new Error(
                new BadDrawing(
                  "Curve expects a start, a control, an end, and a Color",
                ),
              );
            } else if ($4 === "Cubic") {
              return new Error(
                new BadDrawing(
                  "Cubic expects a start, two controls, an end, and a Color",
                ),
              );
            } else if ($4 === "Polygon") {
              return new Error(
                new BadDrawing("Polygon expects a list of Points and a Color"),
              );
            } else if ($4 === "Fill") {
              return new Error(
                new BadDrawing("Fill expects a list of Points and a Color"),
              );
            } else if ($4 === "Box") {
              return new Error(
                new BadDrawing(
                  "Box expects a corner, a width, a height, and a Color",
                ),
              );
            } else if ($4 === "Block") {
              return new Error(
                new BadDrawing(
                  "Block expects a corner, a width, a height, and a Color",
                ),
              );
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else {
            let $4 = v.tag;
            if ($4 === "Circle") {
              return new Error(
                new BadDrawing("Circle expects a center, a radius, and a Color"),
              );
            } else if ($4 === "Disk") {
              return new Error(
                new BadDrawing("Disk expects a center, a radius, and a Color"),
              );
            } else if ($4 === "Arc") {
              let $5 = $3.tail;
              if ($5 instanceof $Empty) {
                return new Error(
                  new BadDrawing(
                    "Arc expects a center, a radius, a start angle, a sweep, and a Color",
                  ),
                );
              } else if ($5.tail instanceof $Empty) {
                let $6 = $1.head;
                if ($6 instanceof VInt) {
                  let $7 = $2.head;
                  if ($7 instanceof VInt) {
                    let $8 = $3.head;
                    if ($8 instanceof VInt) {
                      let center = $.head;
                      let color = $5.head;
                      let radius = $6[0];
                      let from = $7[0];
                      let sweep = $8[0];
                      return $result.try$(
                        to_point(center),
                        (c) => {
                          return $result.try$(
                            to_color(color),
                            (ink) => {
                              return new Ok(
                                new Arc(
                                  c,
                                  $int.to_float(radius),
                                  $int.to_float(from),
                                  $int.to_float(sweep),
                                  ink,
                                ),
                              );
                            },
                          );
                        },
                      );
                    } else {
                      return new Error(
                        new BadDrawing(
                          "Arc expects a center, a radius, a start angle, a sweep, and a Color",
                        ),
                      );
                    }
                  } else {
                    return new Error(
                      new BadDrawing(
                        "Arc expects a center, a radius, a start angle, a sweep, and a Color",
                      ),
                    );
                  }
                } else {
                  return new Error(
                    new BadDrawing(
                      "Arc expects a center, a radius, a start angle, a sweep, and a Color",
                    ),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing(
                    "Arc expects a center, a radius, a start angle, a sweep, and a Color",
                  ),
                );
              }
            } else if ($4 === "Curve") {
              if ($3.tail instanceof $Empty) {
                let start = $.head;
                let control = $1.head;
                let finish = $2.head;
                let color = $3.head;
                return $result.try$(
                  to_point(start),
                  (a) => {
                    return $result.try$(
                      to_point(control),
                      (control) => {
                        return $result.try$(
                          to_point(finish),
                          (b) => {
                            return $result.try$(
                              to_color(color),
                              (ink) => {
                                return new Ok(new Curve(a, control, b, ink));
                              },
                            );
                          },
                        );
                      },
                    );
                  },
                );
              } else {
                return new Error(
                  new BadDrawing(
                    "Curve expects a start, a control, an end, and a Color",
                  ),
                );
              }
            } else if ($4 === "Cubic") {
              let $5 = $3.tail;
              if ($5 instanceof $Empty) {
                return new Error(
                  new BadDrawing(
                    "Cubic expects a start, two controls, an end, and a Color",
                  ),
                );
              } else if ($5.tail instanceof $Empty) {
                let start = $.head;
                let c1 = $1.head;
                let c2 = $2.head;
                let finish = $3.head;
                let color = $5.head;
                return $result.try$(
                  to_point(start),
                  (a) => {
                    return $result.try$(
                      to_point(c1),
                      (c1) => {
                        return $result.try$(
                          to_point(c2),
                          (c2) => {
                            return $result.try$(
                              to_point(finish),
                              (b) => {
                                return $result.try$(
                                  to_color(color),
                                  (ink) => {
                                    return new Ok(new Cubic(a, c1, c2, b, ink));
                                  },
                                );
                              },
                            );
                          },
                        );
                      },
                    );
                  },
                );
              } else {
                return new Error(
                  new BadDrawing(
                    "Cubic expects a start, two controls, an end, and a Color",
                  ),
                );
              }
            } else if ($4 === "Polygon") {
              return new Error(
                new BadDrawing("Polygon expects a list of Points and a Color"),
              );
            } else if ($4 === "Fill") {
              return new Error(
                new BadDrawing("Fill expects a list of Points and a Color"),
              );
            } else if ($4 === "Box") {
              if ($3.tail instanceof $Empty) {
                let $5 = $1.head;
                if ($5 instanceof VInt) {
                  let $6 = $2.head;
                  if ($6 instanceof VInt) {
                    let corner = $.head;
                    let color = $3.head;
                    let width = $5[0];
                    let height = $6[0];
                    return $result.try$(
                      to_point(corner),
                      (c) => {
                        return $result.try$(
                          to_color(color),
                          (ink) => {
                            return new Ok(
                              new Box(
                                c,
                                $int.to_float(width),
                                $int.to_float(height),
                                ink,
                              ),
                            );
                          },
                        );
                      },
                    );
                  } else {
                    return new Error(
                      new BadDrawing(
                        "Box expects a corner, a width, a height, and a Color",
                      ),
                    );
                  }
                } else {
                  return new Error(
                    new BadDrawing(
                      "Box expects a corner, a width, a height, and a Color",
                    ),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing(
                    "Box expects a corner, a width, a height, and a Color",
                  ),
                );
              }
            } else if ($4 === "Block") {
              if ($3.tail instanceof $Empty) {
                let $5 = $1.head;
                if ($5 instanceof VInt) {
                  let $6 = $2.head;
                  if ($6 instanceof VInt) {
                    let corner = $.head;
                    let color = $3.head;
                    let width = $5[0];
                    let height = $6[0];
                    return $result.try$(
                      to_point(corner),
                      (c) => {
                        return $result.try$(
                          to_color(color),
                          (ink) => {
                            return new Ok(
                              new Block(
                                c,
                                $int.to_float(width),
                                $int.to_float(height),
                                ink,
                              ),
                            );
                          },
                        );
                      },
                    );
                  } else {
                    return new Error(
                      new BadDrawing(
                        "Block expects a corner, a width, a height, and a Color",
                      ),
                    );
                  }
                } else {
                  return new Error(
                    new BadDrawing(
                      "Block expects a corner, a width, a height, and a Color",
                    ),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing(
                    "Block expects a corner, a width, a height, and a Color",
                  ),
                );
              }
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          }
        }
      }
    }
  } else {
    return new Error(
      new BadDrawing("a Path's shape must be a recognized shape"),
    );
  }
}

function to_path(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("some element is not a well-formed path"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("some element is not a well-formed path"),
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(
            new BadDrawing("some element is not a well-formed path"),
          );
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          } else if ($3.tail instanceof $Empty) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let $5 = $2.head;
              if ($5 instanceof VInt) {
                let $6 = $3.head;
                if ($6 instanceof VInt && v.tag === "Path") {
                  let shape = $.head;
                  let start = $4[0];
                  let end = $5[0];
                  let thickness = $6[0];
                  return $result.try$(
                    to_shape(shape),
                    (s) => {
                      return new Ok(
                        new Path(
                          s,
                          $int.to_float(start),
                          $int.to_float(end),
                          $int.to_float(thickness),
                        ),
                      );
                    },
                  );
                } else {
                  return new Error(
                    new BadDrawing("some element is not a well-formed path"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("some element is not a well-formed path"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("some element is not a well-formed path"),
              );
            }
          } else {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          }
        }
      }
    }
  } else {
    return new Error(new BadDrawing("some element is not a well-formed path"));
  }
}

/**
 * Call the program's draw function on shape_slider, returning its list of
 * paths or the evaluation error, so the app can show failures.
 */
export function try_draw(shape_slider, global) {
  let $ = $evaluator.run(
    "draw",
    listPrepend(new VInt(shape_slider), $List$Empty$const),
    global,
  );
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof VList) {
      let items = $1[0];
      let $2 = $list.length(items) > $limits.path_limit;
      if ($2) {
        return new Error(EvalError$PathLimit$const);
      } else {
        return $list.try_map(items, to_path);
      }
    } else {
      return new Error(new BadDrawing("return value of draw is not a list"));
    }
  } else {
    return $;
  }
}
