/*
 * @Author: liuyue
 * @Date: 2023-04-17 15:02:56
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 17:56:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'typeName',
    title: '工单类型',
    ellipsis: true,
  },
  {
    key: 'tempName',
    title: '工单模板名称',
    ellipsis: true,
  },
  {
    key: 'tempDescription',
    title: '模板内容',
    ellipsis: true,
  },
  {
    key: 'updateTime',
    title: '修改时间',
    ellipsis: true,
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]

export const detailData = [
  {
    key: 1,
    field: 'TEXT',
    label: '工单类型',
    name: 'typeName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '模板名称',
    name: 'tempName',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '模板内容',
    name: 'tempDescription',
  },
]
