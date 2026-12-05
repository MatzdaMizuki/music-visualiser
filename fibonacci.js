/* This code is primarily based on the book:
"Generative Art with Math" by Tatsuki Toyama

Link to code zip folder: 
https://gihyo.jp/book/2019/978-4-297-10463-4/support

Chapter 3 Fibonacci - code folder 'RecurDiv'
*/
// The only change is assining music element to the key variables provided by the souce code.

/* num (indicrectly influeced by the bass energy in music)
The larger the value of num, the more intricate and detailed the pattern will be.
The primary driver for how many Fibonacci numbers the code is generating and consequently how many rectangles will be drawn, 
*/
/* thr (indicretly influenced by the mid-range energy in music)
 thr sets a limit on how detailed the pattern can become by controlling the number of recursion. 
The visualization become more intricate with greater energy and simpler with lesser energy. 
*/

function Fibonacci() {
  // Object name
  this.name = "fibonacci";

  // Initialize variables
  this.num = 11;
  this.thr = 4;
  this.fibo = [0, 1];
  this.SGN = [1, 1, -1, -1];

  // Array of different green RGB values
  this.colors = [
    [240, 240, 240, 0.8], // Pastel Cloud White
    [204, 255, 204, 0.8], // Very Pale Green
    [255, 182, 193, 0.8], // Rosy Dawn Red
    [173, 216, 230, 0.8], // Ocean at Dawn Blue
    [255, 253, 208, 0.8]  // Morning Sun Yellow
];


  this.generateFibo = function(ind) {
    this.fibo = [0, 1];
    for (let i = 1; i < ind; i++) {
      this.fibo.push(this.fibo[i - 1] + this.fibo[i]);
    }
    this.fibo.reverse();
  }

  // Method to divide the square
  this.divSquare = function(xPos, yPos, ind, itr, sgnX, sgnY) {
    // for loop to run for num-ind times, this.num is the number of rectangles to draw
    for (let i = 0; i < this.num - ind; i++) {
      // The variable 'lng0' is assigned the value of the Fibonacci sequence at the index i + ind + 1
      let lng0 = this.fibo[i + ind + 1];
      let lng1 = this.fibo[i + ind];
      // Cycle through the SGN array [-1,1,-1,1] to alternate the direction of the rectangles' placement.
      // This effectively rotates the dirction by a quarter turn (90 deegrees) for each iteration 
      // alternating sequence of 1 and -1 helps in drawing the spiral in the right sequence (right, upleft, down, repeat)
      let newSgnX = sgnX * this.SGN[i % 4];
      let newSgnY = sgnY * this.SGN[(i + 1) % 4];
      // call colRect function that actually draws a rectangle at the position xPos and yPos 
      // with length new SgnX * lng0
      this.colRect(xPos, yPos, newSgnX * lng0, newSgnY * lng1, ind + i + 1);
      xPos += newSgnX * lng0;
      yPos += newSgnY * lng1;
      // If the number of iterations is less than the threshold, it calls 
      // 'divRect' function to draw further rectangles.
      if (itr < this.thr) {
        this.divRect(xPos, yPos, i + ind + 1, itr + 1, -newSgnX, -newSgnY);
      }
    }
  }

  // Method to divide the rectangle
  // Similar to divSquare, the difference is 'divSquare' calculates the lengths of
  // rectangles by usinglng0 and lng1 - two successive Fibonacci numbers, while divRect uses only one Fibonacci number 'lng'
  this.divRect = function(xPos, yPos, ind, itr, sgnX, sgnY) {
    for (let i = 0; i < this.num - ind; i++) {
      let lng = this.fibo[i + ind];
      let newSgnX = sgnX * this.SGN[(i + 1) % 4];
      let newSgnY = sgnY * this.SGN[i % 4];
      this.colRect(xPos, yPos, newSgnX * lng, newSgnY * lng, ind + i);
      xPos += newSgnX * lng;
      yPos += newSgnY * lng;
      if (itr < this.thr) {
        this.divSquare(xPos, yPos, ind + i, itr + 1, -newSgnX, -newSgnY);
      }
    }
  }
// The function to add randomness to the base color
  this.randomizeColor = function(baseColor, variation) {
    return baseColor.slice(0,3).map(channel => {  // Using slice to avoid affecting alpha value
        let randomFactor = (Math.random() * variation * 2 - variation);
        let newChannelValue = channel + randomFactor;
        return Math.min(255, Math.max(0, newChannelValue));
    });
  }

  // Method to color the rectangle
  this.colRect = function(xPos, yPos, wd, ht, ind) {
  let scalar = width / this.fibo[0];
    

    // Select the color based on the index (modulo length of colors array)
    let color = this.colors[ind % this.colors.length];

    fill(color[0], color[1], color[2]);
    // Set the stroke color to the very light, highly saturated blue
    stroke(148, 153, 194);

    rect(scalar * xPos, scalar * yPos, scalar * wd, scalar * ht);
  }
  // Method to handle canvas resizing
this.onResize = function() {
  this.generateFibo(this.num);
};

  // Method to draw
  this.draw = function() {
    // This is the code I wrote//
    fourier.analyze();
    var bass = fourier.getEnergy("bass");
    var mid = fourier.getEnergy("mid");

    this.num = map(bass, 0, 255, 1, 20);
    this.thr = map(mid, 0, 255, 1, 10);

    this.generateFibo(this.num);
    this.divSquare(0, 0, 0, 0, 1, 1);
  }
}
