import dayjs from 'dayjs'

/**
 * 随机生成车牌号码
 * @param type 车牌类型：1-普通蓝牌，2-新能源车牌，不传则随机
 * @returns 随机生成的车牌号码
 */
export function generateRandomLicensePlate(type?: 1 | 2): string {
  // 省份简称
  const provinces = [
    '京',
    '津',
    '冀',
    '晋',
    '蒙',
    '辽',
    '吉',
    '黑',
    '沪',
    '苏',
    '浙',
    '皖',
    '闽',
    '赣',
    '鲁',
    '豫',
    '鄂',
    '湘',
    '粤',
    '桂',
    '琼',
    '渝',
    '川',
    '贵',
    '云',
    '藏',
    '陕',
    '甘',
    '青',
    '宁',
    '新',
  ]

  // 字母部分（排除I和O，避免与数字混淆）
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ'

  // 数字和字母组合
  const alphanumeric = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ'

  // 随机选择省份
  const province = provinces[Math.floor(Math.random() * provinces.length)]

  // 随机选择第二位字母
  const secondChar = letters[Math.floor(Math.random() * letters.length)]

  // 如果未指定类型，随机选择
  const plateType = type || (Math.random() > 0.8 ? 2 : 1)

  if (plateType === 1) {
    // 普通蓝牌：省+字母+5位字母或数字
    let result = province + secondChar
    for (let i = 0; i < 5; i++) {
      result += alphanumeric[Math.floor(Math.random() * alphanumeric.length)]
    }
    return result
  } else {
    // 新能源车牌：省+字母+D/F+5位字母或数字
    // 新能源车牌第三位是D或F
    const thirdChar = Math.random() > 0.5 ? 'D' : 'F'
    let result = province + secondChar + thirdChar

    // 新能源车牌后面是5位
    for (let i = 0; i < 5; i++) {
      result += alphanumeric[Math.floor(Math.random() * alphanumeric.length)]
    }
    return result
  }
}

/**
 * 批量生成随机车牌号
 * @param count 需要生成的数量
 * @param type 车牌类型：1-普通蓝牌，2-新能源车牌，不传则随机
 * @returns 车牌号数组
 */
export function generateRandomLicensePlates(count: number, type?: 1 | 2): string[] {
  const plates: string[] = []
  for (let i = 0; i < count; i++) {
    plates.push(generateRandomLicensePlate(type))
  }
  return plates
}

/**
 * 生成随机时间，范围为最近3小时内
 * @param format 是否格式化时间，默认为true
 * @param formatStr 格式化字符串，默认为'YYYY-MM-DD HH:mm:ss'
 * @returns 格式化后的时间字符串或Date对象
 */
export function generateRandomTimeWithin24Hours(
  format: boolean = true,
  formatStr: string = 'YYYY-MM-DD HH:mm:ss',
): string | Date {
  // 获取当前时间
  const now = new Date()

  // 计算3小时前的时间
  const threeHoursAgo = new Date(now.getTime() - 3 * 60 * 60 * 1000)

  // 计算从3小时前到现在的毫秒数
  const millisecondsInRange = now.getTime() - threeHoursAgo.getTime()

  // 生成一个0到3小时范围内的随机毫秒数
  const randomMilliseconds = Math.floor(Math.random() * millisecondsInRange)

  // 计算随机时间（3小时前加上随机毫秒数）
  const randomTime = new Date(threeHoursAgo.getTime() + randomMilliseconds)

  // 如果需要格式化，返回格式化后的字符串
  if (format) {
    try {
      // 尝试使用dayjs格式化
      return dayjs(randomTime).format(formatStr)
    } catch (e) {
      // 如果dayjs不可用，使用原生方法格式化（简化版）
      const year = randomTime.getFullYear()
      const month = String(randomTime.getMonth() + 1).padStart(2, '0')
      const day = String(randomTime.getDate()).padStart(2, '0')
      const hours = String(randomTime.getHours()).padStart(2, '0')
      const minutes = String(randomTime.getMinutes()).padStart(2, '0')
      const seconds = String(randomTime.getSeconds()).padStart(2, '0')

      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
    }
  }

  // 如果不需要格式化，返回Date对象
  return randomTime
}

/**
 * 生成随机的车辆温度
 * @param min 最小温度，默认为20
 * @param max 最大温度，默认为40
 * @returns 随机温度值（保留1位小数）
 */
export function generateRandomTemperature(min: number = 20, max: number = 40): number {
  const randomTemp = min + Math.random() * (max - min)
  return parseFloat(randomTemp.toFixed(1))
}
