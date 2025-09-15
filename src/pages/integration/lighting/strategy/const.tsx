/*
 * @Author: linqibin
 * @Date: 2023-01-09 16:30:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 17:30:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'strategyName',
    title: '策略名称',
    ellipsis: true,
  },
  {
    key: 'controlNum',
    title: '编组控制数量',
  },
  {
    key: 'remark',
    title: '备注',
    ellipsis: true,
  },
]

export const DateOptions = [
  {
    label: '周一到周日',
    value: 'week',
  },
  {
    label: '自定义日期',
    value: 'custom',
  },
]

export const Weekdays = [
  {
    value: 1,
    label: '周一',
  },
  {
    value: 2,
    label: '周二',
  },
  {
    value: 3,
    label: '周三',
  },
  {
    value: 4,
    label: '周四',
  },
  {
    value: 5,
    label: '周五',
  },
  {
    value: 6,
    label: '周六',
  },
  {
    value: 7,
    label: '周日',
  },
]

export const ActionOptions = [
  {
    value: 1,
    label: '开启',
  },
  {
    value: 0,
    label: '关闭',
  },
]

export const dataSource = [
  {
    id: 1,
    name: '冬季模式',
    count: 9,
    remark: '冬季模式',
  },
]
