//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, error, shape_slider, speed, paused, drawings, selected, epoch, naming, draft_name) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
    this.drawings = drawings;
    this.selected = selected;
    this.epoch = epoch;
    this.naming = naming;
    this.draft_name = draft_name;
  }
}
export const Model$Model = (source, code_open, error, shape_slider, speed, paused, drawings, selected, epoch, naming, draft_name) =>
  new Model(source,
  code_open,
  error,
  shape_slider,
  speed,
  paused,
  drawings,
  selected,
  epoch,
  naming,
  draft_name);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$5 = (value) => value.paused;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$6 = (value) => value.drawings;
export const Model$Model$selected = (value) => value.selected;
export const Model$Model$7 = (value) => value.selected;
export const Model$Model$epoch = (value) => value.epoch;
export const Model$Model$8 = (value) => value.epoch;
export const Model$Model$naming = (value) => value.naming;
export const Model$Model$9 = (value) => value.naming;
export const Model$Model$draft_name = (value) => value.draft_name;
export const Model$Model$10 = (value) => value.draft_name;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class TogglePlay extends $CustomType {}
export const Msg$TogglePlay$const = new TogglePlay();
export const Msg$TogglePlay = () => Msg$TogglePlay$const;
export const Msg$isTogglePlay = (value) => value instanceof TogglePlay;

export class Restart extends $CustomType {}
export const Msg$Restart$const = new Restart();
export const Msg$Restart = () => Msg$Restart$const;
export const Msg$isRestart = (value) => value instanceof Restart;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {}
export const Msg$NewDrawing$const = new NewDrawing();
export const Msg$NewDrawing = () => Msg$NewDrawing$const;
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class DeleteDrawing extends $CustomType {}
export const Msg$DeleteDrawing$const = new DeleteDrawing();
export const Msg$DeleteDrawing = () => Msg$DeleteDrawing$const;
export const Msg$isDeleteDrawing = (value) => value instanceof DeleteDrawing;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetDraft extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetDraft = ($0) => new SetDraft($0);
export const Msg$isSetDraft = (value) => value instanceof SetDraft;
export const Msg$SetDraft$0 = (value) => value[0];

export class ConfirmDrawing extends $CustomType {}
export const Msg$ConfirmDrawing$const = new ConfirmDrawing();
export const Msg$ConfirmDrawing = () => Msg$ConfirmDrawing$const;
export const Msg$isConfirmDrawing = (value) => value instanceof ConfirmDrawing;

export class CancelDrawing extends $CustomType {}
export const Msg$CancelDrawing$const = new CancelDrawing();
export const Msg$CancelDrawing = () => Msg$CancelDrawing$const;
export const Msg$isCancelDrawing = (value) => value instanceof CancelDrawing;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const new_drawing = "new-drawing";

