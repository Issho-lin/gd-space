/*
 * @Author: linqibin
 * @Date: 2023-01-09 16:40:59
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-17 09:10:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { CarportStatusSpan } from './status'

export const CarportStatusOpt = [
  {
    value: 0,
    label: '无车',
  },
  {
    value: 1,
    label: '有车',
  },
  {
    value: 2,
    label: '探测器不通',
  },
]

export const CarportTypeOpt = [
  {
    value: 1,
    label: '固定车位',
  },
  {
    value: 2,
    label: '临时车位',
  },
]

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'parkName',
    title: '车场名称',
  },
  // {
  //   key: 'projectArea',
  //   title: '所在区域',
  // },
  {
    key: 'parkingPlaceCode',
    title: '车位号',
  },
  // {
  //   key: 'isChargingPileName',
  //   title: '充电桩车位',
  // },
  {
    key: 'parkingPlaceStatus',
    title: '车位状态',
    render: (status: number) => {
      return <CarportStatusSpan value={status} />
    },
  },
]
