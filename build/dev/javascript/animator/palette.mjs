//# sourceMappingURL=palette.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import { divideFloat } from "./gleam.mjs";

/**
 * Clamp n into lo..hi.
 */
export function clamp_int(n, lo, hi) {
  let $ = n < lo;
  if ($) {
    return lo;
  } else {
    let $1 = n > hi;
    if ($1) {
      return hi;
    } else {
      return n;
    }
  }
}

function hex_digit(n) {
  if (n === 0) {
    return "0";
  } else if (n === 1) {
    return "1";
  } else if (n === 2) {
    return "2";
  } else if (n === 3) {
    return "3";
  } else if (n === 4) {
    return "4";
  } else if (n === 5) {
    return "5";
  } else if (n === 6) {
    return "6";
  } else if (n === 7) {
    return "7";
  } else if (n === 8) {
    return "8";
  } else if (n === 9) {
    return "9";
  } else if (n === 10) {
    return "a";
  } else if (n === 11) {
    return "b";
  } else if (n === 12) {
    return "c";
  } else if (n === 13) {
    return "d";
  } else if (n === 14) {
    return "e";
  } else if (n === 15) {
    return "f";
  } else {
    return "0";
  }
}

function byte(n) {
  let n$1 = clamp_int(n, 0, 255);
  return hex_digit(globalThis.Math.trunc(n$1 / 16)) + hex_digit(n$1 % 16);
}

/**
 * "#rrggbb", with each channel clamped into 0..255.
 */
export function hex(r, g, b) {
  return (("#" + byte(r)) + byte(g)) + byte(b);
}

function mix_channel(a, b, t) {
  let a$1 = clamp_int(a, 0, 255);
  let b$1 = clamp_int(b, 0, 255);
  return a$1 + (globalThis.Math.trunc(((b$1 - a$1) * t) / 100));
}

/**
 * Blend from the first color toward the second. t is a percent, clamped to 0..100.
 */
export function mix(r1, g1, b1, r2, g2, b2, t) {
  let t$1 = clamp_int(t, 0, 100);
  return [
    mix_channel(r1, r2, t$1),
    mix_channel(g1, g2, t$1),
    mix_channel(b1, b2, t$1),
  ];
}

function shift_channel(c, amount) {
  let c$1 = clamp_int(c, 0, 255);
  let $ = amount >= 0;
  if ($) {
    return c$1 + (globalThis.Math.trunc(((255 - c$1) * amount) / 100));
  } else {
    return globalThis.Math.trunc((c$1 * (100 + amount)) / 100);
  }
}

/**
 * Lighten (positive amount) or darken (negative) by a percent, clamped to -100..100.
 * 100 is white and -100 is black.
 */
export function shift(r, g, b, amount) {
  let amount$1 = clamp_int(amount, -100, 100);
  return [
    shift_channel(r, amount$1),
    shift_channel(g, amount$1),
    shift_channel(b, amount$1),
  ];
}

function wrap_degrees(degrees) {
  let turns = degrees / 360.0;
  let frac = turns - $float.floor(turns);
  return frac * 360.0;
}

function wrap_unit(loop$t) {
  while (true) {
    let t = loop$t;
    let $ = t < 0.0;
    if ($) {
      loop$t = t + 1.0;
    } else {
      let $1 = t > 1.0;
      if ($1) {
        loop$t = t - 1.0;
      } else {
        return t;
      }
    }
  }
}

function hue_to_rgb(p, q, t) {
  let t$1 = wrap_unit(t);
  let $ = t$1 < (1.0 / 6.0);
  if ($) {
    return p + (((q - p) * 6.0) * t$1);
  } else {
    let $1 = t$1 < 0.5;
    if ($1) {
      return q;
    } else {
      let $2 = t$1 < (2.0 / 3.0);
      if ($2) {
        return p + (((q - p) * ((2.0 / 3.0) - t$1)) * 6.0);
      } else {
        return p;
      }
    }
  }
}

function unit_channel(x) {
  return clamp_int($float.round(x * 255.0), 0, 255);
}

function hsl_to_rgb(h, s, l) {
  let $ = s < 1e-5;
  if ($) {
    let v = unit_channel(l);
    return [v, v, v];
  } else {
    let _block;
    let $1 = l < 0.5;
    if ($1) {
      _block = l * (1.0 + s);
    } else {
      _block = (l + s) - (l * s);
    }
    let q = _block;
    let p = (2.0 * l) - q;
    let hk = h / 360.0;
    return [
      unit_channel(hue_to_rgb(p, q, hk + (1.0 / 3.0))),
      unit_channel(hue_to_rgb(p, q, hk)),
      unit_channel(hue_to_rgb(p, q, hk - (1.0 / 3.0))),
    ];
  }
}

function hue_degrees(r, g, b, max, delta) {
  let _block;
  let $ = max === r;
  if ($) {
    let base = divideFloat((g - b), delta);
    let $1 = g < b;
    if ($1) {
      _block = base + 6.0;
    } else {
      _block = base;
    }
  } else {
    let $1 = max === g;
    if ($1) {
      _block = (divideFloat((b - r), delta)) + 2.0;
    } else {
      _block = (divideFloat((r - g), delta)) + 4.0;
    }
  }
  let sector = _block;
  return sector * 60.0;
}

function channel_unit(c) {
  return $int.to_float(clamp_int(c, 0, 255)) / 255.0;
}

/**
 * Rotate the hue by degrees. Saturation and lightness stay put.
 */
export function spin(r, g, b, degrees) {
  let r$1 = channel_unit(r);
  let g$1 = channel_unit(g);
  let b$1 = channel_unit(b);
  let max = $float.max($float.max(r$1, g$1), b$1);
  let min = $float.min($float.min(r$1, g$1), b$1);
  let lightness = (max + min) / 2.0;
  let delta = max - min;
  let _block;
  let $ = delta < 1e-5;
  if ($) {
    _block = 0.0;
  } else {
    let $1 = lightness > 0.5;
    if ($1) {
      _block = divideFloat(delta, ((2.0 - max) - min));
    } else {
      _block = divideFloat(delta, (max + min));
    }
  }
  let saturation = _block;
  let _block$1;
  let $1 = delta < 1e-5;
  if ($1) {
    _block$1 = 0.0;
  } else {
    _block$1 = hue_degrees(r$1, g$1, b$1, max, delta);
  }
  let hue = _block$1;
  return hsl_to_rgb(
    wrap_degrees(hue + $int.to_float(degrees)),
    saturation,
    lightness,
  );
}
