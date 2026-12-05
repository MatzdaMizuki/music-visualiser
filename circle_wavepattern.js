//Reference: Code an Audio Visualizer in p5js from YouTuber Colouful Coding
//https://www.youtube.com/watch?v=uk96O7N1Yo0&t=523s (Video from 3:00 to 9:00)

// The design of wavepattern and matching it with particles is exactly from YouTube.
// It uses a method to calculate the max and min length of the radius which changes along with the music.
// Then, set the starting position of particles (class 'atom') at the average of max/min from the center.
// The originality is the idea to position a message inside the circle wavepattern by calling 'message' class.


function Circle_Wavepattern () {
    this.name = "circle_wavepattern";
    this.color = [random(150, 255), random(150,255), random(150, 255)]
       
    // Array to hold the atom objects created from the Atom constructor.
    var atoms = [];

    // Create a new Messages object
    // Function to display messages is written by me.
    this.messages = new Messages();

    this.draw = function() {
       
        // To make responsive to the sound, create 'amp' which captures sound fourier analysis.
        fourier.analyze();
        var amp = fourier.getEnergy(20,200);
        
        stroke(this.color);
        strokeWeight(2);
        noFill();
        push();
        // Setting the center of the circle at the center of the canvas.
        translate(width /2, height /2);

        // Creating a wave in a loop.
        var wave = fourier.waveform();
        // A loop that draws a semi-circle when t=1, and another semi-circle when t=-1, 
        // resulting in a complete circle.
        for(var t = -1; t <=1;  t +=2){
            // Using beginShape and endShape to ensure the line looks continuous/smooth.
            beginShape();
            // Loop to create the waveform visual. The step (i+=0.5) can be adjusted to change the visual appearance.
            for (var i=0; i<180; i+= 0.5){

                // Using floor function to ensure index is integer. 
                // The index ranges from 0 to 180 to create a semi-circle, which is then mirrored (var t) to form a complete circle.
                var index = floor(map(i, 0, 180,0, wave.length-1));
              
                // Variable 'r' maps the circle to the waveform. The last two arguments of the map function
                // set the minimum and maximum radius of the circle, which change based on window size.
                // differentiating r (if statement) is written by me
                var r;
                if (window.innerWidth <= mobileWidth) {
                    r = map(wave[index],-1,1,10,300); // smaller values for mobile devices
                } else if (window.innerWidth <= tabletWidth) {
                    r = map(wave[index],-1,1,50,400); // slightly larger values for tablets
                } else {
                    r = map(wave[index],-1,1,100,500); // default values for laptop/desktop
                }
                // 't' is used to multiply x (sin) value by -1 to draw the other half of the circle.
                var x = r * sin(i) * t;
                var y = r * cos(i);
                vertex(x,y);
            }
            endShape();
        }
    
        var a = new Atom();
        atoms.push(a);

        // Iterating over atom objects. If an atom's position is within the canvas, and the sound amplitude is above 230,
        // the atom is displayed. Otherwise, the atom is removed from the array.
        // Iterate backwords (i--) to avoic atom flickles at the edge.
        for (var i=atoms.length -1; i >=0; i--) {
            // remove atom if it reaches edge of canvas.
            if (!atoms[i].edges()){
                //move the atom when amp is > 230.
                atoms[i].update(amp > 230);
                //display the atom.
                atoms[i].show();
            } else {
                atoms.splice(i, 1); 
            }
        }
        this.messages.draw();
        pop();
    }
}