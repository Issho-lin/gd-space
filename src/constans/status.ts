/*
 * @Author: linqibin
 * @Date: 2023-05-11 11:41:35
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-25 17:22:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

/**
 * 启用状态
 */
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'constants'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'constants',
  })
}
export const InvokeStatusMap = new Map([
  [1, t('$已启用$')],
  [0, t('$已禁用$')],
])
/**
 * 启用状态下拉列表
 */
export const InvokeStatusOpt = generateMapToOptions(InvokeStatusMap)

/**
 * 运行/停止运行
 */
export enum ActiveStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
/**
 * 运行/停止运行码表
 */
export const ActiveStatusMap = new Map([
  [ActiveStatus.ACTIVE, t('$运行中$')],
  [ActiveStatus.INACTIVE, t('$停止运行$')],
])
