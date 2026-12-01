//# sourceMappingURL=builtins.mjs.map
import * as $dict from "../gleam_stdlib/gleam/dict.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $errors from "./errors.mjs";
import { TypeError } from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { Builtin, VBool, VData, VFunc, VInt, VList, apply } from "./evaluator.mjs";
import * as $geometry from "./geometry.mjs";
import {
  Ok,
  Error,
  toList,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  remainderInt,
  divideFloat,
  divideInt,
} from "./gleam.mjs";
import * as $limits from "./limits.mjs";
import * as $mutable_dict from "./mutable_dict.mjs";
import * as $palette from "./palette.mjs";

function expects(name, what) {
  return new Error(new TypeError((name + " expects ") + what));
}

function point_value(x, y) {
  return new VData(
    "Point",
    listPrepend(new VInt(x), listPrepend(new VInt(y), $List$Empty$const)),
  );
}

function ring_points(loop$i, loop$sides, loop$radius, loop$degrees, loop$acc) {
  while (true) {
    let i = loop$i;
    let sides = loop$sides;
    let radius = loop$radius;
    let degrees = loop$degrees;
    let acc = loop$acc;
    let $ = i === sides;
    if ($) {
      return $list.reverse(acc);
    } else {
      let angle = $int.to_float(degrees) + (divideFloat(
        (360.0 * $int.to_float(i)),
        $int.to_float(sides)
      ));
      let x = $float.round($int.to_float(radius) * $geometry.cos_deg(angle));
      let y = $float.round($int.to_float(radius) * $geometry.sin_deg(angle));
      loop$i = i + 1;
      loop$sides = sides;
      loop$radius = radius;
      loop$degrees = degrees;
      loop$acc = listPrepend(point_value(x, y), acc);
    }
  }
}

function builtin_regular(args) {
  if (args instanceof $Empty) {
    return expects(
      "regular",
      "a side count, a radius, and a rotation in degrees",
    );
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects(
        "regular",
        "a side count, a radius, and a rotation in degrees",
      );
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects(
          "regular",
          "a side count, a radius, and a rotation in degrees",
        );
      } else if ($1.tail instanceof $Empty) {
        let $2 = args.head;
        if ($2 instanceof VInt) {
          let $3 = $.head;
          if ($3 instanceof VInt) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let sides = $2[0];
              let radius = $3[0];
              let degrees = $4[0];
              let $5 = sides < 3;
              if ($5) {
                return new Ok(new VList($List$Empty$const));
              } else {
                let sides$1 = $palette.clamp_int(sides, 3, 360);
                $limits.charge(sides$1);
                return new Ok(
                  new VList(
                    ring_points(0, sides$1, radius, degrees, $List$Empty$const),
                  ),
                );
              }
            } else {
              return expects(
                "regular",
                "a side count, a radius, and a rotation in degrees",
              );
            }
          } else {
            return expects(
              "regular",
              "a side count, a radius, and a rotation in degrees",
            );
          }
        } else {
          return expects(
            "regular",
            "a side count, a radius, and a rotation in degrees",
          );
        }
      } else {
        return expects(
          "regular",
          "a side count, a radius, and a rotation in degrees",
        );
      }
    }
  }
}

function builtin(name, num_args, run) {
  return [name, new VFunc(new Builtin(name, num_args, run))];
}

function point_coords(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(undefined);
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(undefined);
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt && v.tag === "Point") {
            let x = $2[0];
            let y = $3[0];
            return new Ok([x, y]);
          } else {
            return new Error(undefined);
          }
        } else {
          return new Error(undefined);
        }
      } else {
        return new Error(undefined);
      }
    }
  } else {
    return new Error(undefined);
  }
}