const stroke = "#e8d8b0";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://asher-berk.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "https://drive.google.com/file/d/1f0njHx3Oh-TYROXibHKflijfLSy3pNHp/view?usp=sharing";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  $data.consume_reset();
  let $ = $data.load();
  let selected = $[0];
  let drawings = $[1];
  let _block;
  let $1 = $list.key_find(drawings, selected);
  if ($1 instanceof Ok) {
    let source = $1[0];
    _block = source;
  } else {
    _block = default_code;
  }
  let source = _block;
  return [
    new Model(
      source,
      true,
      "",
      50,
      1.0,
      false,
      drawings,
      selected,
      0,
      false,
      "",
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from(
            (dispatch) => {
              $render.set_speed(1.0);
              $render.reset_clock();
              return dispatch(new SetCode(source));
            },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function open_drawing(model, name, source, drawings) {
  return [
    new Model(
      source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.paused,
      drawings,
      name,
      model.epoch,
      false,
      "",
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from(
            (dispatch) => {
              $render.reset_clock();
              return dispatch(new SetCode(source));
            },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function ask_name(model) {
  return [
    model,
    $effect.from(
      (dispatch) => {
        return dispatch(
          new CreateDrawing($string.trim($data.prompt_drawing_name())),
        );
      },
    ),
  ];
}

function nearly_zero(x) {
  return (x < 0.001) && (x > -0.001);
}

function clamp_float(x, lo, hi) {
  let $ = x < lo;
  if ($) {
    return lo;
  } else {
    let $1 = x > hi;
    if ($1) {
      return hi;
    } else {
      return x;
    }
  }
}

function parse_rate(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    return $result.map($int.parse(text), $int.to_float);
  }
}

function clamp_int(n, lo, hi) {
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

function show_drawing(model) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        "",
        model.shape_slider,
        model.speed,
        model.paused,
        model.drawings,
        model.selected,
        model.epoch,
        model.naming,
        model.draft_name,
      ),
      $effect.from(
        (_) => {
          return $render.set_drawing(
            $list.map(
              paths,
              (_capture) => { return $render.render_path(_capture, stroke); },
            ),
          );
        },
      ),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed,
        model.paused,
        model.drawings,
        model.selected,
        model.epoch,
        model.naming,
        model.draft_name,
      ),
      $effect.from((_) => { return $render.set_drawing($List$Empty$const); }),
    ];
  }
}

function write_source(drawings, name, source) {
  let $ = $list.key_find(drawings, name);
  if ($ instanceof Ok) {
    return $list.map(
      drawings,
      (drawing) => {
        let n = drawing[0];
        let $1 = n === name;
        if ($1) {
          return [n, source];
        } else {
          return drawing;
        }
      },
    );
  } else {
    return $list.append(
      drawings,
      listPrepend([name, source], $List$Empty$const),
    );
  }
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let drawings = write_source(model.drawings, model.selected, text);
      let model$1 = new Model(
        text,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        drawings,
        model.selected,
        model.epoch,
        model.naming,
        model.draft_name,
      );
      let $ = show_drawing(model$1);
      let model$2 = $[0];
      let draw = $[1];
      return [
        model$2,
        $effect.batch(
          listPrepend(
            draw,
            listPrepend(
              $effect.from(
                (_) => { return $data.save(model$2.selected, model$2.drawings); },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else if (msg instanceof SetShape) {
      let text = msg[0];
      let $ = $int.parse(text);
      if ($ instanceof Ok) {
        let n = $[0];
        return show_drawing(
          new Model(
            model.source,
            model.code_open,
            model.error,
            clamp_int(n, 0, 100),
            model.speed,
            model.paused,
            model.drawings,
            model.selected,
            model.epoch,
            model.naming,
            model.draft_name,
          ),
        );
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetSpeed) {
      let text = msg[0];
      let $ = parse_rate(text);
      if ($ instanceof Ok) {
        let speed = $[0];
        let speed$1 = clamp_float(speed, -2.0, 3.0);
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            speed$1,
            false,
            model.drawings,
            model.selected,
            model.epoch,
            model.naming,
            model.draft_name,
          ),
          $effect.from((_) => { return $render.set_speed(speed$1); }),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof TogglePlay) {
      let $ = model.paused;
      if ($) {
        let _block;
        let $1 = nearly_zero(model.speed);
        if ($1) {
          _block = 1.0;
        } else {
          _block = model.speed;
        }
        let speed = _block;
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            speed,
            false,
            model.drawings,
            model.selected,
            model.epoch,
            model.naming,
            model.draft_name,
          ),
          $effect.from((_) => { return $render.set_speed(speed); }),
        ];
      } else {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            true,
            model.drawings,
            model.selected,
            model.epoch,
            model.naming,
            model.draft_name,
          ),
          $effect.from((_) => { return $render.set_speed(0.0); }),
        ];
      }
    } else if (msg instanceof Restart) {
      return [model, $effect.from((_) => { return $render.reset_clock(); })];
    } else if (msg instanceof SelectDrawing) {
      let name = msg[0];
      let $ = name === model.selected;
      if ($) {
        return [model, $effect.none()];
      } else {
        let $1 = (name === new_drawing) || (name === "New drawing");
        if ($1) {
          return ask_name(model);
        } else {
          let $2 = $list.key_find(model.drawings, name);
          if ($2 instanceof Ok) {
            let source = $2[0];
            return open_drawing(model, name, source, model.drawings);
          } else {
            return [model, $effect.none()];
          }
        }
      }
    } else if (msg instanceof NewDrawing) {
      return ask_name(model);
    } else if (msg instanceof CreateDrawing) {
      let $ = msg[0];
      if ($ === "") {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.paused,
            model.drawings,
            model.selected,
            model.epoch + 1,
            model.naming,
            model.draft_name,
          ),
          $effect.none(),
        ];
      } else {
        let name = $;
        let $1 = $list.key_find(model.drawings, name);
        if ($1 instanceof Ok) {
          let source = $1[0];
          return open_drawing(model, name, source, model.drawings);
        } else {
          let drawings = $list.append(
            model.drawings,
            listPrepend([name, default_code], $List$Empty$const),
          );
          return open_drawing(model, name, default_code, drawings);
        }
      }
    } else if (msg instanceof DeleteDrawing) {
      let $ = model.drawings;
      if ($ instanceof $Empty) {
        let drawings = $list.filter(
          model.drawings,
          (drawing) => { return drawing[0] !== model.selected; },
        );
        let _block;
        if (drawings instanceof $Empty) {
          _block = ["untitled", default_code];
        } else {
          let first = drawings.head;
          _block = first;
        }
        let $1 = _block;
        let name = $1[0];
        let source = $1[1];
        return open_drawing(model, name, source, drawings);
      } else if ($.tail instanceof $Empty) {
        return [model, $effect.none()];
      } else {
        let drawings = $list.filter(
          model.drawings,
          (drawing) => { return drawing[0] !== model.selected; },
        );
        let _block;
        if (drawings instanceof $Empty) {
          _block = ["untitled", default_code];
        } else {
          let first = drawings.head;
          _block = first;
        }
        let $1 = _block;
        let name = $1[0];
        let source = $1[1];
        return open_drawing(model, name, source, drawings);
      }
    } else if (msg instanceof ToggleCode) {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.paused,
          model.drawings,
          model.selected,
          model.epoch,
          model.naming,
          model.draft_name,
        ),
        $effect.none(),
      ];
    } else if (msg instanceof SetDraft) {
      let text = msg[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.paused,
          model.drawings,
          model.selected,
          model.epoch,
          model.naming,
          text,
        ),
        $effect.none(),
      ];
    } else if (msg instanceof ConfirmDrawing) {
      loop$model = new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        model.drawings,
        model.selected,
        model.epoch,
        false,
        "",
      );
      loop$msg = new CreateDrawing($string.trim(model.draft_name));
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.paused,
          model.drawings,
          model.selected,
          model.epoch + 1,
          false,
          "",
        ),
        $effect.none(),
      ];
    }
  }
}

