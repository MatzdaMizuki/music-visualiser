// Ref: Code provided in the lecture week 13
// 7.202 Extending the music visualiser: firework beats part 1
// 7.203 Extending the music visualiser: firework beats part 2

function Firework(colour, x, y) {
    //changed from local to global varialbes:colour, x, y
    this.colour = colour; 
    this.x = x; 
    this.y = y;

    var particles = [];
    this.depleted = false;

    for (var i = 0; i < 360; i += 18) {
        particles.push(new Particle(x, y, colour, i, 10));
    }

    this.draw = function () {
        for (var i = 0; i < particles.length; i++) {
            particles[i].draw();
        }
        if (particles[0].speed <= 0) {
            this.depleted = true;
        }
    }
}