function builtin_turn(args) {
  if (args instanceof $Empty) {
    return expects("turn", "a Point and an angle in degrees");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("turn", "a Point and an angle in degrees");
    } else if ($.tail instanceof $Empty) {
      let $1 = $.head;
      if ($1 instanceof VInt) {
        let point = args.head;
        let degrees = $1[0];
        let $2 = point_coords(point);
        if ($2 instanceof Ok) {
          let x = $2[0][0];
          let y = $2[0][1];
          let angle = $int.to_float(degrees);
          let c = $geometry.cos_deg(angle);
          let s = $geometry.sin_deg(angle);
          let xf = $int.to_float(x);
          let yf = $int.to_float(y);
          return new Ok(
            point_value(
              $float.round((xf * c) - (yf * s)),
              $float.round((xf * s) + (yf * c)),
            ),
          );
        } else {
          return expects("turn", "a Point and an angle in degrees");
        }
      } else {
        return expects("turn", "a Point and an angle in degrees");
      }
    } else {
      return expects("turn", "a Point and an angle in degrees");
    }
  }
}

function round_lerp(a, b, t) {
  let t$1 = $palette.clamp_int(t, 0, 100);
  return $float.round(
    $int.to_float(a) + (((($int.to_float(b) - $int.to_float(a)) * $int.to_float(
      t$1,
    ))) / 100.0),
  );
}

function builtin_lerp(args) {
  if (args instanceof $Empty) {
    return expects("lerp", "two Points and an int percent");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("lerp", "two Points and an int percent");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects("lerp", "two Points and an int percent");
      } else if ($1.tail instanceof $Empty) {
        let $2 = $1.head;
        if ($2 instanceof VInt) {
          let a = args.head;
          let b = $.head;
          let t = $2[0];
          let $3 = point_coords(a);
          let $4 = point_coords(b);
          if ($3 instanceof Ok && $4 instanceof Ok) {
            let x1 = $3[0][0];
            let y1 = $3[0][1];
            let x2 = $4[0][0];
            let y2 = $4[0][1];
            return new Ok(
              point_value(round_lerp(x1, x2, t), round_lerp(y1, y2, t)),
            );
          } else {
            return expects("lerp", "two Points and an int percent");
          }
        } else {
          return expects("lerp", "two Points and an int percent");
        }
      } else {
        return expects("lerp", "two Points and an int percent");
      }
    }
  }
}

function round_mid(a, b) {
  return $float.round(($int.to_float(a) + $int.to_float(b)) / 2.0);
}

function builtin_mid(args) {
  if (args instanceof $Empty) {
    return expects("mid", "two Points");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("mid", "two Points");
    } else if ($.tail instanceof $Empty) {
      let a = args.head;
      let b = $.head;
      let $1 = point_coords(a);
      let $2 = point_coords(b);
      if ($1 instanceof Ok && $2 instanceof Ok) {
        let x1 = $1[0][0];
        let y1 = $1[0][1];
        let x2 = $2[0][0];
        let y2 = $2[0][1];
        return new Ok(point_value(round_mid(x1, x2), round_mid(y1, y2)));
      } else {
        return expects("mid", "two Points");
      }
    } else {
      return expects("mid", "two Points");
    }
  }
}

function builtin_offset(args) {
  if (args instanceof $Empty) {
    return expects("offset", "a Point, a dx, and a dy");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("offset", "a Point, a dx, and a dy");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects("offset", "a Point, a dx, and a dy");
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt) {
            let point = args.head;
            let dx = $2[0];
            let dy = $3[0];
            let $4 = point_coords(point);
            if ($4 instanceof Ok) {
              let x = $4[0][0];
              let y = $4[0][1];
              return new Ok(point_value(x + dx, y + dy));
            } else {
              return expects("offset", "a Point, a dx, and a dy");
            }
          } else {
            return expects("offset", "a Point, a dx, and a dy");
          }
        } else {
          return expects("offset", "a Point, a dx, and a dy");
        }
      } else {
        return expects("offset", "a Point, a dx, and a dy");
      }
    }
  }
}