function play_label(paused) {
  if (paused) {
    return "▶";
  } else {
    return "⏸";
  }
}

function play_title(paused) {
  if (paused) {
    return "Play";
  } else {
    return "Pause";
  }
}

function view_name(model) {
  let $ = model.naming;
  if ($) {
    return $html.span(
      listPrepend($attr.class$("name-row"), $List$Empty$const),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("text"),
            listPrepend(
              $attr.class$("drawing-name"),
              listPrepend(
                $attr.placeholder("Name for the new drawing"),
                listPrepend(
                  $attr.value(model.draft_name),
                  listPrepend(
                    $attr.attribute("aria-label", "Name for the new drawing"),
                    listPrepend(
                      $event.on_input((var0) => { return new SetDraft(var0); }),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.type_("button"),
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.attribute("title", "Create drawing"),
                  listPrepend(
                    $event.on_click(Msg$ConfirmDrawing$const),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend($html.text("Add"), $List$Empty$const),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.type_("button"),
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("title", "Cancel"),
                    listPrepend(
                      $event.on_click(Msg$CancelDrawing$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
              listPrepend($html.text("Cancel"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    );
  } else {
    return $element.none();
  }
}

function view_drawing_menu(drawings, selected) {
  return $html.select(
    listPrepend(
      $attr.class$("drawing-select"),
      listPrepend(
        $attr.attribute("data-test-id", "drawing-select"),
        listPrepend(
          $attr.attribute("title", "Saved drawings"),
          listPrepend(
            $attr.value(selected),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
    $list.append(
      $list.map(
        drawings,
        (drawing) => {
          let name = drawing[0];
          return $html.option(
            listPrepend(
              $attr.value(name),
              listPrepend($attr.selected(name === selected), $List$Empty$const),
            ),
            name,
          );
        },
      ),
      listPrepend(
        $html.option(
          listPrepend($attr.value(new_drawing), $List$Empty$const),
          "New drawing",
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $element.memo(
        listPrepend($element.ref(model.selected), $List$Empty$const),
        () => { return view_drawing_menu(model.drawings, model.selected); },
      ),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.type_("button"),
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", "New drawing"),
                listPrepend(
                  $event.on_click(Msg$NewDrawing$const),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend($html.text("+"), $List$Empty$const),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.type_("button"),
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.attribute("title", "Delete drawing"),
                  listPrepend(
                    $event.on_click(Msg$DeleteDrawing$const),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend($html.text("✕"), $List$Empty$const),
          ),
          listPrepend(
            view_name(model),
            listPrepend(
              $html.label(
                listPrepend($attr.class$("control"), $List$Empty$const),
                listPrepend(
                  $html.span(
                    $List$Empty$const,
                    listPrepend(
                      $html.text("shape " + $int.to_string(model.shape_slider)),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend(
                    $html.input(
                      listPrepend(
                        $attr.type_("range"),
                        listPrepend(
                          $attr.min("0"),
                          listPrepend(
                            $attr.max("100"),
                            listPrepend(
                              $attr.step("1"),
                              listPrepend(
                                $attr.value($int.to_string(model.shape_slider)),
                                listPrepend(
                                  $attr.attribute(
                                    "data-test-id",
                                    "shape-slider",
                                  ),
                                  listPrepend(
                                    $event.on_input(
                                      (var0) => { return new SetShape(var0); },
                                    ),
                                    $List$Empty$const,
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.label(
                  listPrepend($attr.class$("control"), $List$Empty$const),
                  listPrepend(
                    $html.span(
                      $List$Empty$const,
                      listPrepend(
                        $html.text("speed " + $float.to_string(model.speed)),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend(
                      $html.input(
                        listPrepend(
                          $attr.type_("range"),
                          listPrepend(
                            $attr.min("-2"),
                            listPrepend(
                              $attr.max("3"),
                              listPrepend(
                                $attr.step("0.1"),
                                listPrepend(
                                  $attr.value($float.to_string(model.speed)),
                                  listPrepend(
                                    $attr.attribute(
                                      "data-test-id",
                                      "speed-slider",
                                    ),
                                    listPrepend(
                                      $event.on_input(
                                        (var0) => { return new SetSpeed(var0); },
                                      ),
                                      $List$Empty$const,
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.type_("button"),
                      listPrepend(
                        $attr.class$("icon-btn"),
                        listPrepend(
                          $attr.attribute("title", play_title(model.paused)),
                          listPrepend(
                            $event.on_click(Msg$TogglePlay$const),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                    listPrepend(
                      $html.text(play_label(model.paused)),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.type_("button"),
                        listPrepend(
                          $attr.class$("icon-btn"),
                          listPrepend(
                            $attr.attribute("title", "Restart"),
                            listPrepend(
                              $event.on_click(Msg$Restart$const),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                      listPrepend($html.text("↺"), $List$Empty$const),
                    ),
                    $List$Empty$const,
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

function view_error(model) {
  let _block;
  let $ = model.error;
  if ($ === "") {
    _block = "output error-banner is-hidden";
  } else {
    _block = "output error-banner";
  }
  let class$ = _block;
  return $html.pre(
    listPrepend($attr.class$(class$), $List$Empty$const),
    listPrepend($html.text(model.error), $List$Empty$const),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.type_("button"),
        listPrepend(
          $attr.class$("icon-btn reveal-code"),
          listPrepend(
            $attr.attribute("title", "Show code"),
            listPrepend(
              $event.on_click(Msg$ToggleCode$const),
              $List$Empty$const,
            ),
          ),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("canvas-stage"), $List$Empty$const),
        listPrepend(
          view_reveal_code(model),
          listPrepend(
            $html.canvas(
              listPrepend(
                $attr.id("animation-canvas"),
                listPrepend($attr.class$("canvas"), $List$Empty$const),
              ),
            ),
            listPrepend(view_error(model), $List$Empty$const),
          ),
        ),
      ),
      listPrepend(view_controls(model), $List$Empty$const),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $element.memo(
            listPrepend($element.ref(model.code_open), $List$Empty$const),
            () => { return $editor.view_panel(Msg$ToggleCode$const); },
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      560,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 16198,
        end: 16247,
        pattern_start: 16209,
        pattern_end: 16214
      }
    )
  }
  return undefined;
}
