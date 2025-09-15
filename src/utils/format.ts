/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 15:34:36
 * @Description: 格式化相关公共方法
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import type { ResOrgType, ResMenuType } from '@/api/common'
// import type { RegionListType } from '@/api/setting/platform/type'

// 大数值转为带文字单位
const getDigit = (integer: number) => {
  if (integer > 0) {
    return integer.toString().length - 1
  }
  return -1
}
const addWan = (integer: number, num: number, mutiple: number, decimalDigit: number) => {
  const digit = getDigit(integer)
  if (digit > 3) {
    let remainder = digit % 8
    if (remainder >= 5) {
      // 十万、百万、千万统一按单位万记数
      remainder = 4
    }
    return (
      Number(
        Math.round(num / Math.pow(10, remainder + mutiple - decimalDigit)) /
          Math.pow(10, decimalDigit),
      ).toLocaleString() + '万'
    )
  }
  return Number(
    Math.round(num / Math.pow(10, mutiple - decimalDigit)) / Math.pow(10, decimalDigit),
  ).toLocaleString()
}

export const largeNumWithUnit = (num: number, decimalDigit = 2) => {
  const integer = Math.floor(num)
  const digit = getDigit(integer)
  const unit: string[] = []
  if (digit > 3) {
    const multiple = Math.floor(digit / 8)
    if (multiple >= 1) {
      const tmp = Math.round(integer / Math.pow(10, 8 * multiple))
      unit.push(addWan(tmp, num, 8 * multiple, decimalDigit))
      for (let i = 0; i < multiple; i++) {
        unit.push('亿')
      }
      return unit.join('')
    } else {
      return addWan(integer, num, 0, decimalDigit)
    }
  } else {
    return Number(num).toLocaleString()
  }
}

// 手机号加密，默认保留前三后四
export const encryptionTel = (tel: string, front = 3, after = 4) => {
  if (!tel) {
    return ''
  }
  if (tel === '--') {
    return tel
  }
  const length = tel.length - front - after
  const stars = new Array(length > 0 ? length : tel.length).fill('*').join('')
  const reg = new RegExp('^(\\d{' + front + '})\\d{' + length + '}(\\d+)')
  return tel.replace(reg, '$1' + stars + '$2')
}

// json格式化
export const JsonFormat = (json: string) => {
  try {
    return JSON.stringify(JSON.parse(json), null, 4)
  } catch (error) {
    return json
  }
}

// 机构树
export const buildOrgTree: any = (data: ResOrgType[]) => {
  return data?.map((item) => ({
    title: item.orgName,
    value: item.orgId,
    key: item.orgId,
    orgId: item.orgId,
    orgType: item.orgType,
    children: buildOrgTree(item.children),
    isLeaf: !item.children?.length,
  }))
}

// 菜单树
export const buildMenuTree: any = (data: ResMenuType[], name = '', id = '') => {
  return data?.map((item) => {
    const grandName = `${name}${name ? '/' : ''}${item.parentName}`
    const grandId = `${id}${id ? '/' : ''}${item.parentId}`
    return {
      ...item,
      title: item.resName,
      value: item.resId,
      key: item.resId,
      isLeaf: !item.children?.length,
      grandName,
      grandId,
      children: buildMenuTree(item.children, grandName, grandId),
    }
  })
}

// 行政区划树
export function buildRegionTree(nodes: any[], status?: number) {
  if (!Array.isArray(nodes) || nodes.length === 0) {
    return null
  }
  let child, parent
  const len = nodes.length
  const tops: any[] = []
  if (len === 1) {
    return nodes[0]
  }
  for (let i = 0; i < len; i++) {
    child = nodes[i]
    if (!child.parentId) {
      if (typeof status !== 'number' || child.status === status) {
        tops.push(child)
      }
      continue
    }
    for (let j = 0; j < len; j++) {
      parent = nodes[j]
      if (parent.id === child.parentId) {
        if (typeof status === 'number' && child.status !== status) {
          continue
        }
        if (!parent.children) {
          parent.children = []
        }
        parent.children.push(child)
        parent.isLeaf = false
        break
      }
    }
  }
  return tops
}

export const buildTreeOffspringMap = (treeData: any) => {
  const data: any = {}
  function loops(list: any[], parent?: any) {
    return (list || []).map(({ children, value, title }) => {
      const node: any = (data[value] = {
        parent,
        value,
        title,
      })
      node.children = loops(children, node)
      return node
    })
  }
  loops(treeData)
  return data
}

export const reconcileFirstMenu = (data: any) => {
  // @ts-ignore
  let item: ResMenuType = {}
  function loop(res: any) {
    if (!res) {
      return
    }
    if (res.resUrl) {
      item = res
      return
    }
    if (Array.isArray(res.children) && res.children.length > 0) {
      loop(res.children[0])
    }
  }
  loop(data)
  return item
}

export const reconcileMenuWithUrl = (data: ResMenuType[], url: string) => {
  let menu: ResMenuType = {
    resId: '',
    resName: '',
    resType: '',
    resUrl: '',
    sort: 0,
    parentId: 0,
    resCode: '',
    parentName: '',
    grandId: '',
    grandName: '',
  }
  function loop(res: ResMenuType[]) {
    for (const item of res) {
      if (item.resUrl === url) {
        menu = item
        break
      }
      if (Array.isArray(item.children) && item.children.length > 0) {
        loop(item.children)
      }
    }
  }
  loop(data)
  return menu
}

export const objectTrim = (object?: Record<string, any>) => {
  try {
    if (typeof object === 'object' && object !== null) {
      Object.keys(object).forEach((key) => {
        if (typeof object[key] === 'string') {
          object[key] = object[key].trim()
        }
      })
    }
  } catch (err) {}
  return object
}

export const formatSeconds = (seconds: number) => {
  const h = parseInt(`${seconds / 3600}`, 10)
  const minute = parseInt(`${(seconds / 60) % 60}`, 10)
  const second = Math.ceil(seconds % 60)

  const hours = h < 10 ? '0' + h : h
  const formatSecond = second > 59 ? 59 : second
  return `${+hours > 0 ? `${hours}:` : ''}${minute < 10 ? '0' + minute : minute}:${
    formatSecond < 10 ? '0' + formatSecond : formatSecond
  }`
}
