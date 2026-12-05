// Draws the page background that sits behind each visualisation.
function Background() {
    this.draw = function(visName) {
        if (visName === 'spectrum') {
            uiGradient('#2b1055', '#0a0a1f');            // deep violet -> near black
        } else if (visName === 'gui_base') {
            uiGradient('#15152b', '#05050f');            // Fibonacci page: dark base
        } else if (visName === 'noisepattern') {
            uiCover(img['bgNoise'], 0, 0, width, height);
            background(30, 10, 40, 120);                    // darken so the petals stand out
        } else if (visName === 'circle_wavepattern') {
            uiCover(img['bgWave'], 0, 0, width, height);
            background(8, 6, 30, 215);                   // dark tint -> strong colours + white text
        } else {
            background(0);
        }
    }
}
