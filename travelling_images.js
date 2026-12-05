// REF: 'manage_cow' from the lecture week 1 (1.206 Object orientation in practice, part 1).
// Originality: a looping conveyor of background-removed photos instead of a single repeated object,
// whose spacing follows the screen size (onResize, following the method used in Needles).
function Travelling_Images(canvasWidth) {
    var kids = img['kids'] || [];
    var offset = 0;
    this.movementSpeed = 1.5;
    var bob = 6;
    var gap = 0.35;      // gap between figures, as a share of figure height
    var layout = [];     // {image, x, w, h}
    var loopLength = 1;

    this.onResize = function(newCanvasWidth) {
        var h = constrain(height * 0.56, 220, 520);
        layout = [];
        var x = 0;
        for (var i = 0; i < kids.length; i++) {
            var w = h * kids[i].width / kids[i].height;
            // Wide figures (a child hiding behind hands) are scaled down so every figure looks similar in size.
            var k = constrain(1.35 * h / max(w, h * 1.35), 0.7, 1);
            var fh = h * k * (i % 2 ? 0.92 : 1), fw = fh * kids[i].width / kids[i].height;
            layout.push({ image: kids[i], x: x, w: fw, h: fh });
            x += fw + h * gap;
        }
        loopLength = max(x, 1);
    };
    this.onResize(canvasWidth);

    this.draw = function () {
        if (!layout.length) { return; }
        offset = (offset + this.movementSpeed) % loopLength;
        var bass = fourier.getEnergy("bass") / 255;
        // Draw enough copies of the whole loop to cover the screen
        var copies = ceil(width / loopLength) + 2;
        push();
        drawingContext.shadowColor = 'rgba(0,0,0,0.45)';
        drawingContext.shadowBlur = 24;
        drawingContext.shadowOffsetY = 12;
        for (var c = -1; c < copies; c++) {
            for (var i = 0; i < layout.length; i++) {
                var L = layout[i];
                var x = L.x + c * loopLength - offset;
                if (x > width || x + L.w < 0) { continue; }
                var s = 1 + bass * 0.05;
                var yBob = sin(frameCount * 0.05 + i * 0.9) * bob;
                // Figures stand on a shared baseline near the bottom third of the screen
                var base = height * 0.80 + yBob;
                image(L.image, x - (L.w * (s - 1)) / 2, base - L.h * s, L.w * s, L.h * s);
            }
        }
        pop();
    };
}
