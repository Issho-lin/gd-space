/*
 * @Author: linqibin
 * @Date: 2024-07-25 15:03:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-31 11:46:07
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Badge } from 'antd'
import dayjs from 'dayjs'

export const RESERVE_STATUS_MAP = new Map([
  [1, '执行中'],
  [2, '已结束'],
])

export const _columns = [
  { key: 'reserveName', title: '预案名称', ellipsis: true },
  {
    key: 'createTime',
    title: '发生时间',
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'reserveStatus',
    title: '状态',
    render: (v: number) => (
      <Badge status={v === 1 ? 'processing' : 'default'} text={RESERVE_STATUS_MAP.get(v)} />
    ),
  },
  {
    key: 'recoveryTime',
    title: '恢复时间',
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]
