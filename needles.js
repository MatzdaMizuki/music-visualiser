// This is modified version of 'Needle' file provided from professor
function Needles() {
    this.name = "needles";
    
    let namiBackground = new Nami();
  
    this.plotsAcross = 2;
    this.plotsDown = 2;
	
    // Define the frequency bins used in the energy function for each plot.
    this.frequencyBins = ["bass", "lowMid", "highMid", "treble"];

    // Adding images to 2*2 matrix is something I amended.
    this.images = [img['panelA'], img['panelB'], img['panelC'], img['panelD']];
	
    // Instead of showing frequencyBins, I modified the message to display.
    // I kept using frequencyBins name as input variable for simplicity. 
    var displayTitles = {
        "bass": "Bass",
        "lowMid": "Low mid",
        "highMid": "High mid", 
        "treble": "Treble"
    };

    // Adjust plot sizes when the screen is resized.
    this.onResize = function() {
        this.pad = width / 100; 
        this.plotWidth = (width - this.pad) * 0.9 / this.plotsAcross;
        this.plotHeight = ((height - this.pad) * 0.7) / this.plotsDown;
        this.dialRadius = (this.plotWidth - this.pad) / 2 - 5;
        namiBackground.onResize();
    };
  
    this.draw = function() {
        namiBackground.draw();

        // Adjust size based on window size
        this.onResize();

        // Analyze the Fourier transform. The result isn't directly used in subsequent calculations.
        fourier.analyze();

        var currentBin = 0;
        push();

        for (var i = 0; i < this.plotsDown; i++) {
            for (var j = 0; j < this.plotsAcross; j++) {
                var x = (width - (this.plotWidth * this.plotsAcross + this.pad * (this.plotsAcross - 1))) / 2 + j * (this.plotWidth + this.pad);
                var y = height / 10 + i * (this.plotHeight + this.pad);
                var w = this.plotWidth - this.pad;
                var h = this.plotHeight - this.pad;

                push();

                // Set the background image for each graph.
                imageMode(CENTER);
                // This is the code I wrote.
                //Using the provided code from professor on Needle, I added small functionality to add 4 images as background of 4 frequency Bin. 
                //I created an array which includes 4 images and it corresponds to frequency Bins. 
                //I updated the for loop in draw function so that the corresponding image to the frequency bin name will be displayed as background.

                image(this.images[currentBin], x + w / 2, y + h / 2, w, h);
                pop();

                // Draw ticks and show text.
                
                this.ticks(x + w / 2, y + h, this.frequencyBins[currentBin]);

                // Get the energy for the current frequency bin.
                var energy = fourier.getEnergy(this.frequencyBins[currentBin]);

                currentBin++;
            }
        }

        pop();
    };
    
    // I wrote this code so that the text size change based on energy.
    this.calculateTextSize = function(energy) {
        // Logarithmic scaling for text size.
        energy = max(energy, 1);
        var logEnergy = log(energy);
        var baseSize = 24; 
        var sizeVariation = map(logEnergy, 0, log(255), 0, 12);
        return baseSize + sizeVariation;
    };
    
    // Display the text.
    // Draw only the text without ticks.
    this.ticks = function(centreX, bottomY, freqLabel) {
        push();
        fill('#ffffff');
        translate(centreX, bottomY);
        textAlign(CENTER);

        
        // I wrote this code so that the text size change based on energy.
        var energy = fourier.getEnergy(freqLabel);
        textSize(this.calculateTextSize(energy));
        var title = displayTitles[freqLabel];
        text(title, 0, -(this.plotHeight*0.8));

        pop();
    };

    
}
