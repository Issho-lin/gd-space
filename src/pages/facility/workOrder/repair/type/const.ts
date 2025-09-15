import { generateMapToOptions } from '@/utils/tool'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'repairTypeName',
    title: '维修种类',
  },
  {
    key: 'manHour',
    title: '定额工时（分钟）',
  },
  {
    key: 'cost',
    title: '人工费',
  },
]

// 关联状态
export const RELATION_STATUS_MAP = new Map([
  [0, '未关联'],
  [1, '已关联'],
])

// 关联状态
export const RELATION_STATUS_OPTIONS = generateMapToOptions(RELATION_STATUS_MAP)
