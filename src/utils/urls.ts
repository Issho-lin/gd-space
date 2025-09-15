/*
 * @Author: linqibin
 * @Date: 2022-07-28 14:15:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-10-26 16:35:41
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

// 获取地址上的所有参数转换为对象
// export const getURLParameters: (url: string) => any = (url = window.location.href) => {
//   const params = url.match(/([^?=&]+)(=([^(&|#)]*))/g)
//   if (params === null) {
//     return {}
//   } else {
//     return params.reduce((a, v) => {
//       a[v.slice(0, v.indexOf('='))] = v.slice(v.indexOf('=') + 1)
//       return a
//     }, {})
//   }
// }
export const getURLParameters: (url?: string) => any = (search = window.location.search) => {
  const paramsMap = new URLSearchParams(search)
  const params = {}
  for (const [key, value] of paramsMap.entries()) {
    params[key] = value
  }
  return params
}
