/*
 * @Author: linqibin
 * @Date: 2023-05-17 14:09:18
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-31 16:33:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { generateMapToOptions } from '@/utils/tool'
/**
 * 触发器类型
 */
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'constants'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'constants',
  })
}
export enum TriggerType {
  /** 设备触发 */
  DEVICE_TRIGGER = 'DEVICE_TRIGGER',
  /** 时间触发 */
  TIME_TRIGGER = 'TIME_TRIGGER',
}
/**
 * 触发器类型码表
 */
export const TriggerTypeMap = new Map([
  [TriggerType.DEVICE_TRIGGER, t('$设备触发$')],
  [TriggerType.TIME_TRIGGER, t('$定时触发$')],
])
/**
 * 触发器类型下拉选择
 */
export const TriggerTypeOpt = generateMapToOptions(TriggerTypeMap)

/**
 * 设备触发类型
 */
export enum DevTriggerType {
  /** 属性触发  */
  PROPERTY_TRIGGER = 'PROPERTY_TRIGGER',
  /** 状态触发 */
  STATUS_TRIGGER = 'STATUS_TRIGGER',
  /** 事件触发 */
  EVENT_TRIGGER = 'EVENT_TRIGGER',
}
/**
 * 设备触发类型码表
 */
export const DevTriggerTypeMap = new Map([
  [DevTriggerType.PROPERTY_TRIGGER, t('$属性触发$')],
  [DevTriggerType.STATUS_TRIGGER, t('$状态触发$')],
  [DevTriggerType.EVENT_TRIGGER, t('$事件触发$')],
])
/**
 * 设备触发类型下拉选择
 */
export const DevTriggerTypeOpt = generateMapToOptions(DevTriggerTypeMap)

/**
 * 设备状态触发
 */
export enum DevStatusTrigger {
  /** 上线触发 */
  ON = 'ON',
  /** 下线触发 */
  OFF = 'OFF',
  /** 上下线触发 */
  ALL = 'ALL',
}
/**
 * 设备状态触发码表
 */
export const DevStatusTriggerMap = new Map([
  [DevStatusTrigger.ON, t('$上线$')],
  [DevStatusTrigger.OFF, t('$下线$')],
  [DevStatusTrigger.ALL, t('$上下线$')],
])
/**
 * 设备状态触发下拉选择
 */
export const DevStatusTriggerOpt = generateMapToOptions(DevStatusTriggerMap)

/**
 * 执行条件类型
 */
export enum ConditionType {
  /** 设备数据类型条件 */
  DEVICE_PROPERTY = 'DEVICE_PROPERTY',
  /** 规则条件触发的有效时间段 */
  TIME_RANGE = 'TIME_RANGE',
}
/**
 * 执行条件类型码表
 */
export const ConditionTypeMap = new Map([
  [ConditionType.DEVICE_PROPERTY, t('$设备状态$')],
  [ConditionType.TIME_RANGE, t('$时间范围$')],
])
/**
 * 执行条件类型下拉选择
 */
export const ConditionTypeOpt = generateMapToOptions(ConditionTypeMap)

/**
 * 执行时间范围类型
 */
export enum TimeRangeType {
  WEEK = 'WEEK',
  DAY = 'DAY',
}
/**
 * 执行时间范围类型码表
 */
export const TimeRangeTypeMap = new Map([
  [TimeRangeType.WEEK, t('$按周$')],
  [TimeRangeType.DAY, t('$按天$')],
])
/**
 * 执行时间范围类型下拉选择
 */
export const TimeRangeTypeOpt = generateMapToOptions(TimeRangeTypeMap)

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
}
/**
 * 对比策略表
 */
export const ConditionSymbolMap = new Map([
  [ConditionSymbol['>'], t('$大于$')],
  [ConditionSymbol['<'], t('$小于$')],
  [ConditionSymbol['=='], t('$等于$')],
  [ConditionSymbol['>='], t('$大于等于$')],
  [ConditionSymbol['<='], t('$小于等于$')],
  [ConditionSymbol['!='], t('$不等于$')],
])
/**
 * 对比策略下拉选择
 */
export const ConditionSymbolOpt = generateMapToOptions(ConditionSymbolMap)
export const SpecsListConditionSymbolOpt = generateMapToOptions(
  new Map([[ConditionSymbol['=='], t('$等于$')]]),
)

/**
 * 执行动作类型
 */
export enum ActionType {
  /** 下发设备属性设置消息类型 */
  DEVICE_ACTION = 'DEVICE_ACTION',
  /** 设备告警消息类型 */
  ALARM_ACTION = 'ALARM_ACTION',
}
/**
 * 执行动作类型码表
 */
export const ActionTypeMap = new Map([
  [ActionType.DEVICE_ACTION, t('$设备属性$')],
  [ActionType.ALARM_ACTION, t('$设备告警$')],
])
/**
 * 执行动作类型下拉选择
 */
export const ActionTypeOpt = generateMapToOptions(ActionTypeMap)

/**
 * 设备动作类型
 */
export enum DevActionType {
  /** 设备属性 */
  DEVICE_PROPERTY_ACTION = 'DEVICE_PROPERTY_ACTION',
  /** 设备服务 */
  DEVICE_SERVICE_ACTION = 'DEVICE_SERVICE_ACTION',
}
/**
 * 设备动作类型码表
 */
export const DevActionTypeMap = new Map([
  [DevActionType.DEVICE_PROPERTY_ACTION, t('$设备属性$')],
  [DevActionType.DEVICE_SERVICE_ACTION, t('$设备服务$')],
])
/**
 * 设备动作类型下拉选择
 */
export const DevActionTypeOpt = generateMapToOptions(DevActionTypeMap)
