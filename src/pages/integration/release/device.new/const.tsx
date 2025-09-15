import { SubDevStatusSpan } from '../../common/status'

/*
 * @Author: linqibin
 * @Date: 2023-01-09 16:47:46
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-22 15:54:17
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const deviceOptions = [
  {
    value: 0,
    label: '未激活',
  },
  {
    value: 1,
    label: '在线',
  },
  {
    value: 2,
    label: '离线',
  },
  {
    value: 3,
    label: '故障',
  },
]

export const runStatusOptions = [
  {
    value: 1,
    label: '运行',
  },
  {
    value: 0,
    label: '关闭',
  },
]

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceCode',
    title: '设备编号',
  },
  {
    key: 'position',
    title: '发布区域',
    render: (_: string, record: any) => (record.buildingName ?? '') + (record.floorName ?? ''),
  },
  {
    key: 'mediaName',
    title: '媒体名称',
  },
  {
    key: 'typeName',
    title: '媒体分类',
  },
  {
    key: 'curVol',
    title: '音量',
  },
  {
    key: 'runStatusDes',
    title: '运行状态',
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    render: (value: number) => <SubDevStatusSpan status={value} opt={deviceOptions} />,
  },
]
