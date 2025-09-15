import { generateMapToOptions } from '@/utils/tool'

export const WORK_ORDER_STATUS_MAP = new Map([
  [0, '待接单'],
  [1, '与客户联系/上门'],
  [2, '维修处理'],
  [3, '完成确认'],
  [4, '已完成'],
  [5, '已关闭'],
  [6, '待处理'],
  [7, '处理中'],
  [8, '已处理'],
])

export const WORK_ORDER_STATUS = generateMapToOptions(WORK_ORDER_STATUS_MAP)

// 0-web,1-app,2-小程序
export const WORK_ORDER_SOURCE_MAP = new Map([
  [0, 'web'],
  [1, 'app'],
  [2, '小程序'],
])

export const WORK_ORDER_ORDERSOURCE_MAP = new Map([
  [1, '内部'],
  [2, '客户'],
  [3, '品质核查'],
  [4, '巡检工单'],
  [5, '保养工单'],
])

export enum WORK_ORDER_TYPE {
  REPAIR_ORDER = 'WXGD000001',
  ALARM_ORDER = 'GJGD000002',
  ENERGY_ORDER = 'NYYCGD000003',
}

export enum BUSINESS_CODE_ENUM {
  /** 创建工单 */
  GD_CJGD = 'GD_CJGD',
  /** 发起 */
  START = 'START',
  /** 待接单 */
  GD_DJD = 'GD_DJD',
  /** 与客户上门联系 */
  GD_SMLX = 'GD_SMLX',
  /** 维修处理 */
  GD_WXCL = 'GD_WXCL',
  /** 完成确认 */
  GD_WCQR = 'GD_WCQR',
  /** 主管处理 */
  GD_ZGCL = 'GD_ZGCL',
  /** 已完成 */
  GD_END = 'GD_END',
  /** 已关闭 */
  GD_CLOSED = 'GD_CLOSED',
  /** 处理 */
  GD_CLZ = 'GD_CLZ',
  /** 已处理 */
  GD_YCL = 'GD_YCL',
}
