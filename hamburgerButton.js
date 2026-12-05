// Function is to show/unshow the song list.
// The originality is I set the position and size relative to the playButton
function HamburgerButton() {
    //decides the position and size of hamburger button based on device window size.
    this.onResize = function(){
        if (window.innerWidth <= mobileWidth) { 
            this.x = window.innerWidth - 100;
            this.y = 20;
            this.width = 40;
            this.height = 4;
            this.spacing = 10;
        } else if (window.innerWidth <= tabletWidth) { 
            this.x = window.innerWidth - 50;
            this.y = 20;
            this.width = 25;
            this.height = 3;
            this.spacing = 7;
        } else { // Laptop and Desktop
            this.x = window.innerWidth - 50;
            this.y = 20;
            this.width = 25;
            this.height = 3;
            this.spacing = 7;
        }
    }
    
    //SongSelectionDisplayed initial status is false.
    //Only when the hamburger button is pressed, the actual song menu list will appear
    //and the SongSelectionDisplayed value will change to true. It behaves like a toggle switch.
    this.SongSelectionDisplayed = false;

    //drawing hamburger button using 3 rectangles. The button represents a standard "hamburger" icon.
    this.draw = function() {
        //calling setPosition method before drawing to ensure the button is placed correctly based on window size
        this.onResize();
        fill("white");
        stroke("gray");
        strokeWeight(2);
        rect(this.x, this.y, this.width, this.height);
        rect(this.x, this.y + this.spacing, this.width, this.height);
        rect(this.x, this.y + this.spacing * 2, this.width, this.height);
    };
    
    //if hamburger button is hit within the boundary, toggle SongSelectionDisplayed value (true/false)
    //this method is responsible for handling the button interaction, checking whether user's click is within the button's area
    this.hitCheck = function(x,y) {
        if (x > this.x && 
            x < this.x + this.width && 
            y > this.y && 
            y < this.y + this.height * 3 + this.spacing * 2) {
            this.SongSelectionDisplayed = !this.SongSelectionDisplayed;
            //if hamburger button is hit within the boundary, return true 
            return true;
        }
        //if not, return false
        return false;
    };
}
