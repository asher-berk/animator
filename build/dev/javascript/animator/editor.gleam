//// The draw-function code pane: the CodeMirror FFI glue and the side-by-side
//// panel view. app wires the editor's messages through the generic msg-typed
//// helpers here, so this module never depends back on app.

import gleam/list
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event

// ── CodeMirror FFI ──────────────────────────────────────────────────────────

@external(javascript, "./editor_ffi.mjs", "mountEditor")
fn do_mount(text: String, on_change: fn(String) -> Nil) -> Nil

/// Mount a CodeMirror editor showing text, routing every edit through on_change.
/// Mounting tears down any previous editor itself, so re-mounting just calls this
/// again — there is no separate unmount.
/// Mounting an editor doesn't change the animation. To animate the text in a
/// new editor, the caller has to update the animation too.
pub fn mount(text: String, on_change: fn(String) -> msg) -> Effect(msg) {
  effect.from(fn(dispatch) { do_mount(text, fn(t) { dispatch(on_change(t)) }) })
}

// ── View ──────────────────────────────────────────────────────────────────────

/// The code panel that sits beside the drawing: the live editor and a reference
/// of the built-in inputs and functions. The latest code that runs is rendered
/// continuously, so there is no explicit apply step.
pub fn view_panel(on_collapse: msg) -> Element(msg) {
  html.div([attr.class("code-panel")], [
    html.div([attr.class("code-header")], [
      html.span([attr.class("code-title")], [html.text("draw code")]),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Hide code"),
          event.on_click(on_collapse),
        ],
        [html.text("⟨")],
      ),
    ]),
    // The editor fills this wrapper.
    html.div([attr.class("code-editor-wrap")], [
      // CodeMirror mounts into this node (see mount). It is rendered as
      // unsafe_raw_html with constant empty content so Lustre never
      // re-patches it and the editor DOM survives re-renders.
      element.unsafe_raw_html(
        "",
        "div",
        [attr.id("code-editor"), attr.class("code-editor")],
        "",
      ),
    ]),
    view_reference_panel(),
  ])
}

// ── Built-in reference ──────────────────────────────────────────────────────

// One entry in the reference panel: a signature (monospace) and a plain-English
// description.
type RefEntry {
  RefEntry(signature: String, description: String)
}

fn inputs() -> List(RefEntry) {
  [
    RefEntry("shape_slider: Int", "the shape slider value, in [0, 100]"),
  ]
}

fn functions() -> List(RefEntry) {
  [
    RefEntry("random(min: Int, max: Int) -> Int", "a random int in [min, max)"),
    RefEntry("abs(n: Int) -> Int", "the absolute value of `n`"),
    RefEntry(
      "Point(x: Int, y: Int)",
      "a point on the canvas: (0, 0) is the center, x and y run from -500 to 500, and y grows downward",
    ),
    RefEntry("Line(start: Point, end: Point)", "a straight-line shape"),
    RefEntry(
      "Path(shape, start: Int, end: Int, thickness: Int)",
      "draws a shape between times `start` and `end`, in 1/10 s (end <= start draws it instantly)",
    ),
  ]
}

