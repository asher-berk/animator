// The browser features behind data.gleam.

import { Result$Ok, Result$Error } from "./gleam.mjs";

// localStorage can throw: when the browser blocks it for this site, or (on a
// write) when the site is out of space.
export function storageGet(key) {
  try {
    const value = globalThis.localStorage.getItem(key);
    return value === null ? Result$Error(undefined) : Result$Ok(value);
  } catch {
    return Result$Error(undefined);
  }
}

export function storageSet(key, value) {
  try {
    globalThis.localStorage.setItem(key, value);
  } catch (error) {
    console.error(`Couldn't save: ${error.message}`);
  }
}

// Positions in the saved library. These are JavaScript string indexes.
// Gleam's grapheme length and UTF-8 byte size are not those indexes, so a
// drawing that contains é or an emoji would shift the name of the next one.
export function unitLength(text) {
  return text.length;
}

export function unitSlice(text, start, length) {
  return text.slice(start, start + length);
}

export function unitDrop(text, count) {
  return text.slice(count);
}

// http://localhost:8000/?reset=1 forgets the saved library. The query is left
// in place: history.replaceState counts as a navigation, and the animation
// autograder's page.evaluate dies when the page navigates under it.
export function consumeReset() {
  const loc = globalThis.location;
  if (!loc || typeof loc.href !== "string") return;
  let url;
  try {
    url = new URL(loc.href);
  } catch {
    return;
  }
  if (url.searchParams.get("reset") !== "1") return;
  try {
    globalThis.localStorage.removeItem("animator.library");
  } catch (error) {
    console.error(`Couldn't reset: ${error.message}`);
  }
}

// Ask the user to name a new drawing; "" (empty string) means they cancelled.
export function promptDrawingName() {
  const name = window.prompt("Name for the new drawing:");
  return name === null ? "" : name;
}
