/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-14 14:40:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Typography } from 'antd'
import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'deviceName',
    title: '会议室设备名称',
    ellipsis: true,
    width: 140,
  },
  {
    key: 'remarks',
    title: '备注',
    ellipsis: true,
    width: 140,
  },
  {
    key: 'creator',
    title: '创建人',
    ellipsis: true,
    width: 140,
  },
  {
    key: 'createTime',
    title: '创建时间',
    ellipsis: true,
    width: 160,
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'enableStatus',
    title: '状态',
    ellipsis: true,
    width: 140,
    render: (v: boolean) => (
      <Typography.Text type={v ? 'success' : 'danger'}>{v ? '已启用' : '已停用'}</Typography.Text>
    ),
  },
]
