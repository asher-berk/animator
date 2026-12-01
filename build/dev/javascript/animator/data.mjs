//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  unitDrop as unit_drop,
  unitSlice as unit_slice,
  storageGet as storage_get,
  storageSet as storage_set,
  unitLength as unit_length,
  consumeReset as consume_reset,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
} from "./gleam.mjs";

export { consume_reset, prompt_drawing_name, storage_get, storage_set };

const header = "ANIM1\n";

const library_key = "animator.library";

function first_name(drawings) {
  if (drawings instanceof $Empty) {
    return "untitled";
  } else {
    let name = drawings.head[0];
    return name;
  }
}

function defaults() {
  return [first_name($examples.all), $examples.all];
}

function normalize(selected, drawings) {
  if (drawings instanceof $Empty) {
    return defaults();
  } else {
    let $ = $list.key_find(drawings, selected);
    if ($ instanceof Ok) {
      return [selected, drawings];
    } else {
      return [first_name(drawings), drawings];
    }
  }
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
}

function library_decoder() {
  return $decode.field(
    "selected",
    $decode.string,
    (selected) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder()),
        (drawings) => { return $decode.success([selected, drawings]); },
      );
    },
  );
}

function take_drawings(raw, count, acc) {
  let $ = count > 0;
  if ($) {
    return $result.try$(
      $string.split_once(raw, "\n"),
      (_use0) => {
        let name = _use0[0];
        let raw$1 = _use0[1];
        return $result.try$(
          $string.split_once(raw$1, "\n"),
          (_use0) => {
            let len_text = _use0[0];
            let raw$2 = _use0[1];
            return $result.try$(
              $int.parse(len_text),
              (len) => {
                let source = unit_slice(raw$2, 0, len);
                return take_drawings(
                  unit_drop(raw$2, len),
                  count - 1,
                  listPrepend([name, source], acc),
                );
              },
            );
          },
        );
      },
    );
  } else {
    return new Ok(acc);
  }
}

function parse_library(raw) {
  return $result.try$(
    $string.split_once(raw, "\n"),
    (_use0) => {
      let selected = _use0[0];
      let raw$1 = _use0[1];
      return $result.try$(
        $string.split_once(raw$1, "\n"),
        (_use0) => {
          let count_text = _use0[0];
          let raw$2 = _use0[1];
          return $result.try$(
            $int.parse(count_text),
            (count) => {
              return $result.try$(
                take_drawings(raw$2, count, $List$Empty$const),
                (drawings) => {
                  return new Ok([selected, $list.reverse(drawings)]);
                },
              );
            },
          );
        },
      );
    },
  );
}

function read_library(raw) {
  let $ = $string.starts_with(raw, header);
  if ($) {
    return parse_library($string.drop_start(raw, $string.length(header)));
  } else {
    let $1 = $json.parse(raw, library_decoder());
    if ($1 instanceof Ok) {
      return $1;
    } else {
      return new Error(undefined);
    }
  }
}

/**
 * The drawing to open, and every saved drawing. Falls back to the built-in
 * examples when nothing is stored or the stored value can't be read.
 */
export function load() {
  let $ = storage_get(library_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let $1 = read_library(raw);
    if ($1 instanceof Ok) {
      let selected = $1[0][0];
      let drawings = $1[0][1];
      return normalize(selected, drawings);
    } else {
      return defaults();
    }
  } else {
    return defaults();
  }
}

/**
 * Remember which drawing is open and the full library, replacing anything
 * previously stored. Each drawing's source is stored unchanged.
 */
export function save(selected, drawings) {
  let body = $string.concat(
    $list.map(
      drawings,
      (drawing) => {
        let name = drawing[0];
        let source = drawing[1];
        return (((name + "\n") + $int.to_string(unit_length(source))) + "\n") + source;
      },
    ),
  );
  return storage_set(
    library_key,
    ((((header + selected) + "\n") + $int.to_string($list.length(drawings))) + "\n") + body,
  );
}
