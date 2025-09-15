/*
 * @Author: linqibin
 * @Date: 2022-03-15 10:29:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-17 11:00:44
 * @Description: 数组相关
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

export function arrayMoveMutable(array: any[], fromIndex: number, toIndex: number) {
  const startIndex = fromIndex < 0 ? array.length + fromIndex : fromIndex
  if (startIndex >= 0 && startIndex < array.length) {
    const endIndex = toIndex < 0 ? array.length + toIndex : toIndex
    const [item] = array.splice(fromIndex, 1)
    array.splice(endIndex, 0, item)
  }
}

export function arrayMoveImmutable(array: any[], fromIndex: number, toIndex: number) {
  const _array = [...array]
  arrayMoveMutable(_array, fromIndex, toIndex)
  return _array
}

// 去重
export function arrUnique(arr: any[], key?: string) {
  if (key) {
    // 对象数组
    const map = new Map()
    arr?.forEach((item) => {
      map.set(item[key], item)
    })
    return [...map.values()]
  }
  // 普通数组
  return [...new Set(arr)]
}

export default class SuperArray extends Array {
  getSum() {
    return this.reduce((prev, cur) => prev + cur, 0)
  }
  average() {
    return this.getSum() / this.length
  }
  getMax() {
    return Math.max(...this)
  }
  getMin() {
    return Math.min(...this)
  }
  unique() {
    return [...new Set(this)]
  }
  moveImmutable(from: number, to: number) {
    const _array = [...this]
    arrayMoveMutable(_array, from, to)
    return _array
  }
}

export function compareArrays(arr1: any[], arr2: any[]) {
  if (arr1.length !== arr2.length) {
    return true // 数组长度不相等，肯定有变化
  }

  // 先创建一个副本数组，用于标记元素是否已被匹配
  const arr2Copy = [...arr2]

  for (let i = 0; i < arr1.length; i++) {
    const element1 = arr1[i]
    let foundMatch = false

    for (let j = 0; j < arr2Copy.length; j++) {
      const element2 = arr2Copy[j]

      if (deepCompare(element1, element2)) {
        foundMatch = true
        arr2Copy.splice(j, 1) // 匹配到元素后，从副本数组中移除

        break
      }
    }

    if (!foundMatch) {
      return true // 无法找到匹配的元素，数组有变化
    }
  }

  return false // 数组每个元素都相等，没有变化
}

export function deepCompare(obj1: any, obj2: any) {
  const type1 = typeof obj1
  const type2 = typeof obj2

  if (type1 !== type2) {
    return false // 类型不相等，不相等
  }

  if (type1 !== 'object') {
    return obj1 === obj2 // 基本数据类型，直接比较值
  }

  const keys1 = Object.keys(obj1)
  const keys2 = Object.keys(obj2)

  if (keys1.length !== keys2.length) {
    return false // 对象键的数量不相等，不相等
  }

  for (let i = 0; i < keys1.length; i++) {
    const key = keys1[i]
    const prop1 = obj1[key]
    const prop2 = obj2[key]

    const areEqual = deepCompare(prop1, prop2)

    if (!areEqual) {
      return false // 发现不相等的属性，不相等
    }
  }

  return true // 对象每个属性都相等，相等
}

// // 示例用法
// const arr1 = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
// const arr2 = [{ id: 2, name: 'Bob' }, { id: 1, name: 'Alice' }];

// const hasChanged = compareArrays(arr1, arr2);
// console.log(hasChanged); // 输出 false，表示数组没有变化，忽略元素位置的变动
