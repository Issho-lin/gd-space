/*
 * @Author: pengli
 * @Date: 2023-07-20 10:06:47
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-29 17:51:13
 * @Description: 巡检记录
 *
 * Copyright (c) 2023 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Progress, Image } from 'antd'
import { useFilters } from '@/hooks'
import { generateMapToOptions } from '@/utils/tool'
import type { MaintenanceMonitor } from '@/api/facility'
export const TASK_STATUS_MAP = new Map([
  [0, '未开始'],
  [1, '进行中'],
  [2, '已完成'],
  [3, '过期未完成'],
  [4, '已关闭'],
  [5, '关闭审核中'],
])
export const TASK_STATUS_OPTIONS = generateMapToOptions(TASK_STATUS_MAP)
export function useColumns() {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'projectName',
        title: '项目名称',
        ellipsis: true,
      },
      {
        key: 'planName',
        title: '巡检计划名称',
        ellipsis: true,
      },
      {
        key: 'startEndDay',
        title: '起止日期',
        ellipsis: true,
        render: (t: any, record: MaintenanceMonitor.ResMaintenanceMonitorPage) =>
          `${record.startDate}至${record.endDate}`,
      },
      {
        key: 'taskCode',
        title: '任务编号',
        ellipsis: true,
      },
      {
        key: 'period',
        title: '执行时间段',
        ellipsis: true,
        render: (t: any, record: MaintenanceMonitor.ResMaintenanceMonitorPage) =>
          `${record.startTime}至${record.endTime}`,
      },

      {
        key: 'taskStatus',
        title: '任务状态',
        ellipsis: true,
        render: (t: number) => TASK_STATUS_MAP.get(t),
      },
      {
        key: 'taskTypeName',
        title: '任务类型',
        ellipsis: true,
      },
      {
        key: 'completionRate',
        title: '任务完成率',
        ellipsis: true,
        render: (t: string) => <Progress percent={+t} size="small" />,
      },
      {
        key: 'inspectionPointsCount',
        title: '巡检点数量',
        ellipsis: true,
      },
      {
        key: 'taskCurrentHandlerName',
        title: '处理人',
        ellipsis: true,
      },
    ],
  })
  return filterColumn
}
export function DetailUseColumns() {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'planName',
        title: '巡检点名称',
        ellipsis: true,
        width: 140,
      },
      {
        key: 'startEndDay',
        title: '巡检点类型',
        ellipsis: true,
        width: 140,
      },
      {
        key: 'period',
        title: '子任务状态',
        ellipsis: true,
        width: 140,
      },
      {
        key: 'status',
        title: '处理人',
        ellipsis: true,
        width: 110,
      },
      {
        key: 'taskType',
        title: '处理时间',
        ellipsis: true,
        width: 110,
      },
    ],
  })
  return filterColumn
}
export const OBJECT_TYPE_MAP = new Map([
  [1, '设备'],
  [2, '空间'],
])
export const SUB_TASK_STATUS_MAP = new Map([
  [0, '未开始'],
  [1, '进行中'],
  [2, '已完成'],
  [3, '过期未完成'],
  [4, '已关闭'],
])
export const reportCol = [
  {
    key: 'objectName',
    title: '巡检点名称',
    ellipsis: true,
    width: 140,
  },
  {
    key: 'objectType',
    title: '巡检点类型',
    ellipsis: true,
    width: 140,
    render: (t: number) => OBJECT_TYPE_MAP.get(t),
  },
  {
    key: 'subtaskStatus',
    title: '子任务状态',
    ellipsis: true,
    width: 140,
    render: (t: number) => SUB_TASK_STATUS_MAP.get(t),
  },
  {
    key: 'taskCurrentHandlerName',
    title: '处理人',
    ellipsis: true,
    width: 110,
  },
  {
    key: 'handleTime',
    title: '处理时间',
    ellipsis: true,
    width: 110,
  },
]
export const INPUT_TYPE_MAP = new Map([
  [1, '判断'],
  [2, '数值'],
  [3, '文本'],
  [4, '拍图'],
])
export const infoCol = [
  {
    key: 'inspectionTypeName',
    title: '检查项',
    ellipsis: true,
  },
  {
    key: 'inputType',
    title: '类型',
    ellipsis: true,
    render: (t: number) => INPUT_TYPE_MAP.get(t),
  },
  {
    key: 'inputParamsJson',
    title: '输入参数',
    ellipsis: true,
    render: (jsonstr: string, record: any) => {
      if (record?.inputType === 1) {
        return `正常值:${record?.judgeNormal}`
      }
      if (record?.inputType === 2) {
        return `${record?.valueMin}-${record?.valueMax}`
      }
      if (record?.inputType === 3 || record?.inputType === 4) {
        return ''
      }
      return null
    },
  },
  {
    key: 'result',
    title: '结果',
    ellipsis: true,
    render: (items: string | string[], record: any) => {
      if (record?.inputType === 1 || record?.inputType === 2 || record?.inputType === 3) {
        return `${items}`
      }
      if (record?.inputType === 4) {
        return (
          <Image.PreviewGroup>
            {(items as string[])?.map((item: string) => (
              <Image key={item} width={50} height={50} src={item} />
            ))}
          </Image.PreviewGroup>
        )
      }
      return null
    },
  },
]
