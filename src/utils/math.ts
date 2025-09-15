/*
 * @Author: linqibin
 * @Date: 2022-07-11 10:37:57
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-11 10:41:54
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const getLcm = (...arr: number[]) => {
  let minCom = arr[0] // 当前最小公倍数
  let divisor = 1 // 最小公约数
  for (let i = 1; i < arr.length; i++) {
    let j = 2
    let prev = minCom
    let after = arr[i]

    let flag = false // 表示是否找到两个数的公约数
    // 判断要求公倍数的两个数是否能被对方整除，如果当前最小公倍数能被第i个数整除，则这两个数之间的最小公倍数仍为当前最小公倍数
    // 如果当前最小公倍数能整除第i个数，则这两个数之间的最小公倍数为第i个数
    // 如果不想都不能被对方整除，则进行常规最小公倍数查找
    if (prev % after !== 0 && after % prev !== 0) {
      while (j < prev && j < after) {
        if (prev % j === 0 && after % j === 0) {
          flag = true // 当找到至少有一个公约数时，标记一下找到了

          divisor *= j
          prev = parseInt(`${prev / j}`, 10)
          after = parseInt(`${after / j}`, 10)
          j = 1
        }
        j++
      }

      if (flag) {
        // 当存在最大公约数时，当前的最小公倍数*第i个数除以最大公约数之后的数
        minCom *= parseInt(`${arr[i] / divisor}`, 10)
      } else {
        // 当不存在最大公约数时，当前的最小公倍数直接乘以第i个数
        minCom *= arr[i]
      }
    } else if (after % prev === 0) {
      minCom = after
    }
  }
  return minCom
}
