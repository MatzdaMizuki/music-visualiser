// Page 1 - Spectrum: rounded frequency bars + cut-out headphones + fireworks on every beat + pulsing title.
function Spectrum() {
    this.name = "spectrum";
    var sampleBuffer = [];
    this.fireworks = new Fireworks();
    this.musicalText = new MusicalText();

    this.draw = function() {
        push();
        var spectrum = fourier.analyze();

        var sum = 0;
        for (var i = 0; i < spectrum.length; i++) { sum += spectrum[i] * spectrum[i]; }
        if (DetectBeat(sampleBuffer, sum)) { this.fireworks.addFirework(); }

        // 1. Rounded frequency bars (low -> high, left -> right) behind everything
        var bars = width < 700 ? 24 : 48;
        var span = width * 0.86, bw = span / bars, midY = height * 0.46;
        noStroke();
        for (var b = 0; b < bars; b++) {
            var bin = floor(map(pow(b / bars, 1.8), 0, 1, 2, 520));
            var e = spectrum[bin] / 255;
            var bh = 8 + e * height * 0.42;
            var col = uiVivid(map(b, 0, bars, 330, 215));
            fill(col[0], col[1], col[2], 215);
            rect(width * 0.07 + b * bw + bw * 0.18, midY - bh / 2, bw * 0.64, bh, bw * 0.32);
        }

        // 2. Headphone cut-out, gently pulsing with the bass
        var bass = fourier.getEnergy("bass") / 255;
        var hpH = min(height * 0.62, 560) * (1 + bass * 0.06);
        var hp = img['headphones'];
        var hpW = hpH * hp.width / hp.height;
        drawingContext.save();
        drawingContext.shadowColor = 'rgba(255,140,60,' + (0.25 + bass * 0.5) + ')';
        drawingContext.shadowBlur = 50 + bass * 60;
        image(hp, (width - hpW) / 2, midY - hpH / 2, hpW, hpH);
        drawingContext.restore();

        // 3. Fireworks on top, so nothing hides them
        this.fireworks.update();

        // 4. Title
        this.musicalText.draw(spectrum);
        // 5. Explanation card (hidden on very small screens)
        if (width > 700) {
            var bassNow = round(fourier.getEnergy("bass"));
            uiInfoCard("What you are seeing", [
                { c: [255, 55, 95],  h: "Bars = the spectrum", t: "An FFT splits the sound into frequencies. Low notes are on the left, high notes on the right; a taller bar means more energy there." },
                { c: [255, 159, 10], h: "Headphones = bass", t: "They swell with the bass band (20-140 Hz). Bass energy right now: " + bassNow + " / 255." },
                { c: [10, 132, 255], h: "Fireworks = beats", t: "A beat is detected when the loudness jumps above its recent average, and each one launches a firework." },
                { c: [191, 90, 242], h: "Title size = loudness", t: "The text grows with the average level of all frequencies." }
            ], 24, 24, 320);
        }
        pop();
    };
}
