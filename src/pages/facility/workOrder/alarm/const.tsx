/*
 * @Author: linqibin
 * @Date: 2023-06-28 08:53:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-22 15:49:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const WARNING_SOURCE_MAP = new Map([
  [1, '系统告警'],
  [2, '联动告警'],
])

export const statisticsData = [
  {
    value: '100',
    label: '全部',
  },
  {
    value: '100',
    label: '待处理',
  },
  {
    value: '100',
    label: '待审核',
  },
  {
    value: '100',
    label: '已办结',
  },
  {
    value: '100',
    label: '已关闭',
  },
]

export const _columns = [
  {
    key: '1',
    title: '所属项目',
  },
  {
    key: '2',
    title: '工单编号',
  },
  {
    key: '4',
    title: '工单内容',
  },
  {
    key: '5',
    title: '工单发起人',
  },
  {
    key: '6',
    title: '地址',
  },
  {
    key: '7',
    title: '工单来源',
  },
  {
    key: '8',
    title: '当前处理人',
  },
  {
    key: '10',
    title: '应收金额',
  },
  // {
  //     key: '11',
  //     title: '状态',
  // },
]
