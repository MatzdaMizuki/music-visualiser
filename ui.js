// Shared look-and-feel helpers (Apple Music inspired).
// Fonts: San Francisco on Apple devices (-apple-system), Inter (bundled, OFL) everywhere else.
var UI_FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", Inter, "Helvetica Neue", Arial, sans-serif';

function uiText(size, bold) {
    textFont(UI_FONT);
    textStyle(bold ? BOLD : NORMAL);
    textSize(size);
}

// Frosted-glass style rounded panel (canvas cannot blur what is behind, so we use a dark translucent fill + soft shadow).
function uiGlass(x, y, w, h, r, alpha) {
    push();
    drawingContext.shadowColor = 'rgba(0,0,0,0.38)';
    drawingContext.shadowBlur = 28;
    drawingContext.shadowOffsetY = 10;
    fill(30, 30, 36, alpha === undefined ? 175 : alpha);
    stroke(255, 255, 255, 40);
    strokeWeight(1);
    rect(x, y, w, h, r);
    pop();
}

// Draw an image so that it fills (x, y, w, h) like CSS background-size: cover.
function uiCover(im, x, y, w, h) {
    var s = Math.max(w / im.width, h / im.height);
    var sw = w / s, sh = h / s;
    image(im, x, y, w, h, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh);
}

// Same as uiCover but clipped to a rounded rectangle.
function uiCoverRounded(im, x, y, w, h, r) {
    push();
    drawingContext.beginPath();
    if (drawingContext.roundRect) { drawingContext.roundRect(x, y, w, h, r); } else { drawingContext.rect(x, y, w, h); }
    drawingContext.clip();
    uiCover(im, x, y, w, h);
    pop();
}

// Vertical gradient background.
function uiGradient(top, bottom) {
    var g = drawingContext.createLinearGradient(0, 0, 0, height);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    drawingContext.save();
    drawingContext.fillStyle = g;
    drawingContext.fillRect(0, 0, width, height);
    drawingContext.restore();
}

// Strong, saturated colour from a hue (0-360). Returns [r, g, b].
function uiVivid(h) {
    h = ((h % 360) + 360) % 360;
    var s = 0.9, l = 0.55;
    var c = (1 - Math.abs(2 * l - 1)) * s;
    var x = c * (1 - Math.abs((h / 60) % 2 - 1));
    var m = l - c / 2, r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

// ---- Glyphs (rounded joins, like SF Symbols) ----
function uiGlyphStyle(col) {
    drawingContext.fillStyle = col || '#fff';
    drawingContext.strokeStyle = col || '#fff';
    drawingContext.lineJoin = 'round';
    drawingContext.lineCap = 'round';
}

function uiTriangle(cx, cy, s, dir, col) {
    var c = drawingContext;
    c.save(); uiGlyphStyle(col); c.lineWidth = s * 0.22;
    c.beginPath();
    if (dir > 0) { c.moveTo(cx - s * 0.32, cy - s * 0.42); c.lineTo(cx + s * 0.42, cy); c.lineTo(cx - s * 0.32, cy + s * 0.42); }
    else { c.moveTo(cx + s * 0.32, cy - s * 0.42); c.lineTo(cx - s * 0.42, cy); c.lineTo(cx + s * 0.32, cy + s * 0.42); }
    c.closePath(); c.fill(); c.stroke(); c.restore();
}

function uiPlayGlyph(cx, cy, s, col) { uiTriangle(cx + s * 0.04, cy, s, 1, col); }

function uiPauseGlyph(cx, cy, s, col) {
    var c = drawingContext;
    c.save(); uiGlyphStyle(col);
    var w = s * 0.26, h = s * 0.86, g = s * 0.2, r = w * 0.35;
    [cx - g - w / 2, cx + g - w / 2].forEach(function (x) {
        c.beginPath();
        if (c.roundRect) { c.roundRect(x, cy - h / 2, w, h, r); } else { c.rect(x, cy - h / 2, w, h); }
        c.fill();
    });
    c.restore();
}

// Fast-forward / rewind: two triangles.
function uiSkipGlyph(cx, cy, s, dir, col) {
    uiTriangle(cx - dir * s * 0.28, cy, s * 0.85, dir, col);
    uiTriangle(cx + dir * s * 0.28, cy, s * 0.85, dir, col);
}

// Apple Music "list" icon: bullets + lines.
function uiListGlyph(cx, cy, s, col) {
    var c = drawingContext;
    c.save(); uiGlyphStyle(col); c.lineWidth = s * 0.11;
    for (var i = -1; i <= 1; i++) {
        var y = cy + i * s * 0.3;
        c.beginPath(); c.arc(cx - s * 0.42, y, s * 0.06, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.moveTo(cx - s * 0.22, y); c.lineTo(cx + s * 0.45, y); c.stroke();
    }
    c.restore();
}

// ---- Explanation cards ----
// Word-wrap helper using the current text settings.
function uiWrap(str, maxW) {
    var words = str.split(' '), lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
        var t = cur ? cur + ' ' + words[i] : words[i];
        if (textWidth(t) > maxW && cur) { lines.push(cur); cur = words[i]; } else { cur = t; }
    }
    if (cur) { lines.push(cur); }
    return lines;
}

// Glass card that explains what the visuals mean. items: [{c: [r,g,b], h: 'Heading', t: 'Description'}]
// Returns nothing; (x, y) is the top-left corner (or centre if centred is true).
function uiInfoCard(title, items, x, y, w, centred) {
    var s = w < 300 ? 0.85 : 1;
    var pad = 18 * s, body = 13 * s, lh = 18 * s;
    push();
    uiText(body, false);
    var inner = w - pad * 2 - 16 * s;
    var blocks = items.map(function (it) { return uiWrap(it.t, inner); });
    var h = pad * 2 + 24 * s + items.reduce(function (a, it, i) { return a + lh + blocks[i].length * lh + 8 * s; }, 0);
    if (centred) { x -= w / 2; y -= h / 2; }
    uiGlass(x, y, w, h, 18, 200);
    noStroke(); textAlign(LEFT, BASELINE);
    fill(255); uiText(16 * s, true);
    text(title, x + pad, y + pad + 14 * s);
    var cy = y + pad + 24 * s + 10 * s;
    for (var i = 0; i < items.length; i++) {
        var c = items[i].c;
        fill(c[0], c[1], c[2]); ellipse(x + pad + 4 * s, cy - 4 * s, 8 * s, 8 * s);
        uiText(body, true); text(items[i].h, x + pad + 16 * s, cy);
        fill(255, 255, 255, 190); uiText(body, false);
        for (var j = 0; j < blocks[i].length; j++) { text(blocks[i][j], x + pad + 16 * s, cy + lh * (j + 1)); }
        cy += lh + blocks[i].length * lh + 8 * s;
    }
    pop();
}
