// Program to find the largest and smallest element in an array.

let arr = [10, 1001, 799, 3, 1000];

let largest = arr[0];
let smallest = arr[0];

for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
        largest = arr[i];
    }

    if (arr[i] < smallest) {
        smallest = arr[i];
    }
}

console.log("Largest number is: " + largest);
console.log("Smallest number is: " + smallest);
