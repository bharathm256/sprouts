#!/bin/bash
# Runs the automated tests in the Terminal using the JavaScript engine built into macOS.
# Usage:  ./tests/run-tests.sh
set -e
cd "$(dirname "$0")/.."
TMP="$(mktemp -t sprouts-tests).js"
{
  echo 'var window = this; var out = [];'
  echo 'var localStorage = { _d: {}, getItem(k) { return this._d[k] ?? null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } };'
  echo 'try {'
  cat js/core.js data/curriculum.js data/word-problems.js data/spelling.js data/science.js js/generators.js js/spelling.js js/science.js js/subjects.js data/journey.js data/shop.js js/journey.js js/avatar.js js/detective.js js/visuals.js data/skins.js js/logic.js js/store.js js/worksheets.js js/drive.js tests/tests.js
  echo '} catch (e) { NS.testResults = (NS.testResults || []).concat([{ name: "loading the code", ok: false, err: String(e) + " line " + e.line }]); }'
  echo 'var r = NS.testResults, bad = r.filter(x => !x.ok);'
  echo 'r.forEach(x => out.push((x.ok ? "  PASS  " : "  FAIL  ") + x.name + (x.err ? "\n        -> " + x.err : "")));'
  echo 'out.push(""); out.push(bad.length ? bad.length + " of " + r.length + " tests FAILED" : "All " + r.length + " tests passed");'
  echo 'out.join("\n");'
} > "$TMP"
RESULT="$(osascript -l JavaScript "$TMP" 2>&1)"
rm -f "$TMP"
echo "$RESULT"
echo "$RESULT" | tail -1 | grep -q "All .* tests passed"
