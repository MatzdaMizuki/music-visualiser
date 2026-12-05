// This function is for drawing the waveform onto the screen.
// It creates multiple waves in a loop to simulate ocean waves, matching the background image.
// It also adds images of cyclists (students) that move from right to left across the screen. 
// The speed of the cyclists can be controlled by a GUI button.
function Gui_Base() {
    this.name = "gui_base"; 

    // 1. Instantiate a new Fibonacci object
    this.fibonacciBackground = new Fibonacci();

    this.travelling_images = new Travelling_Images(width); // Instantiate the Students class with the screen width

    // Create a GUI for cycling speed and initially hide it (May25)
    this.gui = createGui('Speed'); 
    this.gui.hide(); 
    sliderRange(0,5,1);
    this.gui.addObject(this.travelling_images, ['movementSpeed']); // Add the students object to the GUI

    // Draw the waveform on the screen
    this.draw = function () {

        // 2. Draw the Fibonacci object as the background
      
        this.fibonacciBackground.draw();

        // Apply styling to the waveform elements
        noFill();

        stroke(255);

        // Draw travelling objects on the screen
        this.travelling_images.onResize(width);
        this.travelling_images.draw();

        // Display the GUI only if this visualization is selected
        if (vis.selectedVisual === this) {
            this.gui.show();
        } else {
            this.gui.hide();
        }
    };
}