function builtin_polar(args) {
  if (args instanceof $Empty) {
    return expects("polar", "an x, a y, a radius, and an angle in degrees");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("polar", "an x, a y, a radius, and an angle in degrees");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects("polar", "an x, a y, a radius, and an angle in degrees");
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return expects(
            "polar",
            "an x, a y, a radius, and an angle in degrees",
          );
        } else if ($2.tail instanceof $Empty) {
          let $3 = args.head;
          if ($3 instanceof VInt) {
            let $4 = $.head;
            if ($4 instanceof VInt) {
              let $5 = $1.head;
              if ($5 instanceof VInt) {
                let $6 = $2.head;
                if ($6 instanceof VInt) {
                  let x = $3[0];
                  let y = $4[0];
                  let radius = $5[0];
                  let degrees = $6[0];
                  let angle = $int.to_float(degrees);
                  let px = $float.round(
                    $int.to_float(x) + ($int.to_float(radius) * $geometry.cos_deg(
                      angle,
                    )),
                  );
                  let py = $float.round(
                    $int.to_float(y) + ($int.to_float(radius) * $geometry.sin_deg(
                      angle,
                    )),
                  );
                  return new Ok(point_value(px, py));
                } else {
                  return expects(
                    "polar",
                    "an x, a y, a radius, and an angle in degrees",
                  );
                }
              } else {
                return expects(
                  "polar",
                  "an x, a y, a radius, and an angle in degrees",
                );
              }
            } else {
              return expects(
                "polar",
                "an x, a y, a radius, and an angle in degrees",
              );
            }
          } else {
            return expects(
              "polar",
              "an x, a y, a radius, and an angle in degrees",
            );
          }
        } else {
          return expects(
            "polar",
            "an x, a y, a radius, and an angle in degrees",
          );
        }
      }
    }
  }
}

function color_value(r, g, b) {
  return new VData(
    "Color",
    listPrepend(
      new VInt(r),
      listPrepend(new VInt(g), listPrepend(new VInt(b), $List$Empty$const)),
    ),
  );
}

function color_channels(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(undefined);
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(undefined);
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(undefined);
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
                return new Ok([r, g, b]);
              } else {
                return new Error(undefined);
              }
            } else {
              return new Error(undefined);
            }
          } else {
            return new Error(undefined);
          }
        } else {
          return new Error(undefined);
        }
      }
    }
  } else {
    return new Error(undefined);
  }
}

function builtin_spin(args) {
  if (args instanceof $Empty) {
    return expects("spin", "a Color and an int number of degrees");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("spin", "a Color and an int number of degrees");
    } else if ($.tail instanceof $Empty) {
      let $1 = $.head;
      if ($1 instanceof VInt) {
        let color = args.head;
        let degrees = $1[0];
        let $2 = color_channels(color);
        if ($2 instanceof Ok) {
          let r = $2[0][0];
          let g = $2[0][1];
          let b = $2[0][2];
          let $3 = $palette.spin(r, g, b, degrees);
          let r$1 = $3[0];
          let g$1 = $3[1];
          let b$1 = $3[2];
          return new Ok(color_value(r$1, g$1, b$1));
        } else {
          return expects("spin", "a Color and an int number of degrees");
        }
      } else {
        return expects("spin", "a Color and an int number of degrees");
      }
    } else {
      return expects("spin", "a Color and an int number of degrees");
    }
  }
}

function builtin_shift(args) {
  if (args instanceof $Empty) {
    return expects("shift", "a Color and an int percent");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("shift", "a Color and an int percent");
    } else if ($.tail instanceof $Empty) {
      let $1 = $.head;
      if ($1 instanceof VInt) {
        let color = args.head;
        let amount = $1[0];
        let $2 = color_channels(color);
        if ($2 instanceof Ok) {
          let r = $2[0][0];
          let g = $2[0][1];
          let b = $2[0][2];
          let $3 = $palette.shift(r, g, b, amount);
          let r$1 = $3[0];
          let g$1 = $3[1];
          let b$1 = $3[2];
          return new Ok(color_value(r$1, g$1, b$1));
        } else {
          return expects("shift", "a Color and an int percent");
        }
      } else {
        return expects("shift", "a Color and an int percent");
      }
    } else {
      return expects("shift", "a Color and an int percent");
    }
  }
}

function builtin_mix(args) {
  if (args instanceof $Empty) {
    return expects("mix", "two Colors and an int percent");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("mix", "two Colors and an int percent");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects("mix", "two Colors and an int percent");
      } else if ($1.tail instanceof $Empty) {
        let $2 = $1.head;
        if ($2 instanceof VInt) {
          let a = args.head;
          let b = $.head;
          let t = $2[0];
          let $3 = color_channels(a);
          let $4 = color_channels(b);
          if ($3 instanceof Ok && $4 instanceof Ok) {
            let r1 = $3[0][0];
            let g1 = $3[0][1];
            let b1 = $3[0][2];
            let r2 = $4[0][0];
            let g2 = $4[0][1];
            let b2 = $4[0][2];
            let $5 = $palette.mix(r1, g1, b1, r2, g2, b2, t);
            let r = $5[0];
            let g = $5[1];
            let b$1 = $5[2];
            return new Ok(color_value(r, g, b$1));
          } else {
            return expects("mix", "two Colors and an int percent");
          }
        } else {
          return expects("mix", "two Colors and an int percent");
        }
      } else {
        return expects("mix", "two Colors and an int percent");
      }
    }
  }
}

