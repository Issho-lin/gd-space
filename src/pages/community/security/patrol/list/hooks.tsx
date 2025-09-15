/*
 * @Author: linqibin
 * @Date: 2022-04-06 10:34:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 16:34:10
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useColumn, useFilters, useResize } from '@/hooks'
import { _columns, operateStatus } from './const'
import Status from './status'
import type { PatrolJobListType } from '@/api/community/security/patrol'

export function useColumns(
  onFilter: (v: { value: number }) => void,
  onClick: (actionType: string, record: any) => void,
) {
  const [size] = useResize()
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'status',
        title: '执行状态',
        ellipsis: true,
        // fixed: 'right',
        width: size <= 1440 ? 120 : 90,
        filters: operateStatus,
        onFilter,
        render: (text: number) => <Status status={text} />,
      },
    ],
  })
  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['patrol'],
    width: 100,
    onClick,
    fixed: 'right',
    disabled: (_item, record: PatrolJobListType) => {
      return record.status === 1
    },
  })
  return [columns]
}
