// Local variables for uploading music & images //
// Variable for images
var img = {};
// Variable for the p5 sound object
var sounds = [];

// Variables for setup method //
// Global variable for controls and input
var controls = null;
// Store visualizations in a container
var vis = null;
// Variable for p5 fast Fourier transform
var fourier;
let amplitude;


// Global variables for SongButton class //
// Container for song that is currently playing. This is the sound object that has the status of playing=true.
var currentPlayingSong = null; 
// Container for each song button, it displays the song name.
var songButton;
// Container for an array of each songButton.
var buttons =[]; 

// Local variables used for window resize //
// Visualization that feeds into wave pattern.
var travelling_objects; 
// Button to play and pause the music
var playButton; 
// Button to change the visual forwardly
var forwardButton;
// Button to change the visual backwardly
var backButton;
let mobileWidth = 600;  
let tabletWidth = 1024; 
let namiPattern;
let noisePattern;
let fibonacciPattern;


function preload(){
    // Load music files and store in sounds array
    // Use setVolume function as some music volume was smaller than the other.
    // Create name argument so that we can use it in song button label.

    // Bach: Goldberg Variations, played by Kimiko Ishizaka (CC0 / public domain recording)
    var tracks = [['bach_aria', 'Aria'], ['bach_var05', 'Variation 5'], ['bach_var07', 'Variation 7'], ['bach_var16', 'Variation 16'], ['bach_var25', 'Variation 25']];
    sounds = tracks.map(function(t) {
        var snd = loadSound('assets/' + t[0] + '.mp3', function() { snd.setVolume(1); });
        snd.name = "J.S. Bach, K. Ishizaka: " + t[1];
        return snd;
    });

    // Upload various images.
    // Images for backgrounds
    img['bgNoise'] = loadImage('assets/cherry-blossom.jpg');
    img['bgWave'] = loadImage('assets/note-puzzle.jpg');


    // Page 1 - Spectrum page
    img['headphones'] = loadImage('assets/headphones-cut.png');
    
    // Page 2 - Fibonacci: cut-out kids travel across; Unsplash photos fill some of the big squares
    var kidNames = ['kid-cheer', 'kid-walk', 'kid-smile', 'kid-laugh', 'kid-bubbles', 'kid-peach', 'kid-bowtie', 'kid-paint', 'kid-hide', 'kid-bubble-blow'];
    img['kids'] = kidNames.map(function(n) { return loadImage('assets/kids/' + n + '.png'); });
    var photoNames = ['cherry-notes', 'gold-notes', 'sheet-music', 'record-shop', 'vinyl-spines', 'headphones', 'neon-notes', 'note-puzzle'];
    img['photos'] = photoNames.map(function(n) { return loadImage('assets/' + n + '.jpg'); });

    // Page 3 - petals (background photo only)
    img['bgNoise'] = loadImage('assets/cherry-blossom.jpg');

    // Page 4 for Needle background
    img['panelA'] = loadImage('assets/vinyl-spines.jpg');
    img['panelB'] = loadImage('assets/record-shop.jpg');
    img['panelD'] = loadImage('assets/cherry-notes.jpg');
    img['panelC'] = loadImage('assets/sheet-music.jpg');
}

function setup(){
    // Create a canvas, instantiate the FFT object, setup the background.
    createCanvas(windowWidth, windowHeight);
    fourier = new p5.FFT();
    amplitude = new p5.Amplitude();

    frameRate(60);
        bg = new Background();   
    background(0);
    namiPattern = new Nami();
    noisePattern = new NoisePattern();
    fibonacciPattern = new Fibonacci();


    // Create a new visualization container and add visualizations
    vis = new Visualisations(); 
    
    //vis.add(new Test_Canvas());
    vis.add(new Spectrum());
    vis.add(new Gui_Base());  
    vis.add(new NoisePattern());
    vis.add(new Needles());
    vis.add(new Circle_Wavepattern());
   
    playButton = new PlayButton(sounds);
    for (let i = 0; i < sounds.length; i++) {
        // I added playButton to control playButton state from SongButton
        buttons.push(new SongButton(sounds[i], i, playButton)); 
    }
    // I added vis and playButton to clarify controlAndInput refers to global variable not class PlayButton object
    controls = new ControlsAndInput(vis, sounds, buttons, playButton); 
}

function draw(){
    // Draw the selected visualization and the controls.
    //background(0);
    bg.draw(vis.selectedVisual.name);
    setGlobalAngleMode(vis.selectedVisual.name);
    vis.selectedVisual.draw();

    //vis.selectedVisual.draw(); 
    controls.draw();
}
// I wrote code for mouseClicked and touchStarted 
function mouseClicked(){
    // Call the 'mousePressed' method of the controls and check if any of the song buttons were clicked.
    controls.mousePressed(mouseX,mouseY);
    for (let button of buttons) {
        if (button.hitCheck(mouseX,mouseY)) {
            break;
        }
    }
}

function touchStarted() {
    // If there are any touches detected, get the coordinates of the first touch and call the 'mousePressed' function of the controls.
    // Also check if any of the song buttons were hit.
    if (touches.length > 0) {
        var touchX = touches[0].x;
        var touchY = touches[0].y;
        controls.mousePressed(touchX, touchY);
        for (let button of buttons) {
            if (button.hitCheck(touchX, touchY)) {
                break;
            }
        }
    }
}

function windowResized(){
    // When the window is resized, resize the canvas and call the 'onResize' method of the selected visualization if it has one.
    // Also resize students' images and adjust the position of the control buttons. Finally, resize all SongButton instances.
    resizeCanvas(windowWidth, windowHeight);
    if(vis.selectedVisual.hasOwnProperty('onResize')){
        vis.selectedVisual.onResize();
    }
    
    playButton.onResize();
    controls.forwardButton.onResize();
    controls.backButton.onResize();
    controls.hamburgerButton.onResize();
    for (let button of SongButton.instances) {
        button.onResize();
    }
    if (vis.selectedVisual.travelling_images) {
        vis.selectedVisual.travelling_images.onResize(width);
    }
}
