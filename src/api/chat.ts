/*
 * @Author: linqibin
 * @Date: 2023-03-28 18:29:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-29 15:19:14
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const dispatchSendChatMsg = async () => {
  return await new Promise((resolve) => {
    // fetch(`http://45.32.54.19:9090/chat?msg=${params.msg}`, {
    //   headers: {
    //     'content-type': 'text/plain;charset=UTF-8',
    //   },
    // })
    //   .then((res) => res.text())
    //   .then((data) => resolve(data))
    setTimeout(() => {
      resolve(`
归并排序是一种分治算法，它的基本思想是将一个大问题分解成许多个小问题，分别解决小问题，再将小问题的解合并起来得到大问题的解。

具体来说，归并排序的步骤如下：

1. 将待排序数组分成两个子数组，直到每个子数组只有一个元素。
2. 将相邻的子数组合并成一个有序数组，直到合并成一个完整的有序数组。

归并排序的时间复杂度是O(nlogn)，是一种稳定的排序算法。

以下是用JavaScript和Java实现归并排序的代码：

JavaScript：

${'```'}
function mergeSort(arr) {
  if (arr.length < 2) {
    return arr;
  }
  const middle = Math.floor(arr.length / 2);
  const left = arr.slice(0, middle);
  const right = arr.slice(middle);
  return merge(mergeSort(left), mergeSort(right));
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  return result.concat(i < left.length ? left.slice(i) : right.slice(j));
}

const arr = [5, 3, 6, 8, 1, 9, 2, 7];
console.log(mergeSort(arr)); // [1, 2, 3, 5, 6, 7, 8, 9]
${'```'}

Java：

${'```'}
public class MergeSort {
  public static void main(String[] args) {
    int[] arr = {5, 3, 6, 8, 1, 9, 2, 7};
    mergeSort(arr, 0, arr.length - 1);
    for (int i : arr) {
      System.out.print(i + " ");
    }
  }

  public static void mergeSort(int[] arr, int left, int right) {
    if (left < right) {
      int middle = (left + right) / 2;
      mergeSort(arr, left, middle);
      mergeSort(arr, middle + 1, right);
      merge(arr, left, middle, right);
    }
  }

  public static void merge(int[] arr, int left, int middle, int right) {
    int[] temp = new int[right - left + 1];
    int i = left, j = middle + 1, k = 0;
    while (i <= middle && j <= right) {
      if (arr[i] < arr[j]) {
        temp[k++] = arr[i++];
      } else {
        temp[k++] = arr[j++];
      }
    }
    while (i <= middle) {
      temp[k++] = arr[i++];
    }
    while (j <= right) {
      temp[k++] = arr[j++];
    }
    for (int l = 0; l < temp.length; l++) {
      arr[left + l] = temp[l];
    }
  }
}
${'```'}

      `)
    }, 2000)
  })
}
