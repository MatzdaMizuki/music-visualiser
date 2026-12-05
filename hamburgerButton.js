// Round "list" button (top right) that opens the song list, like Apple Music's queue button.
function HamburgerButton() {
    this.SongSelectionDisplayed = false;

    this.onResize = function() {
        this.width = 44;
        this.height = 44;
        this.x = window.innerWidth - this.width - 20;
        this.y = 18;
    };
    this.onResize();

    this.draw = function() {
        this.onResize();
        var cx = this.x + this.width / 2, cy = this.y + this.height / 2;
        push();
        drawingContext.shadowColor = 'rgba(0,0,0,0.35)';
        drawingContext.shadowBlur = 18;
        drawingContext.shadowOffsetY = 6;
        noStroke();
        fill(this.SongSelectionDisplayed ? color(255, 255, 255, 235) : color(30, 30, 36, 175));
        stroke(255, 255, 255, 40);
        ellipse(cx, cy, this.width, this.width);
        pop();
        uiListGlyph(cx, cy, 22, this.SongSelectionDisplayed ? '#1c1c1e' : '#fff');
    };

    this.hitCheck = function(x, y) {
        if (x > this.x && x < this.x + this.width && y > this.y && y < this.y + this.height) {
            this.SongSelectionDisplayed = !this.SongSelectionDisplayed;
            return true;
        }
        return false;
    };
}
