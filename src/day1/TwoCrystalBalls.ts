// question: given 2 crystal balls that will break if dropped from high enough distance
// determine the exact spot in which it will break in the most optimised way
// note: array is sorted - all false up to some point and all true after that

// O(sqrt n)
// better option than using linear (O(n))
// binary would also return O(n) in this case

export default function two_crystal_balls(breaks: boolean[]): number {
    const jumpAmount = Math.floor(Math.sqrt(breaks.length));

    let i = jumpAmount;
    for (; i<breaks.length; i += jumpAmount){
        if (breaks[i]) { // breaks[i] is true if a ball dropped from floor i breaks
            break;
        }
    }
    i -= jumpAmount; // to go back to the last floor before one crystal ball breaks
    
    // then go up one floor at a time to see which floor the ball breaks
    for (let j=0; j<=jumpAmount && i<breaks.length; ++j, ++i) { 
    // <= instead of < to recheck the floor where the first ball broke    
        if (breaks[i]) {
            return i;
        }
    }
    return -1;
}