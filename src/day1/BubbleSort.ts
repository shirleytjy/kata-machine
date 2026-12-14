// one iteration will send the largest number in the array all the way to the last position of the array
// running time is O(n^2)

export default function bubble_sort(arr: number[]): void {
    for (let i=0; i<arr.length; ++i) {
        for (let j=0; j<arr.length-1-i; ++j){ 
            // "-i" because after pass i, the last i items are already in their final spots so inner loop does not need to check them again
            if (arr[j] > arr[j+1]) {
                const temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}