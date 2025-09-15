/*
 * @Author: linqibin
 * @Date: 2025-05-19 09:30:11
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-10 15:03:21
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { PreviewImg } from '@components'

export const _columns = [
  { key: 'projectName', title: '项目名称' },
  { key: 'carNumber', title: '车牌号' },
  { key: 'carType', title: '车辆类型' },
  { key: 'entryTime', title: '进场时间' },
  { key: 'carTemperature', title: '车辆温度', render: () => '--' },
  { key: 'measureTime', title: '测量时间' },
  { key: 'exitTime', title: '出场时间' },
  { key: 'entryPicUrl', title: '进场图像', render: (v: string) => <PreviewImg src={v} /> },
  { key: 'exitPicUrl', title: '出场图像', render: (v: string) => <PreviewImg src={v} /> },
]

export const detailColumns = [
  { key: 'carTemperature', title: '车辆温度' },
  { key: 'measureTime', title: '测量时间' },
  { key: 'carNumber', title: '车牌号' },
]
