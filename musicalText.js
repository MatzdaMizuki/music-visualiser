// Title text for page 1. Size pulses with the average loudness.
function MusicalText() {
    this.draw = function(spectrum) {
        var avg = spectrum.reduce((a, b) => a + b, 0) / spectrum.length;
        var base = constrain(width * 0.045, 22, 56);
        var size = base * (1 + map(avg, 0, 160, 0, 0.35, true));
        push();
        textAlign(CENTER, CENTER);
        noStroke();
        drawingContext.shadowColor = 'rgba(0,0,0,0.55)';
        drawingContext.shadowBlur = 20;
        fill(255);
        uiText(size, true);
        text("Music Visualiser", width / 2, height - 200);
        fill(255, 255, 255, 150);
        uiText(constrain(width * 0.014, 12, 16), false);
        text("Press play, then use the arrows to explore", width / 2, height - 200 + size * 0.85);
        pop();
    };
}
