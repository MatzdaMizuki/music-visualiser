/*Resource:
"Designing Math" by Masahiko Koga

Link to code zip folder: 
https://furukatics.com/dm/dl/
Chapter 4: Nami (wavepattern) - code folder Ch4-8*/

//This code is primarily based on the book above.
//Primary change I made is added variable level which get the current amplitude level and assigned to variable kakudo, the angle that changes within each circle.
function Nami() {
    this.name = "Nami";

    // Original settings and layout parameters
    let fixedUnitSize = 40;   // recalculated from the screen width so the waves stay big enough to read
    let horizontalUnits, verticalUnits, offsetX, offsetY;

    // Setting up the wave pattern by determining the number of units
    // vertically and horizontally based on the canvas size.
    this.setupWavePattern = function() {
        unitSize = constrain(width / 9, 70, 150);
        horizontalUnits = Math.ceil(width / unitSize) + 1;
        verticalUnits = Math.ceil(height / (unitSize * 0.25)) + 1; 

        offsetX = (width - (horizontalUnits * unitSize)) / 2;
        offsetY = (height - (verticalUnits * unitSize * 0.25)) / 2;
    }

    // The main drawing function
    this.draw = function() {
        // Getting the current amplitude level
        // This is the code I wrote.
        let level = amplitude.getLevel();
        // This is the code I wrote.
        // Calculating the angle based on the current time and amplitude level
        let passedTime = millis();
        let kakudoA = ((passedTime % (3000 * map(level, 0, 1, 0.5, 2))) / (3000 * map(level, 0, 1, 0.5, 2))) * TWO_PI;

        // Clearing the background
        background(5, 40, 90);

        // Drawing the wave pattern by iterating over each unit
        for(let i = 0; i < verticalUnits * horizontalUnits; ++i) {
            let verticalNum = parseInt(i / horizontalUnits);
            let horizontalNum = i % horizontalUnits;
            
            // Calculating the x and y positions of each unit
            let x = offsetX + unitSize * horizontalNum + unitSize / 2;
            if(verticalNum % 2 === 1) x -= unitSize / 2;
            let y = offsetY + unitSize * 0.25 * verticalNum + unitSize / 2; 
            let hankei = unitSize / 2;

            let kakudoB = (i % (horizontalUnits + 1)) / horizontalUnits * TWO_PI;

            // Setting the fill and stroke properties
            // Ocean colours: deep blue at the top shading to turquoise at the bottom
            let depth = verticalNum / verticalUnits;
            fill(lerp(10, 20, depth), lerp(70, 170, depth), lerp(150, 190, depth)); 
            ellipse(x, y, hankei * 2);
            strokeWeight(max(2, hankei / 12));
            stroke(235, 248, 255); // sea-foam white lines

            // Drawing arcs for the wave pattern
            for (let j = 1; j <= 4; ++j) {
                let kakudoC = TWO_PI / 10 * j;
                let currentRadius = (hankei / 5) * j;
                arc(x, y, currentRadius * 2, currentRadius * 2, kakudoA + kakudoB + kakudoC, kakudoA + kakudoB + kakudoC + TWO_PI - TWO_PI / 10);
            }
        }
    }

    // Resetting the wave pattern when the canvas is resized
    this.onResize = function() {
        this.setupWavePattern();
    };

    // Initialize the wave pattern setup
    this.setupWavePattern();
}
