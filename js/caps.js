/* ============================================================
   Cap Market — caps.js
   Builds the illustrated SVG cap artwork for each product.
   Usage: capSVG(product, { className, label })
   ============================================================ */

(function () {
  "use strict";

  const CROWN = "M100 226 C86 162 112 96 186 72 C258 48 322 84 354 156 C366 182 374 204 378 226 Z";
  const FRONT_OVERLAY = "M222 70 C262 88 300 140 318 226 L440 226 L440 10 L222 10 Z";
  const BACK_REGION = "M0 0 H222 V70 C262 88 300 140 318 226 H0 Z";
  const FLAT_BRIM = "M322 218 C382 198 470 200 532 232 C546 240 544 256 524 260 C464 268 386 262 336 250 C316 244 306 228 322 218 Z";
  const CURVED_BRIM = "M322 218 C380 202 448 214 494 252 C516 272 512 304 486 308 C444 312 380 276 332 248 C314 238 308 224 322 218 Z";
  const ROPE_PATH = "M134 218 C196 229 300 229 378 213";
  const STRIP_PATH = "M98 154 C152 166 216 154 276 124";

  let counter = 0;

  function parseHex(hex) {
    let h = String(hex).replace("#", "").trim();
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function shade(hex, amt) {
    const rgb = parseHex(hex);
    function f(c) {
      return Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
    }
    return "rgb(" + f(rgb[0]) + ", " + f(rgb[1]) + ", " + f(rgb[2]) + ")";
  }

  function alpha(hex, a) {
    const rgb = parseHex(hex);
    return "rgba(" + rgb[0] + ", " + rgb[1] + ", " + rgb[2] + ", " + a + ")";
  }

  function grad(id, x1, y1, x2, y2, color, light, dark) {
    return (
      '<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' +
      '<stop offset="0" stop-color="' + shade(color, light) + '"/>' +
      '<stop offset=".52" stop-color="' + color + '"/>' +
      '<stop offset="1" stop-color="' + shade(color, dark) + '"/>' +
      "</linearGradient>"
    );
  }

  function escAttr(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function capSVG(product, opts) {
    opts = opts || {};
    const a = product.art;
    const uid = "cap" + (++counter);
    const curved = a.brimShape === "curved";
    const crown = a.crown;
    const brim = a.brim || a.front || crown;
    const defs = [];
    const out = [];

    /* ---------- Defs ---------- */
    defs.push(grad(uid + "-crown", "0.05", "0", "0.95", "1", crown, 0.16, -0.26));
    if (a.front) {
      defs.push(grad(uid + "-front", "0.05", "0", "0.95", "1", a.front, 0.16, -0.24));
    }
    defs.push(grad(uid + "-brim", "0", "0", "1", "0.8", brim, 0.14, -0.22));
    defs.push(
      '<radialGradient id="' + uid + '-glow" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".34"/>' +
      '<stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
      "</radialGradient>"
    );
    defs.push('<clipPath id="' + uid + '-crownclip"><path d="' + CROWN + '"/></clipPath>');
    defs.push('<clipPath id="' + uid + '-backclip"><path d="' + BACK_REGION + '"/></clipPath>');
    defs.push(
      '<filter id="' + uid + '-blur" x="-30%" y="-80%" width="160%" height="260%">' +
      '<feGaussianBlur stdDeviation="9"/>' +
      "</filter>"
    );

    /* ---------- Ground shadow ---------- */
    out.push('<ellipse cx="292" cy="330" rx="186" ry="15" fill="#181511" opacity=".24" filter="url(#' + uid + '-blur)"/>');

    /* ---------- Closure behind crown ---------- */
    if (a.closure === "snap" && a.strap) {
      out.push(
        "<g>" +
        '<rect x="72" y="211" width="44" height="20" rx="8" fill="' + a.strap + '" stroke="rgba(0,0,0,.2)" stroke-width="1.2"/>' +
        '<circle cx="86" cy="221" r="2.4" fill="rgba(0,0,0,.32)"/>' +
        '<circle cx="96" cy="221" r="2.4" fill="rgba(0,0,0,.32)"/>' +
        "</g>"
      );
    } else if (a.closure === "buckle") {
      out.push(
        "<g>" +
        '<circle cx="90" cy="222" r="10" fill="#d7dbe0" stroke="#9aa1aa" stroke-width="1.6"/>' +
        '<circle cx="90" cy="222" r="4.6" fill="#7c838d"/>' +
        "</g>"
      );
    }

    /* ---------- Brim ---------- */
    const brimPath = curved ? CURVED_BRIM : FLAT_BRIM;
    const brimEdge = curved ? "M352 214 C398 208 444 220 484 254" : "M352 213 C400 202 466 204 522 231";
    const stitchA = curved ? "M352 226 C396 220 436 234 470 262" : "M352 228 C400 216 462 218 512 243";
    const stitchB = curved ? "M348 236 C390 232 428 246 458 270" : "M350 238 C398 228 458 230 504 251";

    out.push('<path d="' + brimPath + '" fill="url(#' + uid + '-brim)"/>');
    out.push('<path d="' + brimEdge + '" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-linecap="round"/>');
    out.push('<path d="' + stitchA + '" fill="none" stroke="rgba(0,0,0,.26)" stroke-width="1.6" stroke-dasharray="6 6" stroke-linecap="round"/>');
    out.push('<path d="' + stitchB + '" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1.6" stroke-dasharray="6 6" stroke-linecap="round"/>');

    /* ---------- Crown ---------- */
    out.push('<g clip-path="url(#' + uid + '-crownclip)">');
    out.push('<rect x="60" y="30" width="360" height="210" fill="url(#' + uid + '-crown)"/>');

    if (a.texture === "mesh") {
      defs.push(
        '<pattern id="' + uid + '-mesh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">' +
        '<circle cx="3.5" cy="3.5" r="1.55" fill="rgba(24,21,17,.24)"/>' +
        "</pattern>"
      );
      out.push('<rect x="60" y="30" width="360" height="210" fill="url(#' + uid + '-mesh)"/>');
    } else if (a.texture === "corduroy") {
      defs.push(
        '<pattern id="' + uid + '-cord" width="8" height="12" patternUnits="userSpaceOnUse">' +
        '<rect x="0" y="0" width="2.8" height="12" fill="rgba(255,255,255,.2)"/>' +
        '<rect x="3.6" y="0" width="3.4" height="12" fill="rgba(0,0,0,.16)"/>' +
        "</pattern>"
      );
      out.push('<rect x="60" y="30" width="360" height="210" fill="url(#' + uid + '-cord)"/>');
    } else if (a.texture === "camo" && a.camo) {
      const c0 = a.camo[0], c1 = a.camo[1], c2 = a.camo[2], c3 = a.camo[3];
      defs.push(
        '<pattern id="' + uid + '-camo" width="110" height="84" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">' +
        '<rect width="110" height="84" fill="' + c0 + '"/>' +
        '<path d="M10 26 C8 10 32 2 50 8 C64 13 68 28 54 36 C40 44 12 44 10 26 Z" fill="' + c1 + '"/>' +
        '<path d="M64 16 C72 6 94 6 102 18 C106 30 94 38 80 35 C68 32 58 25 64 16 Z" fill="' + c2 + '"/>' +
        '<path d="M30 60 C36 46 62 44 78 52 C92 60 90 78 72 80 C52 82 24 76 30 60 Z" fill="' + c3 + '"/>' +
        '<path d="M2 66 C10 58 22 60 24 71 C25 80 12 83 4 78 Z" fill="' + c2 + '"/>' +
        '<path d="M90 62 C97 54 106 58 104 69 C101 79 90 77 88 69 Z" fill="' + c1 + '"/>' +
        '<circle cx="84" cy="46" r="5" fill="' + c3 + '"/>' +
        '<circle cx="16" cy="48" r="4" fill="' + c1 + '"/>' +
        "</pattern>"
      );
      out.push('<rect x="60" y="30" width="360" height="210" fill="url(#' + uid + '-camo)"/>');
    } else if (a.texture === "denim") {
      defs.push(
        '<pattern id="' + uid + '-denim" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">' +
        '<line x1="0" y1="0" x2="0" y2="7" stroke="rgba(255,255,255,.17)" stroke-width="1.6"/>' +
        '<line x1="3.5" y1="0" x2="3.5" y2="7" stroke="rgba(0,0,0,.15)" stroke-width="1.2"/>' +
        "</pattern>"
      );
      out.push('<rect x="60" y="30" width="360" height="210" fill="url(#' + uid + '-denim)"/>');
    } else if (a.texture === "perf") {
      defs.push(
        '<pattern id="' + uid + '-perf" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">' +
        '<circle cx="5.5" cy="5.5" r="2" fill="rgba(0,0,0,.3)"/>' +
        '<circle cx="5.2" cy="5.2" r="1.4" fill="rgba(255,255,255,.14)"/>' +
        "</pattern>"
      );
      out.push(
        '<g clip-path="url(#' + uid + '-backclip)">' +
        '<rect x="60" y="30" width="360" height="210" fill="url(#' + uid + '-perf)"/>' +
        "</g>"
      );
    }

    if (a.front) {
      out.push('<path d="' + FRONT_OVERLAY + '" fill="url(#' + uid + '-front)"/>');
    }

    out.push('<ellipse cx="188" cy="118" rx="92" ry="36" fill="url(#' + uid + '-glow)" transform="rotate(-26 188 118)"/>');
    out.push("</g>");

    /* ---------- Panel seams ---------- */
    out.push(
      '<g fill="none" stroke-linecap="round">' +
      '<path d="M214 70 C168 92 138 148 134 226" stroke="rgba(0,0,0,.3)" stroke-width="2.4"/>' +
      '<path d="M222 70 C262 88 300 140 318 226" stroke="rgba(0,0,0,.3)" stroke-width="2.4"/>' +
      '<path d="M218 73 C172 95 142 150 138 226" stroke="rgba(255,255,255,.17)" stroke-width="1.3" stroke-dasharray="3 5"/>' +
      '<path d="M227 73 C266 91 304 142 322 224" stroke="rgba(255,255,255,.14)" stroke-width="1.3" stroke-dasharray="3 5"/>' +
      "</g>"
    );

    /* ---------- Reflective strip (performance cap) ---------- */
    if (a.strip) {
      out.push(
        '<g fill="none" stroke-linecap="round">' +
        '<path d="' + STRIP_PATH + '" stroke="rgba(0,0,0,.25)" stroke-width="8" transform="translate(0 2)"/>' +
        '<path d="' + STRIP_PATH + '" stroke="' + a.strip + '" stroke-width="5"/>' +
        '<path d="' + STRIP_PATH + '" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="2 5"/>' +
        "</g>"
      );
    }

    /* ---------- Eyelets ---------- */
    out.push(
      "<g>" +
      '<circle cx="166" cy="132" r="4.2" fill="rgba(0,0,0,.36)"/>' +
      '<circle cx="166" cy="132" r="4.2" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.4"/>' +
      '<circle cx="248" cy="101" r="4.2" fill="rgba(0,0,0,.36)"/>' +
      '<circle cx="248" cy="101" r="4.2" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.4"/>' +
      "</g>"
    );

    /* ---------- Top button ---------- */
    const btnColor = a.texture === "mesh" && a.front ? a.front : crown;
    out.push(
      "<g>" +
      '<ellipse cx="218" cy="66" rx="14" ry="7.5" fill="' + shade(btnColor, -0.32) + '"/>' +
      '<ellipse cx="215" cy="64" rx="7" ry="3" fill="rgba(255,255,255,.25)"/>' +
      "</g>"
    );

    /* ---------- Front patch ---------- */
    out.push(
      "<g>" +
      '<circle cx="330" cy="167" r="18.5" fill="' + a.patchBg + '" stroke="rgba(0,0,0,.2)" stroke-width="1.2"/>' +
      '<circle cx="330" cy="167" r="14.5" fill="none" stroke="' + alpha(a.patchFg, 0.45) + '" stroke-width="1" stroke-dasharray="2.5 2.6"/>' +
      '<text x="330" y="171.6" text-anchor="middle" font-family="\'Arial Black\', Arial, sans-serif" font-weight="900" font-size="12.5" letter-spacing="0.4" fill="' + a.patchFg + '">CM</text>' +
      "</g>"
    );

    /* ---------- Rope detail ---------- */
    if (a.rope) {
      out.push(
        '<g fill="none" stroke-linecap="round">' +
        '<path d="' + ROPE_PATH + '" stroke="rgba(0,0,0,.28)" stroke-width="12" transform="translate(0 2.5)"/>' +
        '<path d="' + ROPE_PATH + '" stroke="' + a.rope + '" stroke-width="9.5"/>' +
        '<path d="' + ROPE_PATH + '" stroke="' + shade(a.rope, -0.3) + '" stroke-width="9.5" stroke-dasharray="2.5 7" opacity=".5"/>' +
        '<path d="' + ROPE_PATH + '" stroke="rgba(255,255,255,.4)" stroke-width="2" stroke-dasharray="2 8" transform="translate(0 -2.2)"/>' +
        "</g>"
      );
    }

    /* ---------- Assemble ---------- */
    const cls = opts.className ? " " + opts.className : "";
    const labelHtml = opts.label ? "<title>" + escAttr(opts.label) + "</title>" : "";
    const aria = opts.label
      ? 'role="img" aria-label="' + escAttr(opts.label) + '"'
      : 'aria-hidden="true" focusable="false"';

    return (
      '<svg class="cap-svg' + cls + '" viewBox="0 0 560 370" xmlns="http://www.w3.org/2000/svg" ' + aria + ">" +
      labelHtml +
      "<defs>" + defs.join("") + "</defs>" +
      out.join("") +
      "</svg>"
    );
  }

  window.capSVG = capSVG;
})();
