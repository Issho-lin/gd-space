/*
 * @Author: linqibin
 * @Date: 2022-04-26 19:05:56
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-27 10:48:24
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'

const times = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
  'twenty',
  'twentyone',
  'twentytwo',
  'twentythree',
]

const _columns = times.map((item, index) => {
  return {
    key: item,
    title: `${index}`.padStart(2, '0') + ':00',
  }
})
export const columns = [
  {
    key: 'createTime',
    title: '日期',
    width: 100,
    fixed: true,
  },
  ..._columns,
]

export const buildTreeData: any = (
  data: any[],
  paramName?: string,
  level = 1,
  isLast = false,
  className = '',
) => {
  return data?.map((item, index) => {
    if (item.paramName) {
      // eslint-disable-next-line no-param-reassign
      paramName = item.paramName
    }
    const key = item.paramId
      ? `param-${item.paramId}`
      : item.deviceTypeId
      ? `type-${item.deviceTypeId}`
      : item.dataItemId
      ? `${item.deviceId}-${item.dataItemId}`
      : item.deviceId

    const _className = isLast ? `last-group-${level}` : ''

    return {
      title: item.paramName || item.deviceTypeName || item.dataItemName || item.deviceName,
      value: key,
      key,
      dataRef: {
        paramName,
        deviceId: item.deviceId,
        deviceName: item.deviceName,
        dataItemId: item.dataItemId,
        dataItemName: item.dataItemName,
      },
      children:
        buildTreeData(
          item.subclassList?.length
            ? item.subclassList
            : item.childPlatformDevice?.length > 0
            ? item.childPlatformDevice
            : item.list,
          paramName,
          level + 1,
          index === data.length - 1 && level !== 1,
          _className,
        ) || null,
      isLeaf: !!item.dataItemId,
      icon: item.paramId ? (
        <Icon name="document" size={16} />
      ) : item.deviceTypeId ? (
        <Icon name="pump" size={16} />
      ) : null,
      projectId: item.projectId,
      className: className
        ? `${className}-child ${_className} level-${level}`
        : `${_className} level-${level}`,
    }
  })
}
