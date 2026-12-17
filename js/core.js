/* Sprouts – shared helpers. Everything hangs off one global: NS. */
var NS = (typeof window !== 'undefined' ? window : this).NS = {};

NS.rand = Math.random;                                               // swapped for a seeded one when making worksheets
NS.R = (a, b) => a + Math.floor(NS.rand() * (b - a + 1));         // random whole number a..b
NS.pick = arr => arr[NS.R(0, arr.length - 1)];
NS.lv = (lo, hi, L) => Math.round(lo + (hi - lo) * (L - 1) / 4);     // level 1 -> lo, level 5 -> hi
NS.esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
NS.picHtml = s => (String(s).startsWith('<svg') ? s : NS.esc(s));          // a picture is an emoji (escaped) or one of our own SVG drawings
NS.fmt = x => typeof x === 'string' ? x : Number.isInteger(x) ? String(x) : String(+x.toFixed(2));
NS.DAY = 864e5;
