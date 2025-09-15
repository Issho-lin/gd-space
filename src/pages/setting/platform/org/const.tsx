/*
 * @Author: linqibin
 * @Date: 2021-12-02 11:33:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-04 14:48:28
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

//import { TdStatusSpan } from '@/components'

import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'platform',
  })
}

export const filtersOptions = [
  {
    value: 1,
    label: t('$已启用$'),
  },
  {
    value: 0,
    label: t('$已禁用$'),
  },
]
export const _columns = [
  {
    key: 'orgName',
    title: t('$机构名称$'),
    ellipsis: true,
    // width: 140,
  },
  // {
  //   key: 'status',
  //   title: '状态',
  //   render: (status: number) => {
  //     return <TdStatusSpan status={status} />
  //   },
  // },
  {
    key: 'parentName',
    title: t('$上级机构$'),
    ellipsis: true,
    // width: 140,
  },
]

export const statusOptions = [
  {
    value: 1,
    label: t('$已启用$'),
  },
  {
    value: 0,
    label: t('$已禁用$'),
  },
]
