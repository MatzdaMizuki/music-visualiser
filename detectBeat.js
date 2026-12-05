// Ref: Code provided in the lecture week 13
// 7.202 Extending the music visualiser: firework beats part 1
// 7.203 Extending the music visualiser: firework beats part 2

function DetectBeat(sampleBuffer, sum) {
    if(sampleBuffer.length === 60){
        var sampleSum = sampleBuffer.reduce((a, b) => a + b, 0);
        var sampleAverage = sampleSum / sampleBuffer.length;

        var varianceSum = sampleBuffer.reduce((a, b) => a + (b - sampleAverage), 0);
        var variance = varianceSum / sampleBuffer.length;

        var m = -0.15 / (25-200);
        var b = 1 + (m*200);
        var c = (m * variance) + b;

        if (sum > sampleAverage * c){
            return true;
        }

        sampleBuffer.splice(0,1);
        sampleBuffer.push(sum);
    } else {
        sampleBuffer.push(sum);
    }
    return false;
}
