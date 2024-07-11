function findTwoSum(arr, len, sum) {
  let hashed = {};

  for (let i = 0; i < len; i++) {
    let incompleteValue = sum - arr[i];

    if (hashed[incompleteValue] !== undefined) {
      return [hashed[incompleteValue], i];
    }

    hashed[arr[i]] = i;
  }

  return null;
}
const arr = [3, 4, 2];
console.log(findTwoSum(arr, 3, 6));
