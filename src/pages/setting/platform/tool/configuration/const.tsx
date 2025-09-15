/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-28 15:58:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import SubDevStatusSpan from '@/components/status/sub'
import { PreviewImg, SubDevStatus } from '@components'

export const DeviceStatusOpt = [
  {
    label: '未激活',
    value: 0,
  },
  {
    label: '在线',
    value: 1,
  },
  {
    label: '离线',
    value: 2,
  },
  {
    label: '故障',
    value: 3,
  },
]

export const _columns = [
  {
    key: 'name',
    title: '组态名称',
    ellipsis: true,
  },
  // {
  //   key: 'projectName',
  //   title: '项目名称',
  //   ellipsis: true,
  // },
  {
    key: 'templateName',
    title: '数据模板',
    ellipsis: true,
  },
  {
    key: 'thumb',
    title: '封面',
    ellipsis: true,
    render: (v: string, record: any) => {
      return <PreviewImg src={record.baseFileUrl + v} />
    },
  },
  {
    key: 'remark',
    title: '备注',
    ellipsis: true,
  },
]

export const deviceColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备id',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    ellipsis: true,
    render: (text: number) => <SubDevStatusSpan status={text} opt={DeviceStatusOpt} />,
  },
]

export const devColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceMac',
    title: 'MAC地址',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
  },
  {
    key: 'productName',
    title: '产品名称',
    ellipsis: true,
  },
  {
    key: 'projectName',
    title: '所属项目',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '在线情况',
    render: (status: number) => <SubDevStatus status={status} />,
  },
]

export const buildTreeData: any = (data: any[], level = 1, isLast = false, className = '') => {
  return data?.map((item, index) => {
    const _className = isLast ? `last-group-${level}` : ''
    return {
      ...item,
      key: item.dataId,
      title: item.dataName,
      children:
        buildTreeData(
          item.child,
          level + 1,
          index === data.length - 1 && level !== 1,
          _className,
        ) || null,
      isLeaf: !item.child?.length,
      level,
      className: className
        ? `${className}-child ${_className} level-${level}`
        : `${_className} level-${level}`,
    }
  })
}
