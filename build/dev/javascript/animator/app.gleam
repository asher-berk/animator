//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://asher-berk.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = "https://drive.google.com/file/d/1f0njHx3Oh-TYROXibHKflijfLSy3pNHp/view?usp=sharing"

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

const stroke = "#e8d8b0"

// The menu value that asks for a new drawing instead of opening one.
const new_drawing = "new-drawing"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // Empty when the current source draws; otherwise the message to show.
    error: String,
    // The value passed to draw, in [0, 100].
    shape_slider: Int,
    // Playback rate while running. 1.0 is normal, 0 pauses, negative rewinds.
    speed: Float,
    paused: Bool,
    drawings: List(#(String, String)),
    selected: String,
    // Bumped so the drawing menu redraws after a cancelled "New drawing".
    epoch: Int,
    // Unused: new drawings are named with data.prompt_drawing_name.
    naming: Bool,
    draft_name: String,
  )
}

pub type Msg {
  SetCode(String)
  SetShape(String)
  SetSpeed(String)
  TogglePlay
  Restart
  SelectDrawing(String)
  NewDrawing
  CreateDrawing(String)
  DeleteDrawing
  ToggleCode
  SetDraft(String)
  ConfirmDrawing
  CancelDrawing
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  data.consume_reset()
  let #(selected, drawings) = data.load()
  let source = case list.key_find(drawings, selected) {
    Ok(source) -> source
    Error(_) -> default_code
  }
  #(
    Model(
      source: source,
      code_open: True,
      error: "",
      shape_slider: 50,
      speed: 1.0,
      paused: False,
      drawings: drawings,
      selected: selected,
      epoch: 0,
      naming: False,
      draft_name: "",
    ),
    // Mounting the editor does not run the drawing; SetCode does.
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) {
        render.set_speed(1.0)
        render.reset_clock()
        dispatch(SetCode(source))
      }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke, evaluate the open drawing and remember its source.
    // The clock stays where it is, so a finished drawing updates in place.
    SetCode(text) -> {
      let drawings = write_source(model.drawings, model.selected, text)
      let model = Model(..model, source: text, drawings: drawings)
      let #(model, draw) = show_drawing(model)
      #(
        model,
        effect.batch([
          draw,
          effect.from(fn(_) { data.save(model.selected, model.drawings) }),
        ]),
      )
    }

    SetShape(text) ->
      case int.parse(text) {
        Error(_) -> #(model, effect.none())
        Ok(n) -> show_drawing(Model(..model, shape_slider: clamp_int(n, 0, 100)))
      }

    SetSpeed(text) ->
      case parse_rate(text) {
        Error(_) -> #(model, effect.none())
        Ok(speed) -> {
          let speed = clamp_float(speed, -2.0, 3.0)
          #(
            Model(..model, speed: speed, paused: False),
            effect.from(fn(_) { render.set_speed(speed) }),
          )
        }
      }

    TogglePlay ->
      case model.paused {
        True -> {
          let speed = case nearly_zero(model.speed) {
            True -> 1.0
            False -> model.speed
          }
          #(
            Model(..model, paused: False, speed: speed),
            effect.from(fn(_) { render.set_speed(speed) }),
          )
        }
        False -> #(
          Model(..model, paused: True),
          effect.from(fn(_) { render.set_speed(0.0) }),
        )
      }

    Restart -> #(model, effect.from(fn(_) { render.reset_clock() }))

    SelectDrawing(name) ->
      case name == model.selected {
        True -> #(model, effect.none())
        False ->
          case name == new_drawing || name == "New drawing" {
            True -> ask_name(model)
            False ->
              case list.key_find(model.drawings, name) {
                Error(_) -> #(model, effect.none())
                Ok(source) -> open_drawing(model, name, source, model.drawings)
              }
          }
      }

    NewDrawing -> ask_name(model)

    SetDraft(text) -> #(Model(..model, draft_name: text), effect.none())

    ConfirmDrawing ->
      update(
        Model(..model, naming: False, draft_name: ""),
        CreateDrawing(string.trim(model.draft_name)),
      )

    CancelDrawing -> #(
      Model(..model, naming: False, draft_name: "", epoch: model.epoch + 1),
      effect.none(),
    )

    CreateDrawing("") -> #(
      Model(..model, epoch: model.epoch + 1),
      effect.none(),
    )
    CreateDrawing(name) ->
      case list.key_find(model.drawings, name) {
        Ok(source) -> open_drawing(model, name, source, model.drawings)
        Error(_) -> {
          let drawings = list.append(model.drawings, [#(name, default_code)])
          open_drawing(model, name, default_code, drawings)
        }
      }

    DeleteDrawing ->
      case model.drawings {
        [_] -> #(model, effect.none())
        _ -> {
          let drawings =
            list.filter(model.drawings, fn(drawing) { drawing.0 != model.selected })
          let #(name, source) = case drawings {
            [first, ..] -> first
            [] -> #("untitled", default_code)
          }
          open_drawing(model, name, source, drawings)
        }
      }
  }
}

