/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-21 17:49:06
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { generateMapToOptions } from '@/utils/tool'

/** 故障报警 */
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
/** 运行状态 */
export const RunStatusOpt = [
  {
    label: '运行',
    value: 1,
  },
  {
    label: '关闭',
    value: 0,
  },
  // {
  //   label: '告警',
  //   value: 2,
  // },
]

export const createColumns = (_columns: any[], _columns2: any[]) => {
  return [
    {
      key: 'projectName',
      title: '项目名称',
      ellipsis: true,
    },
    {
      key: 'deviceCode',
      title: '设备编号',
      ellipsis: true,
    },
    {
      key: 'deviceName',
      title: '设备名称',
      ellipsis: true,
    },
    {
      key: 'devTypeName',
      title: '设备类型',
      ellipsis: true,
    },
    {
      key: 'deviceIp',
      title: '设备IP',
      ellipsis: true,
    },
    {
      key: 'musicInfo',
      title: '音乐名称',
      ellipsis: true,
    },
    {
      key: 'serverMusicId',
      title: '音乐ID',
      ellipsis: true,
    },
    ..._columns,
    {
      key: 'runStatus',
      title: '运行状态',
      render: (v: number) => (v === 1 ? '运行' : '关闭'),
    },
    {
      key: 'deviceStatusDes',
      title: '设备状态',
      // render: (text: number) => <DeviceStatusSpan status={text} options={DeviceStatusOpt} />,
    },
    ..._columns2,
  ]
}

export const DSP_PLAY_MODEL_MAP = new Map([
  [1, '单曲播放'],
  [2, '单曲循环'],
  [3, '随机播放'],
  [4, '顺序播放'],
  [5, '列表循环'],
])

export const TY_PLAY_MODEL_MAP = new Map([
  [1, '循环'],
  [0, '不循环'],
])

export const BL_PLAY_MODEL_MAP = new Map([
  [1, '常规播放'],
  [2, '列表循环播放'],
  [3, '随机模式'],
])

export const DSP_PLAY_MODEL_OPTIONS = generateMapToOptions(DSP_PLAY_MODEL_MAP)
export const TY_PLAY_MODEL_OPTIONS = generateMapToOptions(TY_PLAY_MODEL_MAP)
export const BL_PLAY_MODEL_OPTIONS = generateMapToOptions(BL_PLAY_MODEL_MAP)

export enum PRODUCT_CODE_ENUM {
  DISHIPU = 'EVvDPZ3P0qOG',
  TIANYIN = 'jhoKrpVhlQnZ',
  BAOLUN = 'chXg5tdtOOAN',
}
