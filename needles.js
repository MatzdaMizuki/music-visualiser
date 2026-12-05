// Page 4 - Frequency guide: four glass cards that explain what bass / treble etc. actually are.
// Each card shows a photo, the band's frequency range, a plain-English description, example instruments,
// an illustrative wave (slow for bass, fast for treble, height = live energy) and a live level meter.
function Needles() {
    this.name = "needles";
    let namiBackground = new Nami();

    this.plotsAcross = 2;
    this.plotsDown = 2;
    this.frequencyBins = ["bass", "lowMid", "highMid", "treble"];
    this.images = [img['panelA'], img['panelB'], img['panelC'], img['panelD']];

    // Ranges are the ones p5.FFT uses for each named band.
    var info = {
        "bass":    { title: "Bass",     range: "20 – 140 Hz",      text: "The deep rumble you feel in your chest.",          who: "Kick drum · bass guitar · synth bass", cycles: 2,  hue: 345 },
        "lowMid":  { title: "Low mid",  range: "140 – 400 Hz",     text: "Warmth and body: the weight of the music.",        who: "Piano · guitar · male voice",           cycles: 4,  hue: 30 },
        "highMid": { title: "High mid", range: "2.6 – 5.2 kHz",    text: "Presence and bite: where voices sound clear.",     who: "Vocals · snare · lead guitar",          cycles: 9,  hue: 145 },
        "treble":  { title: "Treble",   range: "5.2 – 14 kHz",     text: "Sparkle and air: the shimmer on top.",             who: "Hi-hats · cymbals · strings",           cycles: 18, hue: 205 }
    };

    this.onResize = function() {
        this.pad = max(12, width / 80);
        this.plotWidth = (width - this.pad) * 0.9 / this.plotsAcross;
        this.plotHeight = ((height - this.pad) * 0.7) / this.plotsDown;
        namiBackground.onResize();
    };

    this.draw = function() {
        namiBackground.draw();
        this.onResize();
        fourier.analyze();

        // Dim the Nami pattern so the cards stand out
        push(); noStroke(); fill(0, 0, 20, 120); rect(0, 0, width, height); pop();

        var currentBin = 0;
        for (var i = 0; i < this.plotsDown; i++) {
            for (var j = 0; j < this.plotsAcross; j++) {
                var x = (width - (this.plotWidth * this.plotsAcross + this.pad * (this.plotsAcross - 1))) / 2 + j * (this.plotWidth + this.pad);
                var y = height / 10 + i * (this.plotHeight + this.pad);
                this.card(x, y, this.plotWidth - this.pad, this.plotHeight - this.pad, this.frequencyBins[currentBin], this.images[currentBin]);
                currentBin++;
            }
        }
    };

    this.card = function(x, y, w, h, bin, photo) {
        var d = info[bin];
        var energy = fourier.getEnergy(bin) / 255;
        var col = uiVivid(d.hue);
        var u = constrain(min(w / 380, h / 190), 0.55, 1.4);   // overall text scale

        // Photo background with dark overlay for legibility
        push();
        drawingContext.shadowColor = 'rgba(0,0,0,0.4)'; drawingContext.shadowBlur = 24; drawingContext.shadowOffsetY = 10;
        fill(20); noStroke(); rect(x, y, w, h, 22);
        pop();
        uiCoverRounded(photo, x, y, w, h, 22);
        push();
        noStroke();
        fill(10, 10, 24, 175);
        rect(x, y, w, h, 22);
        // Accent glow strip that grows with the live energy
        fill(col[0], col[1], col[2], 235);
        rect(x + 18 * u, y + h - 20 * u, (w - 36 * u) * max(energy, 0.03), 7 * u, 4 * u);
        fill(255, 255, 255, 40);
        rect(x + 18 * u + (w - 36 * u) * max(energy, 0.03), y + h - 20 * u, (w - 36 * u) * (1 - max(energy, 0.03)), 7 * u, 4 * u);

        // Titles
        textAlign(LEFT, BASELINE);
        fill(255);
        uiText((26 + energy * 8) * u, true);
        text(d.title, x + 20 * u, y + 40 * u);
        fill(col[0], col[1], col[2]);
        uiText(15 * u, true);
        text(d.range, x + 20 * u, y + 62 * u);

        // Description + instruments
        fill(255);
        uiText(16 * u, false);
        text(d.text, x + 20 * u, y + h * 0.58, w - 40 * u);
        fill(255, 255, 255, 170);
        uiText(13 * u, false);
        text(d.who, x + 20 * u, y + h - 34 * u);

        // Illustrative wave in the top-right corner of the card
        noFill();
        stroke(col[0], col[1], col[2]);
        strokeWeight(max(2, 3 * u));
        var wx = x + w * 0.52, ww = w * 0.43, wy = y + 40 * u, amp = (6 + energy * 26) * u;
        beginShape();
        for (var k = 0; k <= 80; k++) {
            var t = k / 80;
            vertex(wx + t * ww, wy + sin(t * TWO_PI * d.cycles + frameCount * 0.08 * (d.cycles / 4 + 1)) * amp);
        }
        endShape();
        pop();
    };
}
