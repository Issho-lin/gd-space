/*
 * @Author: linqibin
 * @Date: 2021-12-02 09:10:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-05 09:17:38
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { TdStatusSpan } from '@/components'
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => () => {
  return i18n.t(key, {
    ns: 'platform',
  })
}

export const _columns = [
  {
    key: 'id',
    title: t('$行政区域编号$'),
  },
  {
    key: 'title',
    title: t('$行政区域名称$'),
  },
  {
    key: 'status',
    title: t('$状态$'),
    render: (status: number) => {
      return <TdStatusSpan status={status} />
    },
  },
]
