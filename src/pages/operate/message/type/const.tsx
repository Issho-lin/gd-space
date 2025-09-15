/*
 * @Author: linqibin
 * @Date: 2023-04-04 16:06:42
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 16:52:48
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Switch } from 'antd'
import { useColumn } from '@/hooks'
import dayjs from 'dayjs'

export function useColumnConfig(conf: {
  onActions: (type: string, record: any) => void
  onSwitch: (record: any) => void
}) {
  const [columns] = useColumn({
    _columns: [
      {
        key: 'typeCode',
        title: '消息类型编码',
      },
      {
        key: 'typeName',
        title: '消息类型名称',
      },
      {
        key: 'typeDesc',
        title: '消息说明',
        ellipsis: true,
      },
      {
        key: 'enableFlag',
        title: '是否启用',
        render: (status: number, record: any) => {
          return <Switch checked={!!status} onChange={() => conf.onSwitch(record)} />
        },
      },
      {
        key: 'updateTime',
        title: '修改时间',
        render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
      },
    ],
    actions: ['edit', 'delete'],
    onClick: conf.onActions,
    fixed: 'right',
    width: 120,
    disabled: (type, record: any) => {
      return record.allowDelete === 0
    },
  })
  return [columns]
}
