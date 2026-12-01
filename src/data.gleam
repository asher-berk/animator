//// The library of saved drawings. A drawing is a name and the source of its draw
//// function. A browser with nothing saved yet starts from the built-in examples.

import examples
import gleam/dynamic/decode
import gleam/int
import gleam/json
import gleam/list
import gleam/result
import gleam/string

const library_key = "animator.library"

// A saved library starts with this line. Each drawing's source follows its
// length with no escaping, so the stored string contains the code as typed.
const header = "ANIM1\n"

/// The drawing to open, and every saved drawing. Falls back to the built-in
/// examples when nothing is stored or the stored value can't be read.
pub fn load() -> #(String, List(#(String, String))) {
  case storage_get(library_key) {
    Ok(raw) ->
      case read_library(raw) {
        Ok(#(selected, drawings)) -> normalize(selected, drawings)
        Error(_) -> defaults()
      }
    Error(_) -> defaults()
  }
}

/// Remember which drawing is open and the full library, replacing anything
/// previously stored. Each drawing's source is stored unchanged.
pub fn save(selected: String, drawings: List(#(String, String))) -> Nil {
  let body =
    string.concat(list.map(drawings, fn(drawing) {
      let #(name, source) = drawing
      name <> "\n" <> int.to_string(unit_length(source)) <> "\n" <> source
    }))
  storage_set(
    library_key,
    header
      <> selected
      <> "\n"
      <> int.to_string(list.length(drawings))
      <> "\n"
      <> body,
  )
}

fn read_library(
  raw: String,
) -> Result(#(String, List(#(String, String))), Nil) {
  case string.starts_with(raw, header) {
    True -> parse_library(string.drop_start(raw, string.length(header)))
    False ->
      case json.parse(raw, library_decoder()) {
        Ok(library) -> Ok(library)
        Error(_) -> Error(Nil)
      }
  }
}

fn parse_library(
  raw: String,
) -> Result(#(String, List(#(String, String))), Nil) {
  use #(selected, raw) <- result.try(string.split_once(raw, "\n"))
  use #(count_text, raw) <- result.try(string.split_once(raw, "\n"))
  use count <- result.try(int.parse(count_text))
  use drawings <- result.try(take_drawings(raw, count, []))
  Ok(#(selected, list.reverse(drawings)))
}

fn take_drawings(
  raw: String,
  count: Int,
  acc: List(#(String, String)),
) -> Result(List(#(String, String)), Nil) {
  case count > 0 {
    False -> Ok(acc)
    True -> {
      use #(name, raw) <- result.try(string.split_once(raw, "\n"))
      use #(len_text, raw) <- result.try(string.split_once(raw, "\n"))
      use len <- result.try(int.parse(len_text))
      let source = unit_slice(raw, 0, len)
      take_drawings(
        unit_drop(raw, len),
        count - 1,
        [#(name, source), ..acc],
      )
    }
  }
}

fn defaults() -> #(String, List(#(String, String))) {
  #(first_name(examples.all), examples.all)
}

fn normalize(
  selected: String,
  drawings: List(#(String, String)),
) -> #(String, List(#(String, String))) {
  case drawings {
    [] -> defaults()
    _ ->
      case list.key_find(drawings, selected) {
        Ok(_) -> #(selected, drawings)
        Error(_) -> #(first_name(drawings), drawings)
      }
  }
}

fn first_name(drawings: List(#(String, String))) -> String {
  case drawings {
    [#(name, _), ..] -> name
    [] -> "untitled"
  }
}

fn library_decoder() -> decode.Decoder(#(String, List(#(String, String)))) {
  use selected <- decode.field("selected", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing_decoder()))
  decode.success(#(selected, drawings))
}

fn drawing_decoder() -> decode.Decoder(#(String, String)) {
  use name <- decode.field("name", decode.string)
  use source <- decode.field("source", decode.string)
  decode.success(#(name, source))
}

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// JavaScript string indexes for the saved library. See data_ffi.mjs.
@external(javascript, "./data_ffi.mjs", "unitLength")
fn unit_length(text: String) -> Int

@external(javascript, "./data_ffi.mjs", "unitSlice")
fn unit_slice(text: String, start: Int, length: Int) -> String

@external(javascript, "./data_ffi.mjs", "unitDrop")
fn unit_drop(text: String, count: Int) -> String

/// If the page was opened with ?reset=1, drop the saved library. The query
/// stays in the address, so a refresh with it still there clears the library
/// again. Otherwise this does nothing.
@external(javascript, "./data_ffi.mjs", "consumeReset")
pub fn consume_reset() -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String
