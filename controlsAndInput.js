// The ControlsAndInput object is a container for various user controls like play, forward, back, and hamburger buttons.
// It checks user interactions (like mouse presses) and controls the behavior of these buttons.
function ControlsAndInput(vis,sounds, buttons,playButton) {
    // Initializing button objects 
    this.playButton = playButton;
    // Initializing additonal button objects is what I wrote.
    // This was crucial so that playButton and buttons (multiple song selection) aligns
    this.forwardButton = new ForwardButton(this.playButton,vis);
    this.backButton = new BackButton(this.playButton,vis);
    this.hamburgerButton = new HamburgerButton();
    this.buttons=buttons;

    // This code is written by me to asupport mobile touch screen and mouse pressed
    // This function checks if any of the buttons on the screen are hit based on mouse click coordinates (x, y).
    this.mousePressed = function(x, y) {
        // Checks if play button is clicked, if true, returns immediately.
        if (this.playButton.hitCheck(x, y)) {
            return;
        }
        // Checks if forward button is clicked, if true, returns immediately.
        else if (this.forwardButton.hitCheck(x, y)) {
            return;
        }
        // Checks if back button is clicked, if true, returns immediately.
        else if (this.backButton.hitCheck(x, y)) {
            return;
        }    
        // Checks if hamburger button is clicked. If true, set visibility of other buttons
        // based on whether the song selection menu is displayed or not.
        else if (this.hamburgerButton.hitCheck(x, y)) {
            for (let button of this.buttons) {
                button.setVisibility(this.hamburgerButton.SongSelectionDisplayed);
            }
            return;
        }
        // If the song selection menu is displayed, we check if any of the SongButtons was clicked.
        if (this.hamburgerButton.SongSelectionDisplayed) {
            for (let button of this.buttons) {
                // If a SongButton is clicked, break the loop to prevent unnecessary hit checks.
                if (button.hitCheck(x, y)) {
                    break;
                }
            }
        }     
        // If none of the buttons are clicked, toggle between the full screen mode and windowed mode.
        else {
            var fs = fullscreen();
            fullscreen(!fs);
        }
    };

    // This function draws the buttons on the screen.
    this.draw = function() {
        push();   
        // Set the button styles.
        fill("white");
        stroke("gray");
        strokeWeight(2);
        textSize(12);     
        // Draw all buttons.
        this.playButton.draw();
        // Drawing additional button is I wrote.
        this.forwardButton.draw();
        this.backButton.draw();
        this.hamburgerButton.draw();
        // If the hamburger button is pressed (which means the song selection menu is displayed), 
        // draw the song options buttons. This is the code I wrote.
        if (this.hamburgerButton.SongSelectionDisplayed) {
            for (let button of this.buttons) {
                button.show();
            }
        }
        pop();
    };
}
