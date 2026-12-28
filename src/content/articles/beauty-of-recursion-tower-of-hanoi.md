---
title: "Beauty of Recursion - “Tower of Hanoi “"
summary: "In CSE, “Recursion” is a well-known method for problem solving. In recursion, Function calls it’s self with a smaller version of the original problem...."
tags:
  - Medium
updatedDate: 2025-12-23
mediumUrl: "https://medium.com/@sachithyanilum/beauty-of-recursion-tower-of-hanoi-e6564e78d26e"
references:
  - id: medium-original
    title: "Original article on Medium"
    url: "https://medium.com/@sachithyanilum/beauty-of-recursion-tower-of-hanoi-e6564e78d26e"
    kind: other
draft: false
---

In CSE, “Recursion” is a well-known method for problem solving. In recursion, Function calls it’s self with a smaller version of the original problem. (Dream in a Dream).

Think of it as a process of breaking down a problem into smaller pieces until you reach a point that’s simple enough to solve directly.

In computer science students, “Tower of Hanoi” is a famous recursive algorithm. In this, I will talk about both recursive and iterative algorithms.

Think there are 3 disks on each other by descending order of the radius from bottom to top. All of these disks are on the A — rod. We want to pass all disks to C- rod using another rod, which is auxiliary, B.

![01](https://cdn-images-1.medium.com/max/828/1*EFGwLrAxddeEhzkp_bx-kQ.png)
*01*

Firstly, I send the first disk (which is the smallest), from rod-A to rod-C

![02](https://cdn-images-1.medium.com/max/1024/1*59ZQfUXEC2p9fRnUeR48Dw.png)
*02*

Now, we use the auxiliary rod for green disk.

![03](https://cdn-images-1.medium.com/max/1024/1*9nnuVcLQxorXXP4Ml4hotQ.png)
*03*

Now again remember the order. Now I put pink disk to rod-B. (Think if you put pink into rod-A, you will be in trouble …!)

![04](https://cdn-images-1.medium.com/max/931/1*zhn4NLwVIGa2gz_C91EEmg.png)
*04*

Afterwards put blue disk into rod-C and after pink disk into rod-A.

![05](https://cdn-images-1.medium.com/max/869/1*JvY6o3quOapxsx9a2IpvdQ.png)
*05*

Now put green disk and pink disk to rod-c respectively.

![06](https://cdn-images-1.medium.com/max/693/1*W6-aPletOpWdJiC7QAWMYA.png)
*06*

By analyzing all above cases, we can understand the base case for recursive case.

```
// Online C++ Compiler - Build, Compile and Run your C++ programs online in your favorite browser

#include

using namespace std;

void tower_of_hanoi(int n, char from_rod, char to_rod, char aux_rod ){
    
    /* 
    rods
    have all disks assending order
    A - from rod
    C - to rod
    B- auxilary rod 
    n  = 3 
    first we use auxilary rod for smallest disk 
    A -----------> C 
    secondly we use rod B for other disk
    A -----------> B 
    C -----------> B
    A -----------> C 
    B -----------> A 
    B -----------> C 
    A -----------> C 
    */
    if (n== 0){
        return ;
    }
    tower_of_hanoi(n-1, from_rod, aux_rod, to_rod);
    cout " << to_rod << endl;
    
    tower_of_hanoi(n-1, aux_rod, to_rod, from_rod);
    
}

int main()
{   tower_of_hanoi(3, 'A', 'C', 'B' );
    
    return 0;
    
}
```

Recursion tree for tower of Hanoi.

![Article illustration](https://cdn-images-1.medium.com/max/1024/1*FWnxJTpU1Cv0A4MdQoBqDw.png)
