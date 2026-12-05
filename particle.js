// Ref: Code provided in the lecture week 13
// 7.202 Extending the music visualiser: firework beats part 1
// 7.203 Extending the music visualiser: firework beats part 2

function Particle(x, y, colour, angle, speed) {
    this.x = x;
    this.y = y;
    this.colour = colour;
    this.angle = angle;
    this.speed = speed;

    this.draw = function () {
        this.update();
        fill(this.colour);
        ellipse(this.x, this.y, 5, 5);
    }

    this.update = function () {
        this.speed -= 0.2;
        this.x += cos(this.angle) * this.speed;
        this.y += sin(this.angle) * this.speed;
    }
}
