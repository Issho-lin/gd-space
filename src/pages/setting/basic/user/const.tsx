/*
 * @Author: linqibin
 * @Date: 2021-12-20 18:32:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-02 16:38:14
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'basic'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'basic',
  })
}

export const _formData = [
  {
    key: '2',
    field: 'TEXT',
    name: 'email',
    label: t('$联系邮箱$'),
    style: {
      paddingLeft: 10,
    },
  },
  {
    key: '3',
    field: 'TEXT',
    name: 'loginName',
    label: t('$账号ID$'),
  },
  {
    key: '4',
    field: 'TEXT',
    name: 'projectNum',
    label: t('$项目数$'),
    style: {
      paddingLeft: 10,
    },
  },
  {
    key: '5',
    field: 'TEXT',
    name: 'mobile',
    label: t('$手机号码$'),
  },
  {
    key: '6',
    field: 'TEXT',
    name: 'lastLoginTime',
    label: t('$最近登录时间$'),
    style: {
      paddingLeft: 10,
    },
  },
]
