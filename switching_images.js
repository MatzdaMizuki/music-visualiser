// This is my original code to display images that changes according to the duration.

function Switching_Images(MemoryImages) {
  var displayDuration = 2000; // time for each image in milliseconds
  var currentIndex = 0;
  var margin = 100; // margin size in pixels
    
  this.draw = function() {
    // Calculate the current index based on time
    currentIndex = floor(millis() / displayDuration);
    // Use the modulo operator to cycle back to the start once we exceed the array length
    currentIndex = currentIndex % MemoryImages.length;  
    // Get the current image
    var currentImage = MemoryImages[currentIndex];
    // Calculate the dimensions and position to maintain the original aspect ratio with margins
    var canvasWidthWithMargin = width - 2 * margin;
    var canvasHeightWithMargin = height - 2 * margin;
    var canvasRatio = canvasWidthWithMargin / canvasHeightWithMargin;
    var imageRatio = currentImage.width / currentImage.height;
    var imageWidth, imageHeight, imageX, imageY;
      
    if (canvasRatio > imageRatio) {
      // Fit the image height to the canvas height and adjust the width accordingly
      imageHeight = canvasHeightWithMargin;
      imageWidth = imageHeight * imageRatio;
      imageX = margin + (canvasWidthWithMargin - imageWidth) / 2;
      imageY = margin;
      } else {
      // Fit the image width to the canvas width and adjust the height accordingly
      imageWidth = canvasWidthWithMargin;
      imageHeight = imageWidth / imageRatio;
      imageX = margin;
      imageY = margin + (canvasHeightWithMargin - imageHeight) / 2;
      }      
      // Display the current image at the calculated position and dimensions
      image(currentImage, imageX, imageY, imageWidth, imageHeight);    
    }
}
