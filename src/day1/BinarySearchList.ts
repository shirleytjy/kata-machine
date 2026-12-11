// if we break it up into 10 parts then jump through the 10 to find the 1 part containing our value, then do a linear search
// O(10+1.1n) -> ignore constants -> O(n)
// OR
// we can keep halving the halves to find the part we need to search through
// n/2^k=1 (shows how many times you need to divide the array in half to reach a single element) -> n=2^k -> log2n =k
// runtime is O(log(n)) which means number of steps grows logarithmically with size of input array
// ^^^^ under the assumption that the array is SORTED, otherwise won't work

export default function bs_list(haystack: number[], needle: number): boolean {
    let high = haystack.length;
    let low = 0;
    do {
        const midpt = Math.floor(low + (high-low)/2);
        const value = haystack[midpt];

        if (value === needle) {
            return true;
        } else if (value > needle) {
            high = midpt;
        } else {
            low = midpt+1; // no need to look at the midpoint again; low is INCLUSIVE, high is EXCLUSIVE
        }
    } while (low<high);
    return false;
}