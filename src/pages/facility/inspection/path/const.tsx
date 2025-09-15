/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 16:56:48
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { Switch } from 'antd'
import type { ResInspectionPathPage } from '@/api/facility/inspection/inspectionPath'
import { useColumn } from '@/hooks'
import { PERSON_TYPE_MAP } from '../const'
export function useColumns(
  onShowChange: (record: ResInspectionPathPage, checked: boolean) => void,
  handleAction?: (actionType: string, record: ResInspectionPathPage) => void,
) {
  const _columns = [
    {
      key: 'pathName',
      title: '巡检路线名称',
      ellipsis: true,
    },
    {
      key: 'status',
      title: '启用状态',
      render: (val: boolean, record: ResInspectionPathPage) => {
        return (
          <Switch
            checkedChildren="开"
            unCheckedChildren="关"
            checked={!!val}
            onChange={(checked) => onShowChange(record, checked)}
          />
        )
      },
    },
    {
      key: 'inspectionPathPointNum',
      title: '巡检点数量',
      ellipsis: true,
    },
    {
      key: 'inspectionPlanNum',
      title: '关联的巡检计划数量',
    },
    {
      key: 'visibleRange',
      title: '范围',
      render: (num: number) => PERSON_TYPE_MAP.get(num),
    },
    {
      key: 'statement',
      title: '说明',
      ellipsis: true
    },
  ]
  const [columns] = useColumn({
    _columns,
    actions: ['overview', 'delete', 'edit'],
    fixed: 'right',
    onClick: handleAction,
    width: 160,
    deleteTip: (record: any) => `确认删除【${record.pathName}】吗？`,
  })
  return [columns]
}
