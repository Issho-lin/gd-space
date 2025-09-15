import { generateMapToOptions } from '@/utils/tool'

export const WorkOrderTypeMap = new Map([
  ['WXGD000001', '维修工单'],
  ['WXGD000002', '告警工单'],
])

export const WorkOrderTypeOptions = generateMapToOptions(WorkOrderTypeMap)
