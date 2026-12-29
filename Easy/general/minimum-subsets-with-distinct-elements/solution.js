class Solution {
  minSubsets(arr) {
    if (arr.length === 0) return 0;

    arr.sort((a, b) => a - b);

    let maxBoxes = 1;
    let currentStreak = 1;

    for (let i = 1; i < arr.length; i++) {
      if (arr[i] === arr[i - 1]) {
        currentStreak++;
        if (currentStreak > maxBoxes) {
          maxBoxes = currentStreak;
        }
      } else {
        currentStreak = 1;
      }
    }

    return maxBoxes;
  }
}
