// Play / pause button (centre of the Apple-style control dock).
function PlayButton(sounds) {
    this.playing = false;
    this.SongSelectionDisplayed = false;

    // x, y, width, height describe the tap area; the glyph is drawn in its centre.
    this.onResize = function() {
        this.width = 56;
        this.height = 56;
        this.x = width / 2 - this.width / 2;
        this.y = height - 56 - 26;
    };
    this.onResize();

    this.draw = function () {
        this.onResize();
        var cx = this.x + this.width / 2, cy = this.y + this.height / 2;
        push();
        noStroke();
        fill(255, 255, 255, 235);
        ellipse(cx, cy, 50, 50);
        if (this.playing) { uiPauseGlyph(cx, cy, 24, '#1c1c1e'); }
        else { uiPlayGlyph(cx, cy, 24, '#1c1c1e'); }
        pop();
    };

    this.hitCheck = function (x, y) {
        if (x > this.x && x < this.x + this.width && y > this.y && y < this.y + this.height) {
            if (currentPlayingSong) { currentPlayingSong.stop(); }
            if (this.playing) {
                for (var i = 0; i < sounds.length; i++) { sounds[i].stop(); }
                this.playing = false;
                currentPlayingSong = null;
            } else {
                sounds[0].play();
                currentPlayingSong = sounds[0];
                this.playing = true;
            }
            return true;
        }
        return false;
    };
}
