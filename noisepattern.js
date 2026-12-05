// Resource: Primary source code is YouTube Perlin Noise to draw cherry blossom like petals.
//"Coding Challenge #24: Perlin Noise Flow Field" (Link: https://www.youtube.com/watch?v=BjoM9oKOAKY&t=1639s )
// (The central photo slideshow of the original submission was removed so the petals are the focus.)
// Another change is I added maxSpectrum variable to get the maximum value from the spectrum, which is used to decide the shade of pink (larger spectrum, darker pink)
// The idea is based on the professor's code on spectrum where spectrum color changed based on fourier analysis amplitude. 

 // maxSpectrum = fourier.analyze().reduce((a, b) => Math.max(a, b));
function NoisePattern() {
    this.name = "noisepattern";

    var inc = 0.1; // Increment value for the noise function
    var scl = 10;  // Scale of each grid cell
    var cols, rows; 
    var zoff = 0;  // Z offset for the noise function (affects the evolution of noise over time)
    var petals = [];
    var flowfield = [];
    var maxSpectrum;  // Declare maxSpectrum here

    function Petal() {
        this.pos = createVector(random(width), random(height));
        this.vel = createVector(0, 0);
        this.acc = createVector(0, 0);
        this.maxspeed = 2;
        this.prevPos = this.pos.copy();

        this.update = function() {
            this.vel.add(this.acc);
            this.vel.limit(this.maxspeed);
            this.pos.add(this.vel);
            this.acc.mult(0);
        };

        this.follow = function(vectors) {
            var x = floor(this.pos.x / scl);
            var y = floor(this.pos.y / scl);
            var index = x + y * cols;
            var force = vectors[index];
            this.applyForce(force);
        };

        this.applyForce = function(force) {
            this.acc.add(force);
        };

        this.show = function() {
            //This is the code I wrote. Instead of using one color as in YouTube source, mapping music volume to shade of pink.
            let r = map(maxSpectrum, 120, 180, 255, 230);  // Red component varies from full white to dark pink
            let g = map(maxSpectrum, 120, 180, 255, 0);    // Green component varies from full white to dark pink
            let b = map(maxSpectrum, 120, 180, 255, 127);  // Blue component varies from full white to dark pink
            stroke(r, g, b);
            strokeWeight(2.5);
            line(this.pos.x, this.pos.y, this.prevPos.x, this.prevPos.y);
            this.updatePrev();
        };
        

        this.updatePrev = function() {
            this.prevPos.x = this.pos.x;
            this.prevPos.y = this.pos.y;
        };

        this.edge = function() {
            if (this.pos.x > width) {
                this.pos.x = 0;
                this.updatePrev();
            }
            if (this.pos.x < 0) {
                this.pos.x = width;
                this.updatePrev();
            }
            if (this.pos.y > height) {
                this.pos.y = 0;
                this.updatePrev();
            }
            if (this.pos.y < 0) {
                this.pos.y = height;
                this.updatePrev();
            }
        };
    }

    this.initialize = function() {
        cols = floor(width / scl);
        rows = floor(height / scl);
        flowfield = new Array(cols * rows);

        for (var i = 0; i < 5000; i++) {
            petals[i] = new Petal();
        }
    };

    this.initialize();

    this.draw = function() {
        // This is the code I wrote. Get the maximum value from the spectrum.
        // Reference: Professor code on spectrum where the amplitude will change the color from green to red.
        // Please refer to the bottom of this file where I copy pasted the original professor code for spectrum.
        maxSpectrum = fourier.analyze().reduce((a, b) => Math.max(a, b));  // Get the maximum value from the spectrum

        var yoff = 0;
        for (var y = 0; y < rows; y++) {
            var xoff = 0;
            for (var x = 0; x < cols; x++) {
                var index = x + y * cols;
                var angle = noise(xoff, yoff, zoff) * TWO_PI * 4;
                var v = p5.Vector.fromAngle(angle);
                v.setMag(1);
                flowfield[index] = v;

                push();
                translate(x * scl, y * scl);
                rotate(v.heading());
                stroke(255, 16);
                line(0, 0, scl, 0);
                pop();

                xoff += inc;
            }
            yoff += inc;
            zoff += 0.005;
        }

        for (var i = 0; i < petals.length; i++) {
            petals[i].follow(flowfield);
            petals[i].update();
            petals[i].edge();
            petals[i].show();
        }

        if (width > 700) {
            uiInfoCard("What you are seeing", [
                { c: [255, 255, 255], h: "Faint lines = a flow field", t: "Perlin noise gives every grid cell a smooth direction; the field slowly drifts, like wind." },
                { c: [255, 105, 160], h: "Petals = 5,000 particles", t: "Each one follows the direction of the cell it is in, so they swirl together instead of moving randomly." },
                { c: [255, 55, 95],   h: "Colour = loudest frequency", t: "The strongest bin in the spectrum (now " + round(maxSpectrum) + " / 255) shifts the petals from white to deep pink. Louder music, deeper pink." }
            ], 24, 24, 320);
        }
    };

    this.onResize = function() {
        this.initialize();
    };
}

/*Professor code where mapping amplitude to color 

function Spectrum(){
	this.name = "spectrum";

	this.draw = function(){
		push();
		var spectrum = fourier.analyze();
		noStroke();
		//fill(0,255,0)
		// for (var i = 0; i< spectrum.length; i++){
		// 	var x = map(i, 0, spectrum.length, 0, width);
		//     var h = -height + map(spectrum[i], 0, 255, height, 0);
		//     rect(x, height, width / spectrum.length, h );
  // 		}


		for(var i = 0; i<spectrum.length; i++){

			//fade the colour of the bin from green to red
			var g = map(spectrum[i], 0, 255, 255, 0);
			fill(spectrum[i], g, 0);

			//draw each bin as a rectangle from the left of the screen
			//across
			var y = map(i, 0, spectrum.length, 0, height);
			var w = map(spectrum[i], 0, 255, 0, width);
			rect(0, y, w, height/spectrum.length);
		}  		
		pop();
	};
}

*/