// The idea was inspired by the lecture video 
// "3.208 Interview with a student: Taylor Millin Read."
// Technically, it is similar to the provided code for Playback button.
// For simplicity, I kept the visualization selection by name provided, 
// Therefore, this code first increases the index of visualization then returns name of visualization.
// To use the same value, referring to global variable mobileWidth/tabletWidth to set the size and position.
function ForwardButton(playButton, vis) {
    // The playButton is used to position the forward button on the right side.
    this.playButton = playButton;

    // This method sets the forward button's position and size based on the device's window size.
    this.onResize = function() {
        if (window.innerWidth <= mobileWidth) { 
            this.x = this.playButton.x + 45;
            this.y = this.playButton.y;
            this.width = 30;
            this.height = 30;
        } else if (window.innerWidth <= tabletWidth) { // Tablet
            this.x = this.playButton.x + 35;
            this.y = this.playButton.y;
            this.width = 25;
            this.height = 25;
        } else { // Laptop and Desktop
            this.x = this.playButton.x + 30;
            this.y = this.playButton.y;
            this.width = 20;
            this.height = 20;
        }
    }

    // This method draws the forward button on the screen, setting its position before drawing.
    this.draw = function() {
        this.onResize();
        fill("gray");
        stroke("gray");
        rect(this.x, this.y, this.width, this.height);
        push();
        fill("white");
        stroke("white");
        strokeWeight(5);
        triangle(this.x + 5, this.y + 5, this.x + this.width - 5, this.y + this.height / 2, this.x + 5, this.y + this.height - 5);
        pop();
    };

    // This method checks if a click or touch event occurred on the forward button.
    this.hitCheck = function(x,y) {
        if (x > this.x && x < this.x + this.width && y > this.y && y < this.y + this.height) {
            // On click/touch, it checks if the current visualization is selected and not the last in the array.
            // If true, it selects the next visualization and stops the loop.
            for (var i = 0; i < vis.visuals.length; i++) {
                if (vis.visuals[i] === vis.selectedVisual && i < vis.visuals.length - 1) {
                    vis.selectVisual(vis.visuals[i + 1].name);
                    break;
                }
            }
            return true;
        }
        // Returns false if no click/touch event is detected on the button.
        return false;
    };
}
