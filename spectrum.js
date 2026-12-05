// This page is cover page of app. It incorporates two main functions. First, fireworks provided by professor, second, musicalText which I wrote.
function Spectrum() {
    // Define a name for this instance.
    this.name = "spectrum";

    // Initialize an empty array for sampleBuffer.
    var sampleBuffer = [];

    // Create a new instance of Fireworks.
    this.fireworks = new Fireworks();

    // Create an instance of MusicalText.
    // MusicalText is the code I wrote.
    this.musicalText = new MusicalText();

    // Method to define the text size scale based on the window size.
    // It is now handled inside MusicalText.

    // Define a draw method for Spectrum.
    this.draw = function() {
        // Begin recording transformations.
        push();

        // Analyze the current sound's frequency spectrum.
        var spectrum = fourier.analyze();

        // Initialize a variable to hold the sum of the squares of the spectrum's elements.
        var sum = 0;

        // Calculate the sum of the squares of the spectrum's elements.
        for (var i = 0; i < spectrum.length; i++) {
            sum += spectrum[i] * spectrum[i];
        }

        // If a beat is detected, add and update a firework.
        if (DetectBeat(sampleBuffer, sum)) {
            this.fireworks.addFirework();
            this.fireworks.update();
        }

        // Call the musicalText draw method with the spectrum.
        this.musicalText.draw(spectrum);

        
        // This is the code I wrote
        // Set the size of the image according to the window's width.
        var imgScaleFactor = map(window.innerWidth, 400, 1600, 0.2, 0.5);
        var imgWidth = img['spectrumArt'].width * imgScaleFactor;
        var imgHeight = img['spectrumArt'].height * imgScaleFactor;

        // Define the image's position.
        var imgX = (window.innerWidth - imgWidth) / 2;
        var imgY = (window.innerHeight - imgHeight) / 2;

        // Draw the image named 'spectrumArt' on the canvas.
        image(img['spectrumArt'], imgX, imgY, imgWidth, imgHeight);

        // Apply the transformations.
        pop();
    };
}
