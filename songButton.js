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
        if (window.innerWidth <= mobileWidth) { 
            this.x = window.innerWidth - 250;
            this.y = 50 + (this.index * 40);
            this.width = 200;
            this.height = 30;
            this.textSize = 12;
        } else if (window.innerWidth <= tabletWidth) { 
            this.x = window.innerWidth - 350;
            this.y = 50 + (this.index * 50);
            this.width = 300;
            this.height = 40;
            this.textSize = 16; 
        } else { // Laptop and Desktop
            this.x = window.innerWidth - 450;
            this.y = 50 + (this.index * 50);
            this.width = 400;
            this.height = 50;
            this.textSize = 20;
        }
    }

    setVisibility(visible) {
        this.visible = visible;
    }
    //show() method checks if the variable visible value is true, and if so, display the song buttons.
    //Ref: https://p5js.org/reference/#/p5.Element/show
    show() {
        //before showing song buttons, call the onResize method
        this.onResize(); 

        if (this.visible) {

            fill(255, 255, 255, 127); 
            rect(this.x, this.y, this.width, this.height);
            fill(0);
            
            textSize(this.textSize);
            textFont('Helvetica');             
            text(this.name, this.x + 5, this.y + this.height - 5);
        }
    }
    //it checks if each of the song button is clicked / touched.
    hitCheck(x,y) {
        console.log('SongButton hitCheck'); //check if hitCheck() is called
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
