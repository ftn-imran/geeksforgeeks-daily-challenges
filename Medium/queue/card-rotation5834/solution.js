class Solution {
  rotation(n) {
    let size = 1;
    while (size < n) {
      size = size * 2;
    }

    let emptyCount = new Int32Array(2 * size);
    for (let i = 0; i < n; i++) {
      emptyCount[size + i] = 1;
    }
    for (let i = size - 1; i >= 1; i--) {
      emptyCount[i] = emptyCount[i * 2] + emptyCount[i * 2 + 1];
    }

    let result = new Array(n);
    let position = 0;

    for (let card = 1; card <= n; card++) {
      let cardsLeft = n - card + 1;
      position = (position + card) % cardsLeft;

      let node = 1;
      let skip = position;
      while (node < size) {
        emptyCount[node]--;
        let leftChild = node * 2;
        if (skip < emptyCount[leftChild]) {
          node = leftChild;
        } else {
          skip = skip - emptyCount[leftChild];
          node = leftChild + 1;
        }
      }

      emptyCount[node] = 0;
      let chair = node - size;
      result[chair] = card;
    }

    return result;
  }
}
