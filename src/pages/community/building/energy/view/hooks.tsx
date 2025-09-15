/*
 * @Author: liuyue
 * @Date: 2022-05-17 15:24:12
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-17 15:24:12
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

export function useMax(a: any[], b: any[], splitNumber: number) {
  if (a && b) {
    return Math.ceil(Math.max(...[Math.max(...a), Math.max(...b)]) / splitNumber) * splitNumber >=
      splitNumber
      ? Math.ceil(Math.max(...[Math.max(...a), Math.max(...b)]) / splitNumber) * splitNumber
      : splitNumber
  } else {
    return splitNumber
  }
}

export function useInterval(a: any[], b: any[], splitNumber: number) {
  if (a && b) {
    return Math.ceil(Math.max(...[Math.max(...a), Math.max(...b)]) / splitNumber) >= 1
      ? Math.ceil(Math.max(...[Math.max(...a), Math.max(...b)]) / splitNumber)
      : 1
  } else {
    return 1
  }
}
