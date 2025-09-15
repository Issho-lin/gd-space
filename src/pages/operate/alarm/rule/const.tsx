/*
 * @Author: linqibin
 * @Date: 2023-09-11 10:13:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-03 08:54:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'
import dayjs from 'dayjs'

export const ALARM_LEVEL_MAP = new Map([
  ['DANGER', '危险'],
  ['MAJOR', '重要'],
  ['MINOR', '次要'],
  ['WARN', '警告'],
  ['UNSURE', '不确定'],
])

export const ALARM_LEVEL_OPTIONS = generateMapToOptions(ALARM_LEVEL_MAP)

export const ALARM_TYPE_MAP = new Map([[1, '设备告警']])

export const ALARM_TYPE_OPTIONS = generateMapToOptions(ALARM_TYPE_MAP)

export const ALARM_STATUS_MAP = new Map([
  ['NEVER', '禁用'],
  ['ALWAYS', '启用'],
])

export const NOTICE_METHOD_MAP = new Map([
  ['1', '告警中心'],
  ['2', '弹窗'],
  ['3', '站内'],
  ['4', '短信'],
])

export const NOTICE_METHOD_OPTIONS = generateMapToOptions(NOTICE_METHOD_MAP)

export const ALARM_STATUS_OPTIONS = generateMapToOptions(ALARM_STATUS_MAP)

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'configName',
    title: '告警规则名称',
  },
  {
    key: 'configDesc',
    title: '告警规则描述',
    ellipsis: true,
  },
  {
    key: 'alarmTypeName',
    title: '告警类型',
    // render: (v: number) => ALARM_TYPE_MAP.get(v),
  },
  {
    key: 'alarmLevel',
    title: '告警级别',
    render: (v: string) => ALARM_LEVEL_MAP.get(v),
  },
  {
    key: 'createTime',
    title: '创建时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    key: 'alarmStatus',
    title: '状态',
    render: (v: string) => (
      <span style={{ color: v === 'ALWAYS' ? '#00bc00' : '#d93025' }}>
        {ALARM_STATUS_MAP.get(v)}
      </span>
    ),
  },
]

/**
 * 对比策略
 */
export enum ConditionSymbol {
  '>' = '>',
  '<' = '<',
  '==' = '=',
  '>=' = '>=',
  '<=' = '<=',
  '!=' = '!=',
  'between' = 'between',
}

/**
 * 数据类型
 */
export enum DataType {
  INT = 'INT',
  FLOAT = 'FLOAT',
  DOUBLE = 'DOUBLE',
  TEXT = 'TEXT',
  DATE = 'DATE',
  ARRAY = 'ARRAY',
  ENUM = 'ENUM',
  BOOL = 'BOOL',
  STRUCT = 'STRUCT',
  RAW = 'RAW',
}

/**
 * 告警触发类型
 */
export enum AlarmTriggerType {
  /** 属性触发  */
  PROPERTY_TRIGGER = 'PROPERTY_TRIGGER',
  /** 下线触发 */
  STATUS_TRIGGER = 'OFF',
  /** 事件触发 */
  EVENT_TRIGGER = 'EVENT_TRIGGER',
}
/**
 * 告警触发类型码表
 */
export const AlarmTriggerTypeMap = new Map([
  [AlarmTriggerType.PROPERTY_TRIGGER, '属性触发'],
  [AlarmTriggerType.STATUS_TRIGGER, '下线触发'],
  [AlarmTriggerType.EVENT_TRIGGER, '事件触发'],
])
/**
 * 告警触发类型下拉选择
 */
export const AlarmTriggerTypeOpt = generateMapToOptions(AlarmTriggerTypeMap)

/**
 * 输入类类型
 */
export const SpecsTypeMap = new Set([
  DataType.INT,
  DataType.FLOAT,
  DataType.DOUBLE,
  DataType.TEXT,
  DataType.DATE,
  DataType.ARRAY,
  DataType.RAW,
])

/**
 * 对比策略表
 */
export const ConditionSymbolMap = new Map([
  [ConditionSymbol['>'], '大于'],
  [ConditionSymbol['<'], '小于'],
  [ConditionSymbol['=='], '等于'],
  [ConditionSymbol['>='], '大于等于'],
  [ConditionSymbol['<='], '小于等于'],
  [ConditionSymbol['!='], '不等于'],
  [ConditionSymbol.between, '范围'],
])
export const SpecsListConditionSymbolOpt = generateMapToOptions(
  new Map([[ConditionSymbol['=='], '等于']]),
)
/**
 * 对比策略下拉选择
 */
export const ConditionSymbolOpt = generateMapToOptions(ConditionSymbolMap)

export const getConditionSymbolOptions = (dataType?: DataType) => {
  if (!dataType) {
    return []
  }
  if (dataType && SpecsTypeMap.has(dataType as DataType)) {
    if (dataType !== DataType.INT && dataType !== DataType.FLOAT && dataType !== DataType.DOUBLE) {
      return ConditionSymbolOpt.filter((item) => item.value !== 'between')
    }
    return ConditionSymbolOpt
  }
  return SpecsListConditionSymbolOpt
}
