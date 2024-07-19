/*
Example 1:
Input: N = 6, array[] = {13,46,24,52,20,9}
Output: 9,13,20,24,46,52
Explanation: After sorting the array is: 9, 13, 20, 24, 46, 52

Example 2:
Input: N=5, array[] = {5,4,3,2,1}
Output: 1,2,3,4,5
Explanation: After sorting the array is: 1, 2, 3, 4, 5

*/

class ArrayClass {
  constructor(array) {
    this.array = array;
  }
}

class Sorting {
  #privateMethod() {
    return "hello";
  }
  BubbleSortingFunc(arr) {
    const arrayObj = new ArrayClass(arr);
    const array = arrayObj.array;

    for (let i = 0; i < array.length; i++) {
      for (let j = i + 1; j < array.length; j++) {
        if (array[j] < array[i]) {
          let swap;

          swap = array[j];
          array[j] = array[i];
          array[i] = swap;
        }
      }
    }
    console.log("array", array);

    return array;
  }
}

const sort = new Sorting();

// sort.BubbleSortingFunc([13, 46, 24, 52, 20, 9]);
// sort.BubbleSortingFunc([5, 4, 3, 2, 1]);
