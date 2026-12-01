//# sourceMappingURL=geometry.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Point } from "./shape.mjs";

const pi = 3.141592653589793;

const tau = 6.283185307179586;

const quad_steps = 24;

const cubic_steps = 32;

function reduce_rad(rad) {
  let turns = divideFloat(rad, tau);
  let frac = turns - $float.floor(turns);
  let wrapped = frac * tau;
  let $ = wrapped > pi;
  if ($) {
    return wrapped - tau;
  } else {
    return wrapped;
  }
}

function sin_rad(x) {
  let x2 = x * x;
  let t1 = x;
  let t3 = ((t1 * x2)) / 6.0;
  let t5 = ((t3 * x2)) / 20.0;
  let t7 = ((t5 * x2)) / 42.0;
  let t9 = ((t7 * x2)) / 72.0;
  let t11 = ((t9 * x2)) / 110.0;
  let t13 = ((t11 * x2)) / 156.0;
  let t15 = ((t13 * x2)) / 210.0;
  let t17 = ((t15 * x2)) / 272.0;
  return (((((((t1 - t3) + t5) - t7) + t9) - t11) + t13) - t15) + t17;
}

/**
 * Sine of an angle in degrees.
 */
export function sin_deg(degrees) {
  return sin_rad(reduce_rad(((degrees * pi)) / 180.0));
}

/**
 * Cosine of an angle in degrees.
 */
export function cos_deg(degrees) {
  return sin_deg(degrees + 90.0);
}

function do_sample(loop$i, loop$steps, loop$at, loop$acc) {
  while (true) {
    let i = loop$i;
    let steps = loop$steps;
    let at = loop$at;
    let acc = loop$acc;
    let $ = i > steps;
    if ($) {
      return $list.reverse(acc);
    } else {
      loop$i = i + 1;
      loop$steps = steps;
      loop$at = at;
      loop$acc = listPrepend(
        at(divideFloat($int.to_float(i), $int.to_float(steps))),
        acc,
      );
    }
  }
}

function sample(steps, at) {
  return do_sample(0, steps, at, $List$Empty$const);
}

function do_sample_open(loop$i, loop$steps, loop$at, loop$acc) {
  while (true) {
    let i = loop$i;
    let steps = loop$steps;
    let at = loop$at;
    let acc = loop$acc;
    let $ = i >= steps;
    if ($) {
      return $list.reverse(acc);
    } else {
      loop$i = i + 1;
      loop$steps = steps;
      loop$at = at;
      loop$acc = listPrepend(
        at(divideFloat($int.to_float(i), $int.to_float(steps))),
        acc,
      );
    }
  }
}

function sample_open(steps, at) {
  return do_sample_open(0, steps, at, $List$Empty$const);
}

/**
 * Repeat the first point at the end so the last segment closes the outline.
 */
export function close_loop(points) {
  if (points instanceof $Empty) {
    return points;
  } else {
    let first = points.head;
    return $list.append(points, listPrepend(first, $List$Empty$const));
  }
}

function at_angle(center, radius, degrees) {
  return new Point(
    center.x + (radius * cos_deg(degrees)),
    center.y + (radius * sin_deg(degrees)),
  );
}

function arc_steps(sweep) {
  let n = $float.round($float.absolute_value(sweep) / 4.0);
  let $ = n < 8;
  if ($) {
    return 8;
  } else {
    let $1 = n > 90;
    if ($1) {
      return 90;
    } else {
      return n;
    }
  }
}

function clamp_sweep(sweep) {
  let $ = sweep > 360.0;
  if ($) {
    return 360.0;
  } else {
    let $1 = sweep < -360.0;
    if ($1) {
      return -360.0;
    } else {
      return sweep;
    }
  }
}

/**
 * Points along the arc. A sweep of ±360 (or more, which is clamped) is closed
 * exactly, so a full circle has no seam. radius is taken as a length.
 */
export function arc_points(center, radius, from, sweep) {
  let radius$1 = $float.absolute_value(radius);
  let $ = radius$1 < 0.5;
  if ($) {
    return $List$Empty$const;
  } else {
    let sweep$1 = clamp_sweep(sweep);
    let steps = arc_steps(sweep$1);
    let at = (t) => { return at_angle(center, radius$1, from + (sweep$1 * t)); };
    let $1 = $float.absolute_value(sweep$1) > 359.5;
    if ($1) {
      return close_loop(sample_open(steps, at));
    } else {
      return sample(steps, at);
    }
  }
}

/**
 * A quadratic Bezier from start through control to finish, including both ends.
 */
export function quad_points(start, control, finish) {
  return sample(
    quad_steps,
    (t) => {
      let u = 1.0 - t;
      return new Point(
        (((u * u) * start.x) + (((2.0 * u) * t) * control.x)) + ((t * t) * finish.x),
        (((u * u) * start.y) + (((2.0 * u) * t) * control.y)) + ((t * t) * finish.y),
      );
    },
  );
}

/**
 * A cubic Bezier from start through c1 and c2 to finish, including both ends.
 */
export function cubic_points(start, c1, c2, finish) {
  return sample(
    cubic_steps,
    (t) => {
      let u = 1.0 - t;
      let uu = u * u;
      let tt = t * t;
      return new Point(
        ((((uu * u) * start.x) + (((3.0 * uu) * t) * c1.x)) + (((3.0 * u) * tt) * c2.x)) + ((tt * t) * finish.x),
        ((((uu * u) * start.y) + (((3.0 * uu) * t) * c1.y)) + (((3.0 * u) * tt) * c2.y)) + ((tt * t) * finish.y),
      );
    },
  );
}

/**
 * The four corners of an axis-aligned rectangle, not yet closed.
 */
export function rect_points(corner, width, height) {
  let x = corner.x;
  let y = corner.y;
  return listPrepend(
    corner,
    listPrepend(
      new Point(x + width, y),
      listPrepend(
        new Point(x + width, y + height),
        listPrepend(new Point(x, y + height), $List$Empty$const),
      ),
    ),
  );
}