// Evaluate the open source and push a successful drawing to the canvas.
// A failure shows the message and clears the canvas.
fn show_drawing(model: Model) -> #(Model, Effect(Msg)) {
  case run_source(model.shape_slider, model.source) {
    Ok(paths) -> #(
      Model(..model, error: ""),
      effect.from(fn(_) {
        render.set_drawing(list.map(paths, render.render_path(_, stroke)))
      }),
    )
    Error(msg) -> #(
      Model(..model, error: msg),
      effect.from(fn(_) { render.set_drawing([]) }),
    )
  }
}

// A range input reports whole numbers as "1" or "-1", which float.parse rejects.
fn parse_rate(text: String) -> Result(Float, Nil) {
  case float.parse(text) {
    Ok(speed) -> Ok(speed)
    Error(_) -> result.map(int.parse(text), int.to_float)
  }
}

// Ask for the new drawing's name with the browser's prompt. An empty answer
// (cancelled or blank) creates nothing.
fn ask_name(model: Model) -> #(Model, Effect(Msg)) {
  #(
    model,
    effect.from(fn(dispatch) {
      dispatch(CreateDrawing(string.trim(data.prompt_drawing_name())))
    }),
  )
}

// Switch the editor to source and play that drawing from the start.
// The editor mount alone does not change what is on the canvas.
fn open_drawing(
  model: Model,
  name: String,
  source: String,
  drawings: List(#(String, String)),
) -> #(Model, Effect(Msg)) {
  #(
    Model(
      ..model,
      source: source,
      selected: name,
      drawings: drawings,
      naming: False,
      draft_name: "",
    ),
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) {
        render.reset_clock()
        dispatch(SetCode(source))
      }),
    ]),
  )
}

fn write_source(
  drawings: List(#(String, String)),
  name: String,
  source: String,
) -> List(#(String, String)) {
  case list.key_find(drawings, name) {
    Error(_) -> list.append(drawings, [#(name, source)])
    Ok(_) ->
      list.map(drawings, fn(drawing) {
        let #(n, _) = drawing
        case n == name {
          True -> #(n, source)
          False -> drawing
        }
      })
  }
}

fn clamp_int(n: Int, lo: Int, hi: Int) -> Int {
  case n < lo {
    True -> lo
    False ->
      case n > hi {
        True -> hi
        False -> n
      }
  }
}

fn clamp_float(x: Float, lo: Float, hi: Float) -> Float {
  case x <. lo {
    True -> lo
    False ->
      case x >. hi {
        True -> hi
        False -> x
      }
  }
}

fn nearly_zero(x: Float) -> Bool {
  x <. 0.001 && x >. -0.001
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and the animation on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it). The
  // editor node is built once: a code edit must not replace it.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      element.memo([element.ref(model.code_open)], fn() {
        editor.view_panel(ToggleCode)
      }),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    html.div([attr.class("canvas-stage")], [
      view_reveal_code(model),
      html.canvas([attr.id("animation-canvas"), attr.class("canvas")],),
      view_error(model),
    ]),
    view_controls(model),
  ])
}

