class Solution {
  subarrayRanges(arr) {
    const n = arr.length;
    const stack = new Int32Array(n);
    let ans = 0;
    let top = -1;

    for (let i = 0; i < n; i++) {
      const v = arr[i];
      while (top !== -1 && arr[stack[top]] <= v) {
        const mid = stack[top--];
        const left = top === -1 ? -1 : stack[top];
        ans += arr[mid] * (mid - left) * (i - mid);
      }
      stack[++top] = i;
    }
    while (top !== -1) {
      const mid = stack[top--];
      const left = top === -1 ? -1 : stack[top];
      ans += arr[mid] * (mid - left) * (n - mid);
    }

    for (let i = 0; i < n; i++) {
      const v = arr[i];
      while (top !== -1 && arr[stack[top]] >= v) {
        const mid = stack[top--];
        const left = top === -1 ? -1 : stack[top];
        ans -= arr[mid] * (mid - left) * (i - mid);
      }
      stack[++top] = i;
    }
    while (top !== -1) {
      const mid = stack[top--];
      const left = top === -1 ? -1 : stack[top];
      ans -= arr[mid] * (mid - left) * (n - mid);
    }

    return ans;
  }
}
