/*
 * @Author: liuyue
 * @Date: 2022-04-29 14:26:55
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-26 09:54:43
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Switch } from 'antd'
import { useColumn, useFilters, useResize } from '@/hooks'
import { taskColumns, filtersOptions, taskStatusOption } from './const'

export function useColumns(
  onFilter: (v: { value: number }) => void,
  onClick: (actionType: string, record: any) => void,
  openChange: (record: any, checked: boolean) => void,
) {
  const [size] = useResize()
  const [filterColumn] = useFilters({
    _columns: [
      ...taskColumns,
      {
        key: 'status',
        title: '任务状态',
        width: size > 1800 ? 110 : 140,
        ellipsis: true,
        filters: filtersOptions,
        onFilter: onFilter,
        filterMultiple: false,
        render: (text: number) => {
          return (
            <span
              style={{
                width: '64px',
                height: '22px',
                borderRadius: '2px',
                color: '#FFFFFF',
                fontSize: '14px',
                textAlign: 'center',
                display: 'inline-Block',
                backgroundColor: text === 0 ? '#2EA63F' : text === 1 ? '#B5B2B2' : '#FB7824',
              }}
            >
              {taskStatusOption[text] || '--'}
            </span>
          )
        },
      },
      {
        key: 'openFlag',
        width: 90,
        title: '任务开启',
        fixed: 'right',
        // ellipsis: true,
        render: (text: boolean, record: any) => {
          return (
            <Switch
              checked={text}
              onChange={(checked) => openChange(record, checked)}
              autoFocus={true}
            />
          )
        },
      },
    ],
  })
  const [columns] = useColumn({
    _columns: filterColumn,
    width: size > 1900 ? 90 : 110,
    actions: ['detail', 'delete'],
    onClick,
    fixed: 'right',
  })
  return [columns]
}
