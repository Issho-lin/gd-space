/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-22 14:39:33
 * @Description: 本地缓存
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
const PREFIX = 'cache_'

export default class Cache {
  public static set(k: string, v: string | Record<string, any>, __PREFIX__?: string) {
    const value = typeof v === 'string' ? v : JSON.stringify(v)
    localStorage.setItem((__PREFIX__ ?? PREFIX) + k, value)
  }
  public static get(k: string, __PREFIX__?: string) {
    const value = localStorage.getItem((__PREFIX__ ?? PREFIX) + k)
    if (!value) {
      return null
    }
    if (!isNaN(Number(value))) {
      return value
    }
    try {
      return JSON.parse(value)
    } catch (err) {
      return value
    }
  }
  public static remove(k: string, __PREFIX__?: string) {
    localStorage.removeItem((__PREFIX__ ?? PREFIX) + k)
  }
  public static clear(regExp?: RegExp) {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX) && k !== `${PREFIX}pass` && (!regExp || regExp.test(k)))
      .forEach((k) => localStorage.removeItem(k))
  }
}