fn view_error(model: Model) -> Element(Msg) {
  let class = case model.error {
    "" -> "output error-banner is-hidden"
    _ -> "output error-banner"
  }
  html.pre([attr.class(class)], [html.text(model.error)])
}

fn view_drawing_menu(
  drawings: List(#(String, String)),
  selected: String,
) -> Element(Msg) {
  html.select(
    [
      attr.class("drawing-select"),
      attr.attribute("data-test-id", "drawing-select"),
      attr.attribute("title", "Saved drawings"),
      attr.value(selected),
      event.on_change(SelectDrawing),
    ],
    list.append(
      list.map(drawings, fn(drawing) {
        let #(name, _) = drawing
        html.option([attr.value(name), attr.selected(name == selected)], name)
      }),
      [html.option([attr.value(new_drawing)], "New drawing")],
    ),
  )
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    // Rebuilding this menu on every keystroke can emit a change event and
    // switch drawings while a code edit is still being applied.
    element.memo([element.ref(model.selected)], fn() {
      view_drawing_menu(model.drawings, model.selected)
    }),
    html.button(
      [
        attr.type_("button"),
        attr.class("icon-btn"),
        attr.attribute("title", "New drawing"),
        event.on_click(NewDrawing),
      ],
      [html.text("+")],
    ),
    html.button(
      [
        attr.type_("button"),
        attr.class("icon-btn"),
        attr.attribute("title", "Delete drawing"),
        event.on_click(DeleteDrawing),
      ],
      [html.text("✕")],
    ),
    view_name(model),
    html.label([attr.class("control")], [
      html.span([], [html.text("shape " <> int.to_string(model.shape_slider))]),
      html.input([
        attr.type_("range"),
        attr.min("0"),
        attr.max("100"),
        attr.step("1"),
        attr.value(int.to_string(model.shape_slider)),
        attr.attribute("data-test-id", "shape-slider"),
        event.on_input(SetShape),
      ]),
    ]),
    html.label([attr.class("control")], [
      html.span([], [html.text("speed " <> float.to_string(model.speed))]),
      html.input([
        attr.type_("range"),
        attr.min("-2"),
        attr.max("3"),
        attr.step("0.1"),
        attr.value(float.to_string(model.speed)),
        attr.attribute("data-test-id", "speed-slider"),
        event.on_input(SetSpeed),
      ]),
    ]),
    html.button(
      [
        attr.type_("button"),
        attr.class("icon-btn"),
        attr.attribute("title", play_title(model.paused)),
        event.on_click(TogglePlay),
      ],
      [html.text(play_label(model.paused))],
    ),
    html.button(
      [
        attr.type_("button"),
        attr.class("icon-btn"),
        attr.attribute("title", "Restart"),
        event.on_click(Restart),
      ],
      [html.text("↺")],
    ),
  ])
}

fn view_name(model: Model) -> Element(Msg) {
  case model.naming {
    False -> element.none()
    True ->
      html.span([attr.class("name-row")], [
        html.input([
          attr.type_("text"),
          attr.class("drawing-name"),
          attr.placeholder("Name for the new drawing"),
          attr.value(model.draft_name),
          attr.attribute("aria-label", "Name for the new drawing"),
          event.on_input(SetDraft),
        ]),
        html.button(
          [
            attr.type_("button"),
            attr.class("icon-btn"),
            attr.attribute("title", "Create drawing"),
            event.on_click(ConfirmDrawing),
          ],
          [html.text("Add")],
        ),
        html.button(
          [
            attr.type_("button"),
            attr.class("icon-btn"),
            attr.attribute("title", "Cancel"),
            event.on_click(CancelDrawing),
          ],
          [html.text("Cancel")],
        ),
      ])
  }
}

fn play_label(paused: Bool) -> String {
  case paused {
    True -> "▶"
    False -> "⏸"
  }
}

fn play_title(paused: Bool) -> String {
  case paused {
    True -> "Play"
    False -> "Pause"
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.type_("button"),
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
