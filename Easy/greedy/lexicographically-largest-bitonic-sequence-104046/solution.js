class Solution {
  bitonicArray(n, l, r) {
    const diff = r - l;
    if (n < 3 || n > 2 * diff + 1) return [-1];

    const res = new Array(n);
    let peak = n - 1 - diff;
    if (peak < 1) peak = 1;

    let val = r - peak;
    for (let i = 0; i <= peak; i++) {
      res[i] = val++;
    }

    val = r - 1;
    for (let i = peak + 1; i < n; i++) {
      res[i] = val--;
    }

    return res;
  }
}
