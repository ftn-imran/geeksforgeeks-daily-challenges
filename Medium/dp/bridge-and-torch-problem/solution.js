class Solution {
  minTime(times) {
    times.sort((a, b) => a - b);
    let n = times.length;
    let total = 0;

    while (n > 3) {
      const option1 = 2 * times[0] + times[n - 2] + times[n - 1];
      const option2 = times[0] + 2 * times[1] + times[n - 1];
      total += option1 < option2 ? option1 : option2;
      n -= 2;
    }

    if (n === 3) {
      total += times[0] + times[1] + times[2];
    } else if (n === 2) {
      total += times[1];
    } else if (n === 1) {
      total += times[0];
    }

    return total;
  }
}