function prism_builtins() {
  return toList([
    ["cream", color_value(232, 216, 176)],
    ["ink", color_value(26, 26, 46)],
    ["red", color_value(220, 64, 72)],
    ["orange", color_value(232, 122, 48)],
    ["gold", color_value(232, 186, 74)],
    ["green", color_value(72, 168, 112)],
    ["teal", color_value(64, 186, 176)],
    ["blue", color_value(78, 140, 220)],
    ["indigo", color_value(108, 96, 210)],
    ["violet", color_value(168, 96, 210)],
    ["pink", color_value(230, 110, 160)],
    ["white", color_value(245, 240, 230)],
    ["black", color_value(16, 16, 24)],
    builtin("mix", 3, builtin_mix),
    builtin("shift", 2, builtin_shift),
    builtin("spin", 2, builtin_spin),
    builtin("polar", 4, builtin_polar),
    builtin("offset", 3, builtin_offset),
    builtin("mid", 2, builtin_mid),
    builtin("lerp", 3, builtin_lerp),
    builtin("turn", 2, builtin_turn),
    builtin("regular", 3, builtin_regular),
  ]);
}

function list_builtins() {
  return listPrepend(
    builtin(
      "list.map",
      2,
      (args) => {
        if (args instanceof $Empty) {
          return expects("list.map", "a list and a function");
        } else {
          let $ = args.tail;
          if ($ instanceof $Empty) {
            return expects("list.map", "a list and a function");
          } else if ($.tail instanceof $Empty) {
            let $1 = args.head;
            if ($1 instanceof VList) {
              let f = $.head;
              let xs = $1[0];
              return $result.map(
                $list.try_map(
                  xs,
                  (x) => { return apply(f, listPrepend(x, $List$Empty$const)); },
                ),
                (var0) => { return new VList(var0); },
              );
            } else {
              return expects("list.map", "a list and a function");
            }
          } else {
            return expects("list.map", "a list and a function");
          }
        }
      },
    ),
    listPrepend(
      builtin(
        "list.filter",
        2,
        (args) => {
          if (args instanceof $Empty) {
            return expects("list.filter", "a list and a function");
          } else {
            let $ = args.tail;
            if ($ instanceof $Empty) {
              return expects("list.filter", "a list and a function");
            } else if ($.tail instanceof $Empty) {
              let $1 = args.head;
              if ($1 instanceof VList) {
                let keep = $.head;
                let xs = $1[0];
                return $result.map(
                  $list.try_fold(
                    xs,
                    $List$Empty$const,
                    (acc, x) => {
                      let $2 = apply(keep, listPrepend(x, $List$Empty$const));
                      if ($2 instanceof Ok) {
                        let $3 = $2[0];
                        if ($3 instanceof VBool) {
                          if ($3[0]) {
                            return new Ok(listPrepend(x, acc));
                          } else {
                            return new Ok(acc);
                          }
                        } else {
                          return new Error(
                            new TypeError(
                              "list.filter's function must return True or False",
                            ),
                          );
                        }
                      } else {
                        return $2;
                      }
                    },
                  ),
                  (kept) => { return new VList($list.reverse(kept)); },
                );
              } else {
                return expects("list.filter", "a list and a function");
              }
            } else {
              return expects("list.filter", "a list and a function");
            }
          }
        },
      ),
      listPrepend(
        builtin(
          "list.append",
          2,
          (args) => {
            if (args instanceof $Empty) {
              return expects("list.append", "two lists");
            } else {
              let $ = args.tail;
              if ($ instanceof $Empty) {
                return expects("list.append", "two lists");
              } else if ($.tail instanceof $Empty) {
                let $1 = args.head;
                if ($1 instanceof VList) {
                  let $2 = $.head;
                  if ($2 instanceof VList) {
                    let xs = $1[0];
                    let ys = $2[0];
                    $limits.charge($list.length(xs));
                    return new Ok(new VList($list.append(xs, ys)));
                  } else {
                    return expects("list.append", "two lists");
                  }
                } else {
                  return expects("list.append", "two lists");
                }
              } else {
                return expects("list.append", "two lists");
              }
            }
          },
        ),
        listPrepend(
          builtin(
            "list.length",
            1,
            (args) => {
              if (args instanceof $Empty) {
                return expects("list.length", "a list");
              } else if (args.tail instanceof $Empty) {
                let $ = args.head;
                if ($ instanceof VList) {
                  let xs = $[0];
                  let length = $list.length(xs);
                  $limits.charge(length);
                  return new Ok(new VInt(length));
                } else {
                  return expects("list.length", "a list");
                }
              } else {
                return expects("list.length", "a list");
              }
            },
          ),
          listPrepend(
            builtin(
              "list.flatten",
              1,
              (args) => {
                if (args instanceof $Empty) {
                  return expects("list.flatten", "a list of lists");
                } else if (args.tail instanceof $Empty) {
                  let $ = args.head;
                  if ($ instanceof VList) {
                    let xss = $[0];
                    return $result.try$(
                      $list.try_map(
                        xss,
                        (xs) => {
                          if (xs instanceof VList) {
                            let elements = xs[0];
                            return new Ok(elements);
                          } else {
                            return expects("list.flatten", "a list");
                          }
                        },
                      ),
                      (lists) => {
                        let total = $list.fold(
                          lists,
                          0,
                          (n, l) => { return n + $list.length(l); },
                        );
                        $limits.charge($list.length(lists) + total);
                        return new Ok(new VList($list.flatten(lists)));
                      },
                    );
                  } else {
                    return expects("list.flatten", "a list of lists");
                  }
                } else {
                  return expects("list.flatten", "a list of lists");
                }
              },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function constructors() {
  return $list.map(
    $evaluator.constructors,
    (entry) => {
      let tag = entry[0];
      let fields = entry[1];
      return builtin(
        tag,
        $list.length(fields),
        (args) => { return new Ok(new VData(tag, args)); },
      );
    },
  );
}

function int_cmp(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two ints");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two ints");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VInt) {
            let $2 = $.head;
            if ($2 instanceof VInt) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VBool(op(x, y)));
            } else {
              return expects(name, "two ints");
            }
          } else {
            return expects(name, "two ints");
          }
        } else {
          return expects(name, "two ints");
        }
      }
    },
  );
}

