
// Created class to display messages inside the circle wave pattern (generic text in the public demo)
// The entier code from this file is written by me.
function Messages () {
 
    // Messages to display
    let messages = [
        ['Hello,', 'Let the music', 'draw something', 'beautiful today.', 'Every beat becomes', 'a ripple of colour,', 'every note', 'a little spark.'],

        ['Turn it up,', 'close your eyes,', 'and watch', 'the sound dance.', 'Patterns rise and fall', 'with the rhythm,', 'just for you.'],

        ['Music is the shorthand', 'of emotion,', 'and these patterns', 'are its picture.', 'Listen with your eyes,', 'see with your ears,', 'and enjoy the show.'],

        ['Thank you for listening.', 'Pick a song from the menu,', 'press play,', 'and use the arrows', 'to travel between pages.', 'Have fun!']
    ];

    this.draw = function() {
        // Switching the displayed message every 5 seconds from a selection of 4 messages.
        //var currentTextIndex = Math.floor(millis() / 5000 % 5); 
        let currentTextIndex = Math.floor(millis() / 5000 % messages.length); 
        let texts = messages[currentTextIndex];
        
        // Adjusting the total height of the space text message based on the device's window size. 
        let totalHeight; 
        let mobileHeight = 150;  
        let tabletHeight = 200; 
        let laptopHeight = 430; 

        if (window.innerWidth <= mobileWidth) {
        totalHeight = mobileHeight; // smaller total height for mobile devices
        } else if (window.innerWidth <= tabletWidth) {
        totalHeight = tabletHeight; // slightly larger total height for tablets
        } else {
        totalHeight = laptopHeight; // default total height for laptop/desktop
        }

        // Adjusting line spacing depending on the length of the message.
        let lineSpacing;
        if (texts.length > 1) {
        lineSpacing = totalHeight / (texts.length - 1);
        } else {
        lineSpacing = totalHeight;
        }

        let fontSize;

        if (window.innerWidth <= mobileWidth) {
        fontSize = 12; // smaller font size for mobile devices
        } else if (window.innerWidth <= tabletWidth) {
        fontSize = 16; // slightly larger font size for tablets
        } else {
        fontSize = 20; // default font size for laptop/desktop
        }

        // Changing text color based on whether the index is even or odd.
        textAlign(CENTER, CENTER);
        noStroke();
        fill(255);
        drawingContext.shadowColor = 'rgba(0,0,0,0.7)';
        drawingContext.shadowBlur = 14;
        uiText(fontSize + 6, true);

        for (let i = 0; i < texts.length; i++) {
        text(texts[i], 0, -totalHeight/2 + i * lineSpacing);
        }
    }
}
