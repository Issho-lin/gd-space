/* eslint-disable no-param-reassign */
/*
 * @Author: linqibin
 * @Date: 2022-01-24 11:41:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-25 14:25:56
 * @Description: 随机生成颜色
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export default class Color {
  public static Rgba(alpha: number) {
    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)
    return `rgba(${r},${g},${b},${alpha})`
  }
  public static Hex() {
    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)
    return '#' + r.toString(16) + g.toString(16) + b.toString(16)
  }
  public static Hsla() {
    const angle = Math.floor(Math.random() * 360)
    return 'hsla(' + angle + ',100%,50%,1)'
  }
}

// 将十六进制颜色转换为 HSB
export function hexToHsb(_hex: string) {
  // 去除 # 符号（如果有）
  const hex = _hex.replace('#', '')

  // 将十六进制颜色转换为 RGB
  const r = parseInt(hex.substring(0, 2), 16) / 255
  const g = parseInt(hex.substring(2, 4), 16) / 255
  const b = parseInt(hex.substring(4, 6), 16) / 255

  // 找出最大值和最小值
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)

  // 计算亮度（brightness）
  const brightness = max

  // 计算饱和度（saturation）
  let saturation = 0
  if (max !== 0) {
    saturation = (max - min) / max
  }

  // 计算色调（hue）
  let hue = 0
  if (max === min) {
    hue = 0 // 无色
  } else {
    const delta = max - min
    if (max === r) {
      hue = (g - b) / delta
    } else if (max === g) {
      hue = 2 + (b - r) / delta
    } else {
      hue = 4 + (r - g) / delta
    }
    hue *= 60
    if (hue < 0) hue += 360
  }

  // 返回 HSB 对象
  return {
    hue: Math.round(hue),
    saturation: Math.round(saturation * 100),
    brightness: Math.round(brightness * 100),
  }
}

export function hexToRgb(hex: string) {
  if (hex.includes('rgba')) {
    const [r, g, b, a] = hex.replaceAll(/[rgba()]/g, '').split(',')
    return { r, g, b, a }
  }
  const r = parseInt(hex.substring(1, 3), 16)
  const g = parseInt(hex.substring(3, 5), 16)
  const b = parseInt(hex.substring(5, 7), 16)
  return { r, g, b, a: 1 }
}

export function rgbToHex(r: number, g: number, b: number) {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
}

export function rgbToHsl(r: number, g: number, b: number) {
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  ;(r /= 255), (g /= 255), (b /= 255)
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b)
  let h, s
  const l = (max + min) / 2
  if (max === min) {
    h = s = 0 // achromatic
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
      default:
        break
    }
    h /= 6
  }
  return { h, s, l }
}

export function hexToHsl(hex: string) {
  const { r, g, b } = hexToRgb(hex)
  return rgbToHsl(+r, +g, +b)
}

export function hslToRgb(h, s, l) {
  let r, g, b

  if (s === 0) {
    r = g = b = l // achromatic
  } else {
    const hue2rgb = function hue2rgb(p, q, t) {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1 / 6) return p + (q - p) * 6 * t
      if (t < 1 / 2) return q
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
      return p
    }

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1 / 3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1 / 3)
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255),
  }
}
