import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
import dayjs from 'dayjs'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'platform',
  })
}
/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-18 11:02:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

export const _columns = [
  {
    key: 'businessName',
    title: t('$商家名称$'),
    ellipsis: true,
    width: 140,
  },
  {
    key: 'telephone',
    title: t('$电话$'),
    ellipsis: true,
    width: 120,
  },
  {
    key: 'address',
    title: t('$地址$'),
    ellipsis: true,
    width: 110,
  },
  {
    key: 'constantsName',
    title: t('$配套类型$'),
    ellipsis: true,
    width: 120,
  },
  {
    key: 'createTime',
    title: t('$创建时间$'),
    ellipsis: true,
    width: 160,
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]
