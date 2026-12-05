// Ref: Code provided in the lecture week 13
// 7.202 Extending the music visualiser: firework beats part 1
// 7.203 Extending the music visualiser: firework beats part 2

function Fireworks() {
    var fireworks = [];

    this.addFirework = function () {
        var f_colour = color(random(150, 255), random(150,255), random(150, 255));
        var f_x = random(width * 0.2, width * 0.8);
        var f_y = random(height * 0.2, height * 0.8)
        fireworks.push(new Firework(f_colour, f_x, f_y));
    }

    this.update = function () {
        for (var i = 0; i < fireworks.length; i++) {
            fireworks[i].draw();
            if (fireworks[i].depleted) {
                fireworks.splice(i, 1);
            }
        }
    }
}

