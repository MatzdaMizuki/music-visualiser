// Source: "Designing Math" by Masahiko Koga
// Chapter 5 Trigonometry, code: Ch5-3, Ch5-4
// Link to code: https://furukatics.com/dm/dl/
// This is WIP file, to see visual, please activate setup method in sketch.js (line 116-124)

function Star () {
    this.name = "star"; 
    this.draw = function() {
    // Create a pattern of circles
    background(200);
    fill(color(0, 102, 102)); 
    for(let i=0; i<360; i+=3){
        let angle = radians(i);  // Convert degree to radians
        // calculation of 'r'
        let radius1 = 100*sin(angle*6) + 400;
        let baseRadius = 20;
        let radius2 = baseRadius*(sin(angle*8)) + baseRadius;
        let x = radius1*cos(angle) + width/2;
        let y = radius1*sin(angle) + height/2;
        // Don't fill the circle (only draw the outline)
        noFill();
        // Draw a circle. Note: p5.js uses diameter instead of radius
        circle(x, y, radius2*2);
      }
    }
}


    
  