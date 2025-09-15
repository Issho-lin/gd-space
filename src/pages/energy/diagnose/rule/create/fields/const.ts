/*
 * @Author: linqibin
 * @Date: 2024-07-02 10:48:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-18 17:42:05
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

export enum TRIGGER_TYPE {
  ENERGY_MODEL = 1,
  ENERGY_TYPE = 2,
}

export const TRIGGER_TYPE_MAP = new Map([
  [TRIGGER_TYPE.ENERGY_MODEL, '能耗模型'],
  [TRIGGER_TYPE.ENERGY_TYPE, '能耗类型'],
])

export const TRIGGER_TYPE_OPTIONS = generateMapToOptions(TRIGGER_TYPE_MAP)

export enum TRIGGER_MODE {
  DATA = 1,
  LOSS = 2,
  QUOTA = 3,
}

export const TRIGGER_MODE_MAP = new Map([
  [TRIGGER_MODE.DATA, '数据对比'],
  [TRIGGER_MODE.LOSS, '用能损耗'],
  [TRIGGER_MODE.QUOTA, '能耗定额'],
])

export const TRIGGER_MODE_OPTIONS = generateMapToOptions(TRIGGER_MODE_MAP)

export enum DATA_TYPE {
  DOSAGE = 1,
}

export const DATA_TYPE_MAP = new Map([[DATA_TYPE.DOSAGE, '用量']])

export const DATA_TYPE_OPTIONS = generateMapToOptions(DATA_TYPE_MAP)

export enum STAT_CYCLE_TYPE {
  HOUR = 1,
  DAY = 2,
  WEEK = 3,
  MONTH = 4,
}

export const STAT_CYCLE_TYPE_MAP = new Map([
  [STAT_CYCLE_TYPE.HOUR, '小时'],
  [STAT_CYCLE_TYPE.DAY, '天'],
  [STAT_CYCLE_TYPE.WEEK, '周'],
  [STAT_CYCLE_TYPE.MONTH, '月'],
])

export const STAT_CYCLE_TYPE_OPTIONS = generateMapToOptions(STAT_CYCLE_TYPE_MAP)

export enum LOSS_STAT_CYCLE_TYPE {
  WEEK = 1,
  MONTH = 2,
  YEAR = 3,
  DEFINE = 4,
}

export const LOSS_STAT_CYCLE_TYPE_MAP = new Map([
  [LOSS_STAT_CYCLE_TYPE.WEEK, '自然周'],
  [LOSS_STAT_CYCLE_TYPE.MONTH, '自然月'],
  [LOSS_STAT_CYCLE_TYPE.YEAR, '自然年'],
  [LOSS_STAT_CYCLE_TYPE.DEFINE, '自定义'],
])

export const LOSS_STAT_CYCLE_TYPE_OPTIONS = generateMapToOptions(LOSS_STAT_CYCLE_TYPE_MAP)

export enum LOSS_STAT_TIME_TYPE {
  DAY = 1,
  WEEK = 2,
  MONTH = 3,
}

export const LOSS_STAT_TIME_TYPE_MAP = new Map([
  [LOSS_STAT_TIME_TYPE.DAY, '天'],
  [LOSS_STAT_TIME_TYPE.WEEK, '周'],
  [LOSS_STAT_TIME_TYPE.MONTH, '月'],
])

export const LOSS_STAT_TIME_TYPE_OPTIONS = generateMapToOptions(LOSS_STAT_TIME_TYPE_MAP)

export enum QUOTA_STAT_CYCLE_TYPE {
  WEEK = 1,
  MONTH = 2,
  YEAR = 3,
  AUTO = 4,
}

export const QUOTA_STAT_CYCLE_TYPE_MAP = new Map([
  [QUOTA_STAT_CYCLE_TYPE.WEEK, '自然周'],
  [QUOTA_STAT_CYCLE_TYPE.MONTH, '自然月'],
  [QUOTA_STAT_CYCLE_TYPE.YEAR, '自然年'],
  [QUOTA_STAT_CYCLE_TYPE.AUTO, '计划终止时统计'],
])

export const QUOTA_STAT_CYCLE_TYPE_OPTIONS = generateMapToOptions(QUOTA_STAT_CYCLE_TYPE_MAP)

export enum LOSS_TYPE {
  LOSS_DOSAGE = 1,
  LOSS_RATIO = 2,
  BOTH_DOSAGE_RATIO = 3,
}

export const LOSS_TYPE_MAP = new Map([
  [LOSS_TYPE.LOSS_DOSAGE, '用能耗损量'],
  [LOSS_TYPE.LOSS_RATIO, '用能耗损比例'],
  [LOSS_TYPE.BOTH_DOSAGE_RATIO, '用能耗损量&用能耗损比例'],
])

export const LOSS_TYPE_OPTIONS = generateMapToOptions(LOSS_TYPE_MAP)

export enum QUOTA_WARN_TYPE {
  RATIO_LIMIT = 1,
  DOSAGE_LIMIT = 2,
}

export const QUOTA_WARN_TYPE_MAP = new Map([
  [QUOTA_WARN_TYPE.RATIO_LIMIT, '定额比例超限'],
  [QUOTA_WARN_TYPE.DOSAGE_LIMIT, '定额差值超限'],
])

export const QUOTA_WARN_TYPE_OPTIONS = generateMapToOptions(QUOTA_WARN_TYPE_MAP)

export enum LIMIT_TYPE {
  DEVICE = 1,
  TIME_RANGE = 2,
}

export const LIMIT_TYPE_MAP = new Map([
  [LIMIT_TYPE.DEVICE, '设备'],
  [LIMIT_TYPE.TIME_RANGE, '时间段'],
])

export const LIMIT_TYPE_OPTIONS = generateMapToOptions(LIMIT_TYPE_MAP)

export enum DATE_CYCLE {
  EVERY_DAY = 1,
  EVERY_WEEK = 2,
  ASSIGN_DATE = 3,
}

export const DATE_CYCLE_MAP = new Map([
  [DATE_CYCLE.EVERY_DAY, '每天'],
  [DATE_CYCLE.EVERY_WEEK, '每周'],
  [DATE_CYCLE.ASSIGN_DATE, '指定日期'],
])

export const DATE_CYCLE_OPTIONS = generateMapToOptions(DATE_CYCLE_MAP)

export enum WEEK_DAY {
  MON = '1',
  TUE = '2',
  WED = '3',
  THUR = '4',
  FRI = '5',
  SAT = '6',
  SUN = '7',
}

export const WEEK_DAY_MAP = new Map([
  [WEEK_DAY.SUN, '周日'],
  [WEEK_DAY.MON, '周一'],
  [WEEK_DAY.TUE, '周二'],
  [WEEK_DAY.WED, '周三'],
  [WEEK_DAY.THUR, '周四'],
  [WEEK_DAY.FRI, '周五'],
  [WEEK_DAY.SAT, '周六'],
  [WEEK_DAY.SUN, '周日'],
])

export const WEEK_DAY_OPTIONS = generateMapToOptions(WEEK_DAY_MAP)

export enum EXCUTE_TYPE {
  DEVICE = 'device',
  ALARM_NOTICE = 'alarm',
}

export const EXCUTE_TYPE_MAP = new Map([
  [EXCUTE_TYPE.DEVICE, '设备'],
  [EXCUTE_TYPE.ALARM_NOTICE, '告警通知'],
])

export const EXCUTE_TYPE_OPTIONS = generateMapToOptions(EXCUTE_TYPE_MAP)

export enum NOTICE_METHOD {
  ALARM_CENTER = '4',
  POPUP = '1',
  MAIL = '2',
  SMS = '3',
}

export const NOTICE_METHOD_MAP = new Map([
  [NOTICE_METHOD.ALARM_CENTER, '告警中心'],
  [NOTICE_METHOD.POPUP, '弹窗'],
  [NOTICE_METHOD.MAIL, '站内信'],
  [NOTICE_METHOD.SMS, '短信'],
])

export const NOTICE_METHOD_OPTIONS = generateMapToOptions(NOTICE_METHOD_MAP)

export enum ALARM_GRADE {
  DANGER = 5,
  PRIMARY = 4,
  MINOR = 3,
  WARNING = 2,
  UNCLEAR = 1,
}

export const ALARM_GRADE_MAP = new Map([
  [ALARM_GRADE.DANGER, '危险'],
  [ALARM_GRADE.PRIMARY, '重要'],
  [ALARM_GRADE.MINOR, '次要'],
  [ALARM_GRADE.WARNING, '警告'],
  [ALARM_GRADE.UNCLEAR, '不确定'],
])

export const ALARM_GRADE_OPTIONS = generateMapToOptions(ALARM_GRADE_MAP)

export enum WORK_ORDER_TYPE_CODE {
  REPAIR_WORK_ORDER = 'WXGD000001',
  ALARM_WORK_ORDER = 'GJGD000002',
  ENERGY_WORK_ORDER = 'NYYCGD000003',
}

export const WORK_ORDER_TYPE_CODE_MAP = new Map([
  [WORK_ORDER_TYPE_CODE.REPAIR_WORK_ORDER, '维修工单'],
  [WORK_ORDER_TYPE_CODE.ALARM_WORK_ORDER, '告警工单'],
  [WORK_ORDER_TYPE_CODE.ENERGY_WORK_ORDER, '能耗异常工单'],
])

export const WORK_ORDER_TYPE_CODE_OPTIONS = generateMapToOptions(WORK_ORDER_TYPE_CODE_MAP)

export const OPERATOR_MAP = new Map([
  ['>', '>'],
  ['=', '='],
  ['<', '<'],
  ['>=', '>='],
  ['<=', '<='],
  ['!=', '≠'],
  ['between', '范围'],
])

export const OPERATOR_OPTIONS = generateMapToOptions(OPERATOR_MAP)

export enum LIMIT_DEVICE_TRIGGER_TYPE {
  PROPERTY = 'PROPERTY_TRIGGER',
  STATUS = 'STATUS_TRIGGER',
}

export const LIMIT_DEVICE_TRIGGER_TYPE_MAP = new Map([
  [LIMIT_DEVICE_TRIGGER_TYPE.PROPERTY, '属性触发'],
  [LIMIT_DEVICE_TRIGGER_TYPE.STATUS, '状态触发'],
])

export const LIMIT_DEVICE_TRIGGER_TYPE_OPTIONS = generateMapToOptions(LIMIT_DEVICE_TRIGGER_TYPE_MAP)

export enum EXCUTE_DEVICE_TRIGGER_TYPE {
  PROPERTY = 'PROPERTY',
  SERVICE = 'SERVICE',
}

export const EXCUTE_DEVICE_TRIGGER_TYPE_MAP = new Map([
  [EXCUTE_DEVICE_TRIGGER_TYPE.PROPERTY, '属性触发'],
  [EXCUTE_DEVICE_TRIGGER_TYPE.SERVICE, '服务触发'],
])

export const EXCUTE_DEVICE_TRIGGER_TYPE_OPTIONS = generateMapToOptions(
  EXCUTE_DEVICE_TRIGGER_TYPE_MAP,
)

export enum SPECS_TYPE {
  'INT',
  'FLOAT',
  'DOUBLE',
  'TEXT',
  'DATE',
  'ARRAY',
}
export enum SPECS_LIST_TYPE {
  'ENUM',
  'BOOL',
  'STRUCT',
}
export const SPECS_TYPE_SET = new Set(['INT', 'FLOAT', 'DOUBLE', 'TEXT', 'DATE', 'ARRAY'])
export const SPECS_LIST_TYPE_SET = new Set(['ENUM', 'BOOL', 'STRUCT'])

export const SPECS_LIST_CONDITIONS_OPTIONS = [
  { value: '>', label: '>' },
  { value: '=', label: '=' },
  { value: '<', label: '<' },
  { value: '>=', label: '>=' },
  { value: '<=', label: '<=' },
  { value: '!=', label: '≠' },
]

export const SPECS_CONDITIONS_OPTIONS = [{ value: '=', label: '=' }]

export const DEVICE_STATUS_MAP = new Map([
  ['ON', '上线'],
  ['OFF', '下线'],
  ['ALL', '上下线'],
])

export const DEVICE_STATUS_OPTIONS = generateMapToOptions(DEVICE_STATUS_MAP)
