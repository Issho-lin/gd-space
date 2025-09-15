/*
 * @Author: linqibin
 * @Date: 2023-05-18 09:03:07
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-18 09:16:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'
/**
 * 星期码表
 */
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'constants'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'constants',
  })
}
export const WeekDayMap = new Map([
  [1, t('$周一$')],
  [2, t('$周二$')],
  [3, t('$周三$')],
  [4, t('$周四$')],
  [5, t('$周五$')],
  [6, t('$周六$')],
  [7, t('$周日$')],
])
/**
 * 星期下拉选择
 */
export const WeekDayOpt = generateMapToOptions(WeekDayMap)
