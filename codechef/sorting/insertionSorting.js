class Sorting {
  constructor(array) {
    // Use the passed-in 'array' property directly for clarity
    this.array = array;
  }

  swap(i, j) {
    // Efficient in-place swap using destructuring assignment
    [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
  }

  insertionSort() {
    for (let i = 1; i < this.array.length; i++) {
      let current = this.array[i];
      let j = i - 1;

      // Shift elements while the current element is smaller than the previous
      while (j >= 0 && current < this.array[j]) {
        this.swap(i, j);
        i = j;
        j--;
      }

      // Insert the current element at its correct position
      this.array[i] = current;
    }
  }

  printArray() {
    console.log(this.array);
  }
}

const unsortedArray = [64, 25, 12, 22, 11];
const sorting = new Sorting(unsortedArray);

sorting.insertionSort();
sorting.printArray(); // Output: [11, 12, 22, 25, 64]
