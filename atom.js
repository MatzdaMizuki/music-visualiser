// Reference: Code an Audio Visualizer in p5js
// https://www.youtube.com/watch?v=uk96O7N1Yo0&t=523s (Video from 8:00 to 16:00)
// Constructor function which draws particles that spread from a circle.
// As the constructor name "particle" is already used for the fireworks function, the name "atom" was chosen.


class Atom {
    /*While setting up key variables for atoms using pos, vel, and acc are from YouTube, I addded variable multiplier so that my app is responsive*/
    constructor() {
        // Set default multipliers for each device type, these are based on the average of max and min of 'r' (radius) defined in Circle class.
        var multiplier_mobile = 155; 
        var multiplier_tablet = 275;
        var multiplier_desktop = 300;

        // Device type is determined based on window size
        var multiplier;
     

        if (window.innerWidth <= mobileWidth) {
            multiplier = multiplier_mobile; // smaller value for mobile devices
        } else if (window.innerWidth <= tabletWidth) {
            multiplier = multiplier_tablet; // larger value for tablets
        } else {
            multiplier = multiplier_desktop; // highest value for desktop/laptop
        }
        // Using p5.Vector to describe a position, velocity, or acceleration.
        // Library link: https://p5js.org/reference/#/p5.Vector
        // Since vector value is 1, it's multiplied by radius (using the average of min and max of radius)
        this.pos = p5.Vector.random2D().mult(multiplier);
        // While 'pos' will only place particles at the edge of wave circle created from the Circle class,
        // to move the atoms, additional variables for velocity ('vel') and acceleration ('acc') are added.
        this.vel = createVector(0,0);
        // To accelerate the atoms in the same direction, 'pos' is copied but multiplied by a much smaller value. 
        // Random values are used to give a more organic look.
        this.acc = this.pos.copy().mult(random(0.0001,0.000001));
        // Width of atom is random for variety.
        this.w = random(1,5);
        // Random pastel colors are used for the atoms.
        this.color = [random(150, 255), random(150,255), random(150, 255)];
    }

    // Method to update the position of atoms.
    update(cond) {
        // Acceleration is added to the velocity.
        this.vel.add(this.acc);
        // Velocity is then added to the position.
        this.pos.add(this.vel);

        // 'cond' is the condition argument from Circle_Wavepattern class when atom.update() method is called.
        // It checks if 'amp' amplitude of the music is larger than 230, and if so, make the update/movement
        // of atoms more rapidly by adding the velocity to the position three times. 
        // If the cond = false, it does not add the velocity, hence position remains at the wave pattern circle.
        if (cond) {
            this.pos.add(this.vel);
            this.pos.add(this.vel);
            this.pos.add(this.vel);
        }
    }
    // Returns true if the position of a atom is outside of canvas.
    // This method is called in the parent class, Circle, to decide whether to remove the atom or not.
    edges() {
        if (this.pos.x < -width/2 || this.pos.x > width /2 || 
        this.pos.y < - height/2 || this.pos.y > height/2) {
            return true;
        } else {
            return false;
        }
    }
    // Displays the particles (atoms) on the canvas.
    show() {
        noStroke();
        fill(this.color);
        // 'w' (width) of atom is random to give a more organic look.
        ellipse(this.pos.x, this.pos.y, this.w);
    }
}
