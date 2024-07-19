class Sorting {
  constructor(arr) {
    this.arr = arr;
  }

  swap(i, j) {
    [this.arr[i], this.arr[j]] = [this.arr[j], this.arr[i]];
  }

  selectionSort() {
    for (let i = 0; i < this.arr.length - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < this.arr.length; j++) {
        if (this.arr[j] < this.arr[minIdx]) {
          minIdx = j;
        }
      }
      this.swap(i, minIdx);
    }
  }

  printArray() {
    console.log(this.arr);
  }
}

const unsortedArray = [64, 25, 12, 22, 11];
const sorting = new Sorting(unsortedArray);

sorting.selectionSort();
sorting.printArray();
