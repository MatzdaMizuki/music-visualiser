// REF: 'manage_cow' from the lecture week 1
// 1.206 Object orientation in practice, part 1
// The originality is the use of image in array, instead of same object.
// In addition, I added onResize function following the method from Needle.

function Travelling_Images(canvasWidth) {
    var friendsImages = [ 
        img['travelA'],
        img['travelB'],
        img['travelC'],
        img['travelD']
    ];

    var imagePos = 0;
    this.movementSpeed = 1.5; 
    var trembleAmount = 5;

    this.friends_gui = [];
    for (var i = 0; i < 1000; i++) {
        var size;
        if (canvasWidth > 1024) size = 500;
        else if (canvasWidth <= 1024 && canvasWidth > 768) size = 400;
        else size = 300;

        var imageRatio = friendsImages[i % friendsImages.length].height / friendsImages[i % friendsImages.length].width;

        this.friends_gui.push({
            image: friendsImages[i % friendsImages.length],
            // Set the initial horizontal position of images.
            // Do not forget to adjust corresponding code in Resize function!
            x: (0.25 + i * 0.5) * size, 
            size: size,
            width: size,
            height: size * imageRatio // maintain aspect ratio
        });
    }

    this.draw = function () {
        imagePos -= this.movementSpeed;

        for (var i = 0; i < this.friends_gui.length; i++) {
            var s_img = this.friends_gui[i].image;
            var s_x = this.friends_gui[i].x + imagePos;
            var s_y = height * 0.5 + map(sin(frameCount * 0.05), -1, 1, -trembleAmount, trembleAmount);
            image(s_img, s_x, s_y, this.friends_gui[i].width, this.friends_gui[i].height);
        }
    };
// This is the code I wrote - changing the size of image according to the canvas size.
    this.onResize = function(newCanvasWidth) {
        for (var i = 0; i < this.friends_gui.length; i++) {
            var size;
            if (newCanvasWidth > 1024) size = 500;
            else if (newCanvasWidth <= 1024 && newCanvasWidth > 768) size = 400;
            else size = 300;

            var imageRatio = this.friends_gui[i].image.height / this.friends_gui[i].image.width;

            this.friends_gui[i].size = size;
            this.friends_gui[i].width = size;
            this.friends_gui[i].height = size * imageRatio; // maintain aspect ratio
            // Adjust the space between images when window size changed.
            this.friends_gui[i].x = i * size * 1.5; 
        }
    };
}

