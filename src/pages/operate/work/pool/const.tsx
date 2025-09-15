/*
 * @Author: liuyue
 * @Date: 2023-04-07 14:46:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-29 17:36:17
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { WORK_ORDER_SOURCE_MAP } from '@/pages/facility/workOrder/common/const'
import { WORK_LEVEL_MAP } from '../../const'

export const workOrderStatusOp = [
  { value: 0, label: '待处理' },
  { value: 2, label: '已处理' },
  { value: 1, label: '处理中' },
]

export const detailData = [
  {
    key: 1,
    field: 'TEXT',
    label: '事件名称',
    name: 'projectName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '时间',
    name: 'deviceName',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '设备名称',
    name: 'deviceId',
  },
  {
    key: 4,
    field: 'TEXT',
    label: 'MAC地址',
    name: 'position',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '事件图片',
    name: 'supplierName',
  },
]

export const _columns = [
  {
    key: 'projectName',
    title: '所属项目',
    ellipsis: true,
  },
  {
    key: 'workCode',
    title: '工单编号',
    ellipsis: true,
  },
  {
    key: 'typeName',
    title: '工单类型',
    ellipsis: true,
  },
  {
    key: 'workLevel',
    title: '工单等级',
    render: (v: number) => WORK_LEVEL_MAP.get(v),
  },
  {
    key: 'content',
    title: '工单内容',
    ellipsis: true,
  },
  {
    key: 'initiatorName',
    title: '工单发起人',
    ellipsis: true,
  },
  {
    key: 'address',
    title: '项目地址',
    ellipsis: true,
  },
  {
    key: 'source',
    title: '工单来源',
    ellipsis: true,
    render: (v: number) => WORK_ORDER_SOURCE_MAP.get(v),
  },
  {
    key: 'initiationTime',
    title: '发起时间',
    ellipsis: true,
  },
  // {
  //   key: 'workOrderStatusName',
  //   title: '状态',
  //   ellipsis: true,
  // },
]
