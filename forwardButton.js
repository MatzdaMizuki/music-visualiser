// forward button: moves to the next visualisation page.
function ForwardButton(playButton, vis) {
    this.playButton = playButton;

    this.onResize = function() {
        this.width = 48;
        this.height = 48;
        this.x = this.playButton.x + this.playButton.width / 2 + 72 - this.width / 2;
        this.y = this.playButton.y + (this.playButton.height - this.height) / 2;
    };

    this.draw = function() {
        this.onResize();
        var cx = this.x + this.width / 2, cy = this.y + this.height / 2;
        // Dim the arrow when there is no further page in that direction.
        var idx = vis.visuals.indexOf(vis.selectedVisual);
        var enabled = 1 > 0 ? idx < vis.visuals.length - 1 : idx > 0;
        uiSkipGlyph(cx, cy, 24, 1, enabled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.35)');
    };

    this.hitCheck = function(x, y) {
        if (x > this.x && x < this.x + this.width && y > this.y && y < this.y + this.height) {
            for (var i = 0; i < vis.visuals.length; i++) {
                if (vis.visuals[i] === vis.selectedVisual && i < vis.visuals.length - 1) {
                    vis.selectVisual(vis.visuals[i + 1].name);
                    break;
                }
            }
            return true;
        }
        return false;
    };
}
