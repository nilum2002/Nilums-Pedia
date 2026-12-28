---
title: "Selection Sort"
summary: "“Selection sort” is a comparison-based algorithm. The sorting process is going like this."
tags:
  - selection-sort-algorithm
  - sorting-alogrithms
  - computer-science
updatedDate: 2025-02-08
mediumUrl: "https://medium.com/@sachithyanilum/selection-sort-2d7b9baf46af"
references:
  - id: medium-original
    title: "Original article on Medium"
    url: "https://medium.com/@sachithyanilum/selection-sort-2d7b9baf46af"
    kind: other
draft: false
---

“Selection sort” is a comparison-based algorithm. The sorting process is going like this.

By selecting small or largest value of the array and swap it with the first element of the array. This process continues until the array is sorted.

- First, we find the smallest element of the array and swap it with the very first element in the array. (The smallest element is at the correct position).
- After that, we find the smallest among rest of the array (The second smallest). Then we swap it with the second element.
- We keep doing that, until we get all elements moved to correct position in the array.

Go and check the demonstration of the Selection sort here — [Sorting (Bubble, Selection, Insertion, Merge, Quick, Counting, Radix) — VisuAlgo](https://visualgo.net/en/sorting)

**Time complexities:**

For best case — O(N**2)

For average case — O(N**2)

For worst case — O(N**2)

```
#include
#include

using namespace std;

void selection_sort(vector arr){
    
    for (int i = 0; i  arr = {20, 10, 5, 2, 1, 100, 32};
    selection_sort(arr);
    
    
}
```
