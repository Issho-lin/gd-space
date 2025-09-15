/*
 * @Author: linqibin
 * @Date: 2022-07-01 08:51:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 15:05:36
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { TdStatusSpan } from '@/components'
import { useColumn, useFilters } from '@/hooks'
import { _columns } from './const'

export function useColumns(
  onFilter: (v: { value: number }) => void,
  onClick: (actionType: string, record: any) => void,
) {
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'status',
        title: '状态',
        // fixed: 'right',
        width: 125,
        filters: [
          {
            value: 1,
            label: '已启用',
          },
          {
            value: 0,
            label: '已禁用',
          },
        ],
        onFilter,
        render: (status: number) => {
          return <TdStatusSpan status={status} />
        },
      },
    ],
  })
  const [columns] = useColumn({
    _columns: filterColumn,
    width: 100,
    actions: ['edit', 'invoke'],
    onClick,
    fixed: 'right',
  })
  return [columns]
}
