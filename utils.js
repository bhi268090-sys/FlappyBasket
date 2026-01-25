function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function randRange(min, max) {
    return min + Math.random() * (max - min);
}

function randInt(min, max) {
    return Math.floor(randRange(min, max + 1));
}
