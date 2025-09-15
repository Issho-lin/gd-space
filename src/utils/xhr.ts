/*
 * @Author: linqibin
 * @Date: 2022-07-05 09:59:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 09:02:56
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
// import host from '@/api/host'
import { getAuthorization } from './tool'

type P = {
  url: string
  method?: 'get' | 'post'
  data?: any
  onprogress?: (e: any) => any
  headers?: any
  requestList?: XMLHttpRequest[]
  token?: any
}

export function request({
  url,
  method = 'post',
  data,
  onprogress = (e: any) => e,
  headers = {},
  requestList,
  token = getAuthorization()?.Authorization,
}: P) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.upload.onprogress = onprogress
    xhr.open(method, url)
    const allHeader = {
      ...token,
      ...headers,
    }
    Object.keys(allHeader).forEach((key) => xhr.setRequestHeader(key, allHeader[key]))

    xhr.send(data)
    xhr.onreadystatechange = (e) => {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          // @ts-ignore
          const { response } = e.target

          if (!response) {
            reject(new Error('服务出错了...'))
            return
          }
          const res = JSON.parse(response)
          console.log('response', res)
          if (res.code === 200 || res.Code !== undefined) {
            resolve(res)
            return
          }
          reject(new Error('服务出错了...'))
        } else if (xhr.status === 500) {
          reject(new Error('报错了...'))
        }
      }
    }
    requestList?.push(xhr)
  })
}
