/*
 * @Author: linqibin
 * @Date: 2024-07-11 15:56:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-18 17:40:55
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

export const EXCEPTION_TYPE_MAP = new Map([[0, '能源告警']])

export const EXCEPTION_LEVEL_MAP = new Map([
  [5, '危险'],
  [4, '重要'],
  [3, '次要'],
  [2, '警告'],
  [1, '不确定'],
])

export const EXCEPTION_STATUS_MAP = new Map([
  [0, '已恢复'],
  [1, '未恢复'],
])

export const WORK_ORDER_LEVEL_MAP = new Map([
  [1, '紧急'],
  [2, '重要'],
  [3, '一般'],
  [4, '其他'],
])

export const EXCEPTION_OBJECT_MAP = new Map([
  [1, '能耗模板'],
  [2, '能源类型'],
])

export const WORK_ORDER_LEVEL_OPTIONS = generateMapToOptions(WORK_ORDER_LEVEL_MAP)

export const _columns = [
  { key: 'anomalyTime', title: '异常时间' },
  { key: 'projectName', title: '所属项目' },
  { key: 'sceneName', title: '场景名称', ellipsis: true },
  { key: 'type', title: '异常类型', render: (v: number) => EXCEPTION_TYPE_MAP.get(v) },
  { key: 'level', title: '异常等级', render: (v: number) => EXCEPTION_LEVEL_MAP.get(v) },
  { key: 'content', title: '异常内容', ellipsis: true },
  { key: 'status', title: '恢复状态', render: (v: number) => EXCEPTION_STATUS_MAP.get(v) },
  { key: 'workOrderStatus', title: '工单状态' },
]

export const exceptionDetailColumns = [
  { label: '异常对象', key: 'anomalyObj', render: (v: number) => EXCEPTION_OBJECT_MAP.get(v) },
  { label: '能源类型', key: 'energyTypeName' },
  { label: '模型名称', key: 'modelName' },
  { label: '计量空间', key: 'meterSpace' },
  { label: '异常时间', key: 'anomalyTime' },
  { label: '上报值', key: 'reportValue' },
  { label: '异常等级', key: 'level', render: (v: number) => EXCEPTION_LEVEL_MAP.get(v) },
  { label: '异常类型', key: 'type', render: (v: number) => EXCEPTION_TYPE_MAP.get(v) },
  { label: '推送层级', key: 'pushLevel' },
  { label: '通知对象', key: 'notifier' },
  { label: '异常内容', key: 'content', span: 24 },
]

export const lossDetailColumns = [
  { label: '损耗上级', key: 'wastageUp' },
  { label: '损耗下级', key: 'wastageLow' },
  { label: '备注', key: 'remarks', span: 24 },
]

export const recoverRecordColumns = [
  { label: '操作人', key: 'operator' },
  { label: '操作时间', key: 'operatingTime' },
  { label: '消警说明', key: 'alarmDesc', span: 24 },
]

export const relevanceWorkOrderColumns = [
  { title: '工单编号', key: 'workCode' },
  { title: '工单类型', key: 'workOrderType' },
  { title: '工单状态', key: 'workOrderStatus' },
  { title: '接单时间', key: 'acceptTime' },
  { title: '接单时长', key: 'acceptTimeLength' },
  { title: '处理人', key: 'currentHandler' },
  { title: '创建时间', key: 'initiationTime' },
]
