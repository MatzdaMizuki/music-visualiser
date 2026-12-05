// This code is written by me
class SongButton {
    //static instances array holds a reference to every instance of the SongButton class.
    //The reason for using it is it will perform the same for eash song button (I installed 2 songs) 
    //Ref1: https://www.w3schools.com/js/js_class_static.asp
    //Ref2 (Japanese): https://tcd-theme.com/2021/09/javascript-class-staticmethod.html
    static instances = [];

    //constructor method to initialize properties and assign values. 
    //https://www.w3schools.com/jsref/jsref_constructor_class.asp
    constructor(sound, index, playButton) {
        //index is for the songs, uploaded 2 songs.
        this.index = index;
        //name is the song title to be displayed in song button.
        this.name = sound.name;
        //container for the song that is selected by user and played
        this.sound = sound;
        // Save reference to playButton, to be used in hitCheck method.
        this.playButton = playButton;
        //push property values to instances when SongButton class is called.
        SongButton.instances.push(this);

        //status if song buttons are displayed or not
        this.visible = true;
        this.onResize();
    }
    //Decide the position and size of each song bbotton depends on the device window size.
    //To display song buttons vertically, defining y position based on song index.
    onResize(){
        var w = Math.min(380, window.innerWidth - 40);
        this.width = w;
        this.height = 64;
        this.x = window.innerWidth - w - 20;
        this.y = 74 + this.index * 72;
    }

    setVisibility(visible) {
        this.visible = visible;
    }
    //show() method checks if the variable visible value is true, and if so, display the song buttons.
    //Ref: https://p5js.org/reference/#/p5.Element/show
    show() {
        this.onResize();
        if (!this.visible) { return; }
        var isPlaying = currentPlayingSong === this.sound && this.playButton.playing;
        uiGlass(this.x, this.y, this.width, this.height, 16, 205);
        push();
        // Album-art tile
        var t = 44, tx = this.x + 10, ty = this.y + 10;
        var g = drawingContext.createLinearGradient(tx, ty, tx + t, ty + t);
        g.addColorStop(0, this.index % 2 ? '#0A84FF' : '#FF375F');
        g.addColorStop(1, this.index % 2 ? '#BF5AF2' : '#FF9F0A');
        drawingContext.fillStyle = g;
        noStroke();
        rect(tx, ty, t, t, 9);
        fill(255);
        uiText(22, true);
        textAlign(CENTER, CENTER);
        text('\u266A', tx + t / 2, ty + t / 2 + 1);
        // Titles
        textAlign(LEFT, BASELINE);
        var parts = this.name.split(': ');
        fill(255);
        uiText(16, true);
        text(parts.length > 1 ? parts[1].charAt(0).toUpperCase() + parts[1].slice(1) : this.name, this.x + 66, this.y + 30);
        fill(255, 255, 255, 150);
        uiText(13, false);
        text(parts.length > 1 ? parts[0] : 'Song', this.x + 66, this.y + 49);
        // Equaliser bars when this song is playing
        if (isPlaying) {
            fill('#FF375F');
            for (var i = 0; i < 3; i++) {
                var h = 8 + 14 * abs(sin(frameCount * 0.12 + i * 1.7));
                rect(this.x + this.width - 36 + i * 7, this.y + this.height / 2 + 11 - h, 4, h, 2);
            }
        }
        pop();
    }
    hitCheck(x,y) {
        
        if (x > this.x &&
            x < this.x + this.width &&
            y > this.y &&
            y < this.y + this.height) {
            //if any song is playing when a song button is hit, it stops currently playing song 
                if (currentPlayingSong && currentPlayingSong.isPlaying()) {
                    currentPlayingSong.stop();
                }
            //Ref: https://p5js.org/reference/#/p5.MediaElement/play
            //It plays the song that user clicked on song button.
            this.sound.play(); 

            //update status of global variable currentPlayingSong
            currentPlayingSong = this.sound; 

            //save status of playButton in song button class
            this.playButton.playing = true; 
            //calling static instances on SongButton class itself.
            for (let button of SongButton.instances) {
                button.setVisibility(false);
            }
            //it returns true if song button is hit within the boundary.
            return true;
        }
        //it returns false if song button was not hit within the boundary.
        return false;
    }
}
