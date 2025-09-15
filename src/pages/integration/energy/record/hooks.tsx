/*
 * @Author: linqibin
 * @Date: 2022-05-27 16:30:07
 * @LastEditors: liuyue
 * @LastEditTime: 2023-01-12 15:52:41
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useColumn } from '@/hooks'
import { _columns1 } from './const'

export function useColumns(record: any, onClick: (actionType: string, record: any) => void) {
  const timePeriod = record[0].timePeriod
  const ary: any[] = []

  if (timePeriod) {
    const timeAry = Object.keys(timePeriod)
    timeAry.map((item) => {
      ary.push({
        key: 'timePeriod',
        title: '时段(' + item + ')',
        render: (_text: any) => {
          return _text[item] || '--'
        },
      })
    })
  }

  const [columns] = useColumn({
    _columns: [..._columns1, ...ary],
    width: 100,
    actions: ['detail'],
    fixed: 'right',
    onClick,
  })
  return [columns]
}
