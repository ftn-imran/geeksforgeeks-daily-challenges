class Solution {
  minDeques(arr) {
    const n = arr.length;
    const order = new Array(n);
    for (let i = 0; i < n; i++) {
      order[i] = i;
    }
    order.sort((a, b) => arr[a] - arr[b]);

    let deques = 1;
    let goingUp = false;

    for (let i = 1; i < n; i++) {
      if (order[i] > order[i - 1]) {
        goingUp = true;
      } else if (goingUp) {
        deques++;
        goingUp = false;
      }
    }

    return deques;
  }
}