// The gleam/list functions the language supports, under their real names. A
// fn(...) below is any function: a fn(x) { ... } written on the spot, a
// helper's name, or a capture like add(1, _).
fn prism_shapes() -> List(RefEntry) {
  [
    RefEntry(
      "Color(r: Int, g: Int, b: Int)",
      "an ink color; each channel is an int from 0 to 255",
    ),
    RefEntry(
      "red, orange, gold, green, teal, blue",
      "also indigo, violet, pink, cream, ink, white, and black",
    ),
    RefEntry(
      "mix(a: Color, b: Color, t: Int) -> Color",
      "blend a toward b; t is a percent from 0 to 100",
    ),
    RefEntry(
      "shift(color: Color, amount: Int) -> Color",
      "lighten (positive) or darken (negative), from -100 to 100",
    ),
    RefEntry(
      "spin(color: Color, degrees: Int) -> Color",
      "rotate the hue, keeping saturation and lightness",
    ),
    RefEntry(
      "ColorLine(start: Point, end: Point, color: Color)",
      "a straight line in a chosen color",
    ),
    RefEntry(
      "Circle(center: Point, radius: Int, color: Color)",
      "a circular outline",
    ),
    RefEntry(
      "Disk(center: Point, radius: Int, color: Color)",
      "a filled circle",
    ),
    RefEntry(
      "Arc(center, radius, from, sweep, color)",
      "an arc; from and sweep are clockwise degrees, and 0 points right",
    ),
    RefEntry(
      "Curve(start: Point, control: Point, end: Point, color: Color)",
      "a quadratic curve",
    ),
    RefEntry(
      "Cubic(start, c1, c2, end, color)",
      "a cubic curve through two control points",
    ),
    RefEntry(
      "Polygon(points: List(Point), color: Color)",
      "a closed outline; lists longer than 2000 points are cut off",
    ),
    RefEntry(
      "Fill(points: List(Point), color: Color)",
      "a filled polygon",
    ),
    RefEntry(
      "Box(corner: Point, width: Int, height: Int, color: Color)",
      "a rectangle outline; y grows downward",
    ),
    RefEntry(
      "Block(corner: Point, width: Int, height: Int, color: Color)",
      "a filled rectangle",
    ),
  ]
}

fn prism_points() -> List(RefEntry) {
  [
    RefEntry(
      "polar(x: Int, y: Int, radius: Int, degrees: Int) -> Point",
      "a point at radius from (x, y); 0 degrees points right, clockwise",
    ),
    RefEntry(
      "offset(point: Point, dx: Int, dy: Int) -> Point",
      "point moved by dx and dy",
    ),
    RefEntry("mid(a: Point, b: Point) -> Point", "the midpoint of a and b"),
    RefEntry(
      "lerp(a: Point, b: Point, t: Int) -> Point",
      "a point t percent of the way from a to b",
    ),
    RefEntry(
      "turn(point: Point, degrees: Int) -> Point",
      "point rotated clockwise around the origin",
    ),
    RefEntry(
      "regular(sides: Int, radius: Int, degrees: Int) -> List(Point)",
      "corners of a regular polygon at the origin; 3 to 360 sides",
    ),
  ]
}

fn list_functions() -> List(RefEntry) {
  [
    RefEntry(
      "list.map(list, fn(a) -> b) -> List(b)",
      "each element through `fn`",
    ),
    RefEntry(
      "list.filter(list, fn(a) -> Bool) -> List(a)",
      "only the elements `fn` says True to",
    ),
    RefEntry("list.append(list, list) -> List(a)", "one list after the other"),
    RefEntry("list.length(list) -> Int", "the number of elements"),
    RefEntry(
      "list.flatten(List(List(a))) -> List(a)",
      "the inner lists, end to end",
    ),
  ]
}

// A collapsible panel of the inputs and built-ins available to draw, with
// their types/signatures. Uses native <details>/<summary> so it needs no model
// state, and starts collapsed to leave more room for the editor.
fn view_reference_panel() -> Element(msg) {
  html.details([attr.class("reference")], [
    html.summary([attr.class("reference-summary")], [
      html.text("Built-ins"),
    ]),
    html.div([attr.class("reference-body")], [
      ref_group("Inputs", inputs()),
      ref_group("Functions", functions()),
      ref_group("Color and shapes", prism_shapes()),
      ref_group("Points", prism_points()),
      ref_group("Lists", list_functions()),
    ]),
  ])
}

fn ref_group(title: String, entries: List(RefEntry)) -> Element(msg) {
  html.div([attr.class("reference-group")], [
    html.div([attr.class("reference-group-title")], [html.text(title)]),
    html.div(
      [attr.class("reference-rows")],
      list.map(entries, fn(e) {
        html.div([attr.class("reference-row")], [
          html.code([attr.class("reference-sig")], [
            html.text(e.signature),
          ]),
          html.span([attr.class("reference-desc")], [
            html.text(e.description),
          ]),
        ])
      }),
    ),
  ])
}
