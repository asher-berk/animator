//// Color math for the Prism extension. Channels are integers in 0..255.
//// Hue rotation uses HSL so spin can walk a palette without trigonometry.

import gleam/float
import gleam/int

/// Clamp n into lo..hi.
pub fn clamp_int(n: Int, lo: Int, hi: Int) -> Int {
  case n < lo {
    True -> lo
    False ->
      case n > hi {
        True -> hi
        False -> n
      }
  }
}

/// "#rrggbb", with each channel clamped into 0..255.
pub fn hex(r: Int, g: Int, b: Int) -> String {
  "#" <> byte(r) <> byte(g) <> byte(b)
}

/// Blend from the first color toward the second. t is a percent, clamped to 0..100.
pub fn mix(
  r1: Int,
  g1: Int,
  b1: Int,
  r2: Int,
  g2: Int,
  b2: Int,
  t: Int,
) -> #(Int, Int, Int) {
  let t = clamp_int(t, 0, 100)
  #(
    mix_channel(r1, r2, t),
    mix_channel(g1, g2, t),
    mix_channel(b1, b2, t),
  )
}

/// Lighten (positive amount) or darken (negative) by a percent, clamped to -100..100.
/// 100 is white and -100 is black.
pub fn shift(r: Int, g: Int, b: Int, amount: Int) -> #(Int, Int, Int) {
  let amount = clamp_int(amount, -100, 100)
  #(
    shift_channel(r, amount),
    shift_channel(g, amount),
    shift_channel(b, amount),
  )
}

/// Rotate the hue by degrees. Saturation and lightness stay put.
pub fn spin(r: Int, g: Int, b: Int, degrees: Int) -> #(Int, Int, Int) {
  let r = channel_unit(r)
  let g = channel_unit(g)
  let b = channel_unit(b)
  let max = float.max(float.max(r, g), b)
  let min = float.min(float.min(r, g), b)
  let lightness = { max +. min } /. 2.0
  let delta = max -. min
  let saturation = case delta <. 0.00001 {
    True -> 0.0
    False ->
      case lightness >. 0.5 {
        True -> delta /. { 2.0 -. max -. min }
        False -> delta /. { max +. min }
      }
  }
  let hue = case delta <. 0.00001 {
    True -> 0.0
    False -> hue_degrees(r, g, b, max, delta)
  }
  hsl_to_rgb(wrap_degrees(hue +. int.to_float(degrees)), saturation, lightness)
}

fn mix_channel(a: Int, b: Int, t: Int) -> Int {
  let a = clamp_int(a, 0, 255)
  let b = clamp_int(b, 0, 255)
  a + { b - a } * t / 100
}

fn shift_channel(c: Int, amount: Int) -> Int {
  let c = clamp_int(c, 0, 255)
  case amount >= 0 {
    True -> c + { 255 - c } * amount / 100
    False -> c * { 100 + amount } / 100
  }
}

fn channel_unit(c: Int) -> Float {
  int.to_float(clamp_int(c, 0, 255)) /. 255.0
}

fn hue_degrees(
  r: Float,
  g: Float,
  b: Float,
  max: Float,
  delta: Float,
) -> Float {
  let sector = case max == r {
    True -> {
      let base = { g -. b } /. delta
      case g <. b {
        True -> base +. 6.0
        False -> base
      }
    }
    False ->
      case max == g {
        True -> { b -. r } /. delta +. 2.0
        False -> { r -. g } /. delta +. 4.0
      }
  }
  sector *. 60.0
}

fn hsl_to_rgb(h: Float, s: Float, l: Float) -> #(Int, Int, Int) {
  case s <. 0.00001 {
    True -> {
      let v = unit_channel(l)
      #(v, v, v)
    }
    False -> {
      let q = case l <. 0.5 {
        True -> l *. { 1.0 +. s }
        False -> l +. s -. l *. s
      }
      let p = 2.0 *. l -. q
      let hk = h /. 360.0
      #(
        unit_channel(hue_to_rgb(p, q, hk +. 1.0 /. 3.0)),
        unit_channel(hue_to_rgb(p, q, hk)),
        unit_channel(hue_to_rgb(p, q, hk -. 1.0 /. 3.0)),
      )
    }
  }
}

fn hue_to_rgb(p: Float, q: Float, t: Float) -> Float {
  let t = wrap_unit(t)
  case t <. 1.0 /. 6.0 {
    True -> p +. { q -. p } *. 6.0 *. t
    False ->
      case t <. 0.5 {
        True -> q
        False ->
          case t <. 2.0 /. 3.0 {
            True -> p +. { q -. p } *. { 2.0 /. 3.0 -. t } *. 6.0
            False -> p
          }
      }
  }
}

fn wrap_degrees(degrees: Float) -> Float {
  let turns = degrees /. 360.0
  let frac = turns -. float.floor(turns)
  frac *. 360.0
}

fn wrap_unit(t: Float) -> Float {
  case t <. 0.0 {
    True -> wrap_unit(t +. 1.0)
    False ->
      case t >. 1.0 {
        True -> wrap_unit(t -. 1.0)
        False -> t
      }
  }
}

fn unit_channel(x: Float) -> Int {
  clamp_int(float.round(x *. 255.0), 0, 255)
}

fn byte(n: Int) -> String {
  let n = clamp_int(n, 0, 255)
  hex_digit(n / 16) <> hex_digit(n % 16)
}

fn hex_digit(n: Int) -> String {
  case n {
    0 -> "0"
    1 -> "1"
    2 -> "2"
    3 -> "3"
    4 -> "4"
    5 -> "5"
    6 -> "6"
    7 -> "7"
    8 -> "8"
    9 -> "9"
    10 -> "a"
    11 -> "b"
    12 -> "c"
    13 -> "d"
    14 -> "e"
    15 -> "f"
    _ -> "0"
  }
}
