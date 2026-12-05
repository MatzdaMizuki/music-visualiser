// This code is inspired by tutorial hosted by a tutor in mid July 
// to change background  that is usually set across campus on sketch.js
// I applied the same idea on angle mode.

function setGlobalAngleMode(visName) {
    if (visName === 'needles' || visName === 'nami') {
        angleMode(RADIANS);
    } else {
        angleMode(DEGREES);
    }
}