function int_op(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two ints");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two ints");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VInt) {
            let $2 = $.head;
            if ($2 instanceof VInt) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VInt(op(x, y)));
            } else {
              return expects(name, "two ints");
            }
          } else {
            return expects(name, "two ints");
          }
        } else {
          return expects(name, "two ints");
        }
      }
    },
  );
}

function bool_op(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two Bools");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two Bools");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VBool) {
            let $2 = $.head;
            if ($2 instanceof VBool) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VBool(op(x, y)));
            } else {
              return expects(name, "two Bools");
            }
          } else {
            return expects(name, "two Bools");
          }
        } else {
          return expects(name, "two Bools");
        }
      }
    },
  );
}

function value_equal_lists(loop$xs, loop$ys) {
  while (true) {
    let xs = loop$xs;
    let ys = loop$ys;
    if (xs instanceof $Empty) {
      if (ys instanceof $Empty) {
        return new Ok(true);
      } else {
        return new Ok(false);
      }
    } else if (ys instanceof $Empty) {
      return new Ok(false);
    } else {
      let x = xs.head;
      let rx = xs.tail;
      let y = ys.head;
      let ry = ys.tail;
      let $ = value_equal(x, y);
      if ($ instanceof Ok && $[0]) {
        loop$xs = rx;
        loop$ys = ry;
      } else {
        return $;
      }
    }
  }
}

