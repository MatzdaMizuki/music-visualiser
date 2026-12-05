function PlayButton(sounds) {  
    // Indicates whether a song is currently being played.
    this.playing = false;

    // Holds the currently playing song. Its value is assigned from the songs array.
    this.SongSelectionDisplayed = false;

    // Resizes and repositions the play button depending on the device's screen size.
    this.onResize = function() {
        if (window.innerWidth <= mobileWidth) { 
            this.x = window.innerWidth / 2 - 15;
            this.y = window.innerHeight - 60;
            this.width = 30;
            this.height = 30;
        } else if (window.innerWidth <= tabletWidth) { 
            this.x = window.innerWidth / 2 - 12;
            this.y = window.innerHeight - 60;
            this.width = 25;
            this.height = 25;
        } else { // For larger screens (laptops, desktops)
            this.x = width / 2 - 10;
            this.y = height - 60;
            this.width = 20;
            this.height = 20;
        }
    };

    // Initially set the button dimensions and position
    this.onResize(); 

    // Draws the play/pause button. The button's appearance depends on the playing status.
    this.draw = function () {
        if (this.playing) {
            // Draw pause button (two rectangles)
            stroke("gray");
            strokeWeight(3);
            rect(this.x, this.y, this.width / 2 - 2, this.height);
            rect(this.x + (this.width / 2 + 2), this.y, this.width / 2 - 2, this.height);
        } else {
            // Draw play button (a triangle)
            stroke("gray");
            strokeWeight(3);
            triangle(this.x, this.y, this.x + this.width, this.y + this.height / 2, this.x, this.y + this.height);
        }
    };
    
    // Checks if the play button was clicked/tapped.
    this.hitCheck = function (x, y) {
        if (
            x > this.x &&
            x < this.x + this.width &&
            y > this.y &&
            y < this.y + this.height
        ) {
            // If a song is playing, stop it.
            if (currentPlayingSong) { 
                currentPlayingSong.stop();
            }
            // If a song from the sounds array is playing, stop all sounds.
            if (this.playing) {
                for (var i = 0; i < sounds.length; i++) {
                    sounds[i].stop();
                }
                // Update the playing status to indicate no song is playing.
                // This is necessary even if the song wasn't initiated from the play button.
                this.playing = false;
                // Reset the currently playing song.
                currentPlayingSong = null;
            } else {
                // If no song is playing, play the first song in the sounds array,
                // and update the currentPlayingSong and playing status accordingly.
                sounds[0].play();
                currentPlayingSong = sounds[0];
                this.playing = true;
            }
            return true;
        }
        return false;
    };
}
