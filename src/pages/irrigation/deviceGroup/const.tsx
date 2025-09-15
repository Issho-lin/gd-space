/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-03 17:02:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'groupName',
    title: '分组名称',
  },
  {
    key: 'deviceCount',
    title: '设备数量',
  },
  {
    key: 'strategyName',
    title: '控制策略',
  },
]

export const detailData = [
  {
    key: 1,
    field: 'TEXT',
    label: '项目名称',
    name: 'projectName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '分组名称',
    name: 'loopGroupName',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '备注',
    name: 'remark',
  },
  {
    key: 4,
    field: 'TEXT',
    label: '设备数量',
    name: 'loopNum',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '绑定策略',
    name: 'strategyName',
  },
]
