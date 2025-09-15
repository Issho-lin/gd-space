/*
 * @Author: linqibin
 * @Date: 2023-05-29 18:13:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 12:07:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
// import Cookies from 'js-cookie'
import Cache from './cache'
import { AES } from './crypto'
import shuffle from 'lodash/shuffle'

/**
 * 获取登录凭证
 * @returns
 */
export const getAuthorization = () => {
  const token = Cache.get('access_token')
  if (!token) {
    return
  }
  return {
    token,
    auth: `${AES.decrypt(token)}`,
    Authorization: token ? { Authorization: `Bearer ${AES.decrypt(token)}` } : {},
  }
}

// 生成uuid
export const getUUID = (length = 32) => {
  const s: string[] = []
  const hexDigits = '0123456789abcdef'
  for (let i = 0; i < length + 4; i++) {
    s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1)
  }
  s[14] = '4'
  s[19] = hexDigits.substr((+s[19] & 0x3) | 0x8, 1)
  s[8] = s[13] = s[18] = s[23] = ''

  const uuid = s.join('')
  return uuid
}

// 生成随机序列
export const getRandomCode = (length: number) => {
  if (length <= 0) {
    return ''
  }
  const chars = new Array(62).fill(0).map((_item, index) => {
    if (index < 10) {
      return `${index}`
    }
    if (index < 36) {
      return String.fromCharCode(index + 65 - 10)
    }
    return String.fromCharCode(index + 97 - 36)
  })
  const arr = shuffle(chars)
  let code = ''
  for (let i = 0; i < length; i++) {
    const j = parseInt(`${Math.random() * 61}`, 10)
    code += arr[j]
  }
  return code
}

// 随机生成指定长度的值为特定范围内的数字的数组
export const randomNumArr = (min: number, max: number, count: number) => {
  const arr: number[] = []
  for (let i = 0; i < count; i++) {
    arr.push(Math.floor(Math.random() * (max - min + 1)) + min)
  }
  return arr
}

/**
 * 将map转成 options下拉选择列表
 * @param map
 * @returns
 */
export const generateMapToOptions = (map: Map<string | number, string>) => {
  return [...map.entries()].map(([value, label]) => ({ value, label }))
}

/**
 * 将对象转成 options 下拉选择列表
 * @param obj
 * @returns
 */
export const generateObjToOptions = (obj: Record<string, string>) => {
  return Object.entries(obj).map(([value, label]) => ({ value: `${value}`, label }))
}

/**
 * 判断是否是json字符串
 * @param str
 * @returns
 */
export const isJSON = (str: string) => {
  if (typeof str === 'string') {
    try {
      const obj = JSON.parse(str)
      if (typeof obj === 'object' && obj) {
        return true
      } else {
        return false
      }
    } catch (e) {
      console.log('error：' + str + '!!!' + e)
      return false
    }
  }
}

/**
 *
 * @param path @/assets/img
 * @returns
 */
const images = import.meta.glob('/src/assets/img/**', { eager: true })
export const requireImage = (path: string) => {
  // return new URL(path.replace('@', '..'), import.meta.url).href
  // @ts-ignore
  return images[path.replace('@', '/src')]?.default
}
