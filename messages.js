// Explains what the circle page shows (this replaced the personal messages of the original submission).
function Messages () {
    this.draw = function() {
        var bass = round(fourier.getEnergy(20, 200));
        var w = constrain(width * 0.3, 250, 360);
        if (width <= mobileWidth) { w = min(width * 0.62, 240); }
        uiInfoCard("How this page works", [
            { c: [10, 132, 255], h: "The ring = the waveform", t: "Sound is air pressure going up and down. The waveform is that pressure over a few milliseconds, wrapped around a circle. Louder sound pushes the ring further out." },
            { c: [255, 55, 95],  h: "The colour = time", t: "The hue slowly cycles around the colour wheel as the song plays." },
            { c: [255, 159, 10], h: "The dots = bass", t: "Bass energy (20-200 Hz) is now " + bass + " / 255. Above 230 the dots burst outward." }
        ], 0, 0, w, true);
    }
}
