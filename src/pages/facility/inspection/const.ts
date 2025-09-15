import { generateMapToOptions } from '@/utils/tool'
export const ISONLINE_TYPE_MAP = new Map([
  [1, '线下巡检'],
  [2, '线上巡检'],
])
export const INPUT_TYPE_MAP = new Map([
  [1, '判断'],
  [2, '数值'],
  [3, '文本'],
  [4, '拍图'],
])
export const OPERATION_TYPE_MAP = new Map([
  [0, '新增'],
  [1, '编辑'],
  [2, '删除'],
])
export const PERSON_TYPE_MAP = new Map([
  [1, '所有人可见'],
  [2, '指定可见范围'],
])
export const PLAN_STATUS_MAP = new Map([
  [0, '未开始'],
  [1, '进行中'],
  [2, '已结束'],
])
export const PLAN_TYPE_MAP = new Map([
  [0, '线下巡检'],
  // [1, '自动巡检'],
])
export const EXECUTION_CYCLE_MAP = new Map([
  [1, '按天'],
  [2, '按周'],
])
export const TASK_STATUS_MAP = new Map([
  [0, '进行中'],
  [1, '已完成'],
  [2, '过期未完成'],
])
export const CHILDTASK_STATUS_MAP = new Map([
  [0, '执行完成'],
  [1, '未执行'],
  [2, '过期未执行'],
])
export const CHECKROUTE_STATUS_MAP = new Map([
  [1, '启用'],
  [0, '未启用'],
])
/**巡检项标准 [设备检查标准,空间检查标准] 巡检类型 */
export const ISONLINE_TYPE_OPTIONS = generateMapToOptions(ISONLINE_TYPE_MAP)
/**巡检项标准 [设备检查标准,空间检查标准] 输入类型 */
export const INPUT_TYPE_OPTIONS = generateMapToOptions(INPUT_TYPE_MAP)
/**巡检项标准 [操作日志] 操作类型 */
export const OPERATION_TYPE_OPTIONS = generateMapToOptions(OPERATION_TYPE_MAP)
/**巡检路线 可见范围 */
export const PERSON_TYPE_OPTIONS = generateMapToOptions(PERSON_TYPE_MAP)
/**巡检计划 计划状态 */
export const PLAN_STATUS_OPTIONS = generateMapToOptions(PLAN_STATUS_MAP)
/**巡检计划 计划类型 */
export const PLAN_TYPE_OPTIONS = generateMapToOptions(PLAN_TYPE_MAP)
/**巡检计划 执行周期 */
export const EXECUTION_CYCLE_OPTIONS = generateMapToOptions(EXECUTION_CYCLE_MAP)
/**巡检记录 任务状态 */
export const TASK_STATUS_OPTIONS = generateMapToOptions(TASK_STATUS_MAP)
/**巡检记录 子任务状态 */
export const CHILDTASK_STATUS_OPTIONS = generateMapToOptions(CHILDTASK_STATUS_MAP)
/**巡检路线 巡检路线状态 */
export const CHECKROUTE_STATUS_OPTIONS = generateMapToOptions(CHECKROUTE_STATUS_MAP)
