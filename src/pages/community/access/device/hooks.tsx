/*
 * @Author: linqibin
 * @Date: 2022-05-27 16:30:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-07 16:18:25
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DeviceStatus } from '@/assets/define/const'
import { DeviceStatusSpan } from '@/components'
import { useColumn, useFilters } from '@/hooks'
import { _columns } from './const'
import type { ListType } from '@/api/community/access/device'
import { Button, ConfigProvider } from 'antd'

export function useColumns(
  onFilter: (v: { value: number }) => void,
  onClick: (actionType: string, record: any) => void,
  onSwitch: (record: any, openModel: number) => void,
) {
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'openModel',
        title: '开关',
        width: 100,
        render: (_v: number, record: any) => (
          <Button.Group>
            <Button size="small" type="primary" onClick={() => onSwitch(record, 1)}>
              开
            </Button>
            {/* <Button size="small" onClick={() => onSwitch(record, 2)}>
              关
            </Button> */}
          </Button.Group>
        ),
      },
      {
        key: 'remoteOpenModel',
        title: '常开模式',
        width: 100,
        render: (_v: number, record: any) => (
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: '#1677ff',
              },
            }}
          >
            <Button size="small" type="primary" onClick={() => onSwitch(record, 3)}>
              常开
            </Button>
          </ConfigProvider>
        ),
      },
      {
        key: 'deviceStatus',
        title: '状态',
        ellipsis: true,
        width: 150,
        filters: DeviceStatus,
        onFilter,
        render: (text: number) => <DeviceStatusSpan status={text} />,
      },
      {
        key: 'addTime',
        title: '绑定时间',
        ellipsis: true,
      },
    ],
  })
  const [columns] = useColumn({
    _columns: filterColumn,
    width: 160,
    fixed: 'right',
    actions: ['bind', 'detail', 'password'],
    onClick,
    disabled: (item, record: ListType) => {
      // 已绑定才有详情
      return (
        (record.bindStatus === 0 && item === 'detail') ||
        (record.supplierCode !== 'CLOUD_MIND_QINLIN' && item === 'password')
      )
    },
  })
  return [columns]
}
