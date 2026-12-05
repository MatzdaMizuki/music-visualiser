// This is the code I wrote.
function MusicalText() {
    // Method to define the text size scale based on the window size.
    this.onResize = function() {
        var textSizeScale;

        // For mobile screens
        if (window.innerWidth <= mobileWidth) {
            textSizeScale = 0.2;
        }
        // For tablet screens
        else if (window.innerWidth <= tabletWidth) {
            textSizeScale = 0.3;
        }
        // For larger screens (laptops, desktops)
        else {
            textSizeScale = 0.5;
        }

        return textSizeScale;
    };

    this.draw = function(spectrum) {
        // Calculate the average amplitude of the spectrum.
        // FrameRate(60) as per setup() in sketch.js, so average is calcualted 60 times per second.
        // First, reduce the elements of an array into a single output by summing up all the elements of spectrum array.
        // a: accumulator is the sum of the amplitudes so far; b: current value is the amplitude of the current frequency bin.
        // Ref: https://www.digitalocean.com/community/tutorials/js-finally-understand-reduce
        var avgAmplitude = spectrum.reduce((a, b) => a + b, 0) / spectrum.length;

        // Map the average amplitude to a rectangle's height.
        // Calculate the height of the rectangle based on the average amplitude.
        // If the average ammplitude is 0, the height will be 10% of the canvas height,
        // If the average amplitude is 255, the height will be 50% of the canvas height.
        var rectHeight = map(avgAmplitude, 0, 255, height * 0.1, height * 0.5);

        // Define the rectangle's position.
        var rectY = height - rectHeight - 70;

        // Set the color of the rectangle to light gray.
        fill(211, 211, 211);

        // Set the color of the rectangle's border to black.
        stroke(0);

        // Get the appropriate text size scale based on window size.
        var textSizeScale = this.onResize();

        // Set the text size according to the calculated scale and rectangle's height.
        textSize(rectHeight * textSizeScale);

        // Calculate the width of the text "Music Visualiser".
        var textWidthVal = textWidth("Music Visualiser");

        // Calculate the X position for the text to be centered.
        var textX = (width - textWidthVal) / 2;

        // Display the text "Music Visualiser" on the canvas.
        text("Music Visualiser", textX, rectY + rectHeight / 2 + rectHeight * 0.25);
    };
}
