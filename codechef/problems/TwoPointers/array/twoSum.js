function findTwoSum(arr, len, sum) {
  let i = 0;
  let j = len - 1;

  let hashedArray = arr.map((value, idx) => ({
    value,
    idx,
  }));

  let array = hashedArray.sort((a, b) => a.value - b.value);

  while (i < j) {
    if (array[i].value + array[j].value === sum) {
      console.log(
        array[i],
        [array[i].idx, array[j].idx],
        "+",
        array[j],
        " = ",
        array[i] + array[j]
      );

      return true;
    } else if (array[i] + array[j] < sum) {
      console.log("not equal to", sum, array[i], array[j]);

      i++;
    } else {
      j--;
    }
  }
}

let arr = [3, 2, 4];

const result = findTwoSum(arr, arr.length, 6);

console.log(result);
