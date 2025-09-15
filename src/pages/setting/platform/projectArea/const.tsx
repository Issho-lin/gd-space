/*
 * @Author: linqibin
 * @Date: 2023-12-01 15:37:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-04 15:51:41
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'platform',
  })
}
export const _columns = [
  {
    key: 'projectCode',
    title: t('$项目编码$'),
  },
  {
    key: 'projectName',
    title: t('$项目名称$'),
  },
  {
    key: 'areaName',
    title: t('$项目区域名称$'),
  },
  {
    key: 'areaCode',
    title: t('$项目区域编号$'),
  },
]
