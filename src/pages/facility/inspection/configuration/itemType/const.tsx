/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: pengli
 * @LastEditTime: 2023-07-18 16:11:17
 * @Description: 巡检基础配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useColumn } from '@/hooks'

export function useColumns(onClick?: (actionType: string, record: any) => void) {
  const _columns = [
    {
      key: 'typeName',
      title: '巡检项类型',
    },
  ]
  const [columns] = useColumn({
    _columns,
    actions: ['delete', 'edit'],
    fixed: 'right',
    onClick,
    width: 120,
    deleteTip: () => '确认删除【巡检项类型】吗?',
  })
  return [columns]
}
export const QUERY_BASE: { businessType: 1 | 2; bussType: 1 | 2 } = { businessType: 1, bussType: 1 }
