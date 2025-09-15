/*
 * @Author: pengli
 * @Date: 2023-07-20 10:06:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 09:22:58
 * @Description: 保养-执行监控
 *
 * Copyright (c) 2023 by 研发中心/金地楼宇, All Rights Reserved.
 */
import type { MaintenanceMonitor, MaintenanceStandard } from '@/api/facility'
import { useFilters } from '@/hooks'
import { Progress, Image } from 'antd'
import { generateMapToOptions } from '@/utils/tool'
export const TASK_STATUS_MAP = new Map([
  [0, '未开始'],
  [1, '进行中'],
  [2, '已完成'],
  [3, '过期未完成'],
  [4, '已关闭'],
  [5, '关闭审核中'],
])
export const TASK_STATUS_OPTIONS = generateMapToOptions(TASK_STATUS_MAP)
export const CLOSE_REASON_MAP = new Map([
  [0, '未开始'],
  [1, '进行中'],
  [2, '已完成'],
  [3, '过期未完成'],
  [4, '已关闭'],
  [5, '关闭审核中'],
])
export const CLOSE_REASON_OPTIONS = generateMapToOptions(CLOSE_REASON_MAP)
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
        title: '保养计划名称',
        ellipsis: true,
      },
      {
        key: 'startEndDay',
        title: '起止日期',
        ellipsis: true,
        render: (_t: any, record: MaintenanceMonitor.ResMaintenanceMonitorPage) =>
          `${record.startDate}至${record.endDate}`,
      },
      {
        key: 'period',
        title: '执行时间段',
        ellipsis: true,
        render: (_t: any, record: MaintenanceMonitor.ResMaintenanceMonitorPage) =>
          `${record.startTime}至${record.endTime}`,
      },
      {
        key: 'taskCode',
        title: '保养任务编号',
        ellipsis: true,
      },
      {
        key: 'taskStatus',
        title: '任务状态',
        ellipsis: true,
        render: (t: number) => TASK_STATUS_MAP.get(t),
      },
      {
        key: 'completionRate',
        title: '任务完成率',
        ellipsis: true,
        render: (t: string) => <Progress percent={+t} size="small" />,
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
export const SUB_TASK_STATUS_MAP = new Map([
  [0, '未开始'],
  [1, '进行中'],
  [2, '已完成'],
  [3, '过期未完成'],
  [4, '已关闭'],
])
export const reportCol = [
  {
    key: 'assetClassificationName',
    title: '所属资产品类',
    ellipsis: true,
  },
  {
    key: 'objectName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'objectCode',
    title: '设备编码',
    ellipsis: true,
  },
  {
    key: 'subtaskStatus',
    title: '子任务状态',
    ellipsis: true,
    render: (t: number) => SUB_TASK_STATUS_MAP.get(t),
  },
  {
    key: 'taskCurrentHandlerName',
    title: '处理人',
    ellipsis: true,
  },
  {
    key: 'handleTime',
    title: '处理时间',
    ellipsis: true,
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
    key: 'name',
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
    render: (jsonstr: string, record: MaintenanceStandard.ResMaintenanceStdItemPages) => {
      const params = JSON.parse(jsonstr ?? '{}')
      if (record?.inputType === 1) {
        return `正常值:${params?.judgeNormal}`
      }
      if (record?.inputType === 2) {
        return `${params?.min}-${params?.max}`
      }
      if (record?.inputType === 3 || record?.inputType === 4) {
        return `检查项:(${params?.require ? '必填' : '非必填'})`
      }
      return null
    },
  },
  {
    key: 'result',
    title: '结果',
    ellipsis: true,
    render: (items: string | string[], record: MaintenanceStandard.ResMaintenanceStdItemPages) => {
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
