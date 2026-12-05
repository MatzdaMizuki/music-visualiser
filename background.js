// This code is inspired by tutorial hosted by a tutor in mid July 
// to change background  that is usually set across campus on sketch.js

function Background() {
    this.draw = function(visName) {
        let bgImages = {
            'spectrum': img['bgSpectrum'],
                        'noisepattern': img['bgNoise'],
            'circle_wavepattern': img['bgWave']
        };
        
        if (bgImages.hasOwnProperty(visName)) {
            image(bgImages[visName], 0, 0, width + 100, height + 100);
        } else {
            background(0);  // default background
        }
    }
}