function value_equal(a, b) {
  $limits.charge(1);
  if (a instanceof VBool && b instanceof VBool) {
    let x = a[0];
    let y = b[0];
    return new Ok(x === y);
  } else if (a instanceof VInt && b instanceof VInt) {
    let x = a[0];
    let y = b[0];
    return new Ok(x === y);
  } else if (a instanceof VList && b instanceof VList) {
    let xs = a[0];
    let ys = b[0];
    return value_equal_lists(xs, ys);
  } else if (a instanceof VData && b instanceof VData) {
    let t1 = a.tag;
    let xs = a.fields;
    let t2 = b.tag;
    let ys = b.fields;
    let $ = t1 === t2;
    if ($) {
      return value_equal_lists(xs, ys);
    } else {
      return new Ok(false);
    }
  } else {
    return new Ok(false);
  }
}

function builtin_not_eq(args) {
  if (args instanceof $Empty) {
    return expects("!=", "two values");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("!=", "two values");
    } else if ($.tail instanceof $Empty) {
      let a = args.head;
      let b = $.head;
      return $result.map(
        value_equal(a, b),
        (equal) => { return new VBool(!equal); },
      );
    } else {
      return expects("!=", "two values");
    }
  }
}

function builtin_eq(args) {
  if (args instanceof $Empty) {
    return expects("==", "two values");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("==", "two values");
    } else if ($.tail instanceof $Empty) {
      let a = args.head;
      let b = $.head;
      return $result.map(
        value_equal(a, b),
        (var0) => { return new VBool(var0); },
      );
    } else {
      return expects("==", "two values");
    }
  }
}

function builtin_abs(args) {
  if (args instanceof $Empty) {
    return expects("abs", "one int");
  } else if (args.tail instanceof $Empty) {
    let $ = args.head;
    if ($ instanceof VInt) {
      let n = $[0];
      return new Ok(new VInt($int.absolute_value(n)));
    } else {
      return expects("abs", "one int");
    }
  } else {
    return expects("abs", "one int");
  }
}

function builtin_random(args) {
  if (args instanceof $Empty) {
    return expects("random", "two ints");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("random", "two ints");
    } else if ($.tail instanceof $Empty) {
      let $1 = args.head;
      if ($1 instanceof VInt) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let min = $1[0];
          let max = $2[0];
          let $3 = max <= min;
          if ($3) {
            return new Ok(new VInt(min));
          } else {
            return new Ok(
              new VInt(
                min + $float.truncate(
                  $float.random() * $int.to_float(max - min),
                ),
              ),
            );
          }
        } else {
          return expects("random", "two ints");
        }
      } else {
        return expects("random", "two ints");
      }
    } else {
      return expects("random", "two ints");
    }
  }
}

function builtins() {
  return $dict.from_list(
    listPrepend(
      builtin("random", 2, builtin_random),
      listPrepend(
        builtin("abs", 1, builtin_abs),
        listPrepend(
          builtin("==", 2, builtin_eq),
          listPrepend(
            builtin("!=", 2, builtin_not_eq),
            listPrepend(
              bool_op("&&", (x, y) => { return x && y; }),
              listPrepend(
                bool_op("||", (x, y) => { return x || y; }),
                listPrepend(
                  int_op("+", (x, y) => { return x + y; }),
                  listPrepend(
                    int_op("-", (x, y) => { return x - y; }),
                    listPrepend(
                      int_op("*", (x, y) => { return x * y; }),
                      listPrepend(
                        int_op("/", (x, y) => { return divideInt(x, y); }),
                        listPrepend(
                          int_op("%", (x, y) => { return remainderInt(x, y); }),
                          listPrepend(
                            int_cmp("<", (x, y) => { return x < y; }),
                            listPrepend(
                              int_cmp(">", (x, y) => { return x > y; }),
                              listPrepend(
                                int_cmp("<=", (x, y) => { return x <= y; }),
                                listPrepend(
                                  int_cmp(">=", (x, y) => { return x >= y; }),
                                  $list.append(
                                    constructors(),
                                    $list.append(
                                      list_builtins(),
                                      prism_builtins(),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

/**
 * A new global frame that binds the built-ins, ready for
 * parser.parse_program to add a program's functions.
 */
export function global_frame() {
  let frame = $mutable_dict.new$();
  let bind = (name, value) => {
    return $mutable_dict.insert(frame, name, value);
  };
  $dict.each(builtins(), bind);
  return frame;
}
