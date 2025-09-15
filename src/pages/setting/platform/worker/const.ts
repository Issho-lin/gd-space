/*
 * @Author: linqibin
 * @Date: 2021-12-17 11:34:23
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-11 08:51:40
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { encryptionTel } from '@/utils/format'
import { Regs } from '@/utils/check'
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'platform',
  })
}
export const buildFilterFormData = () => {
  return [
    {
      key: '1',
      field: 'INPUT',
      name: 'workerName',
      label: t('$用户姓名$'),
    },
    {
      key: '2',
      field: 'INPUT',
      name: 'mobile',
      label: t('$手机号码$'),
    },
    {
      key: '3',
      field: 'DATEPICKER.RANGE',
      name: 'registerTime',
      label: t('$注册时间$'),
    },
  ]
}
export const _columns = [
  {
    key: 'workerCode',
    title: t('$用户ID$'),
  },
  {
    key: 'mobile',
    title: t('$手机号码$'),
    render: (_text: string) => {
      return encryptionTel(_text)
    },
  },
  {
    key: 'workerName',
    title: t('$用户姓名$'),
  },
  {
    key: 'roleName',
    title: t('$角色$'),
  },
  {
    key: 'projectNames',
    title: t('$项目$'),
    ellipsis: true,
  },
]
export const buildFormData = (data: { roleOptions: OptionsType[] }) => {
  return [
    {
      key: '1',
      field: 'INPUT',
      name: 'mobile',
      label: t('$用户手机号$'),
      rules: [
        {
          required: true,
        },
        {
          pattern: Regs.mobile,
          message: t('$手机号码格式错误$'),
        },
      ],
    },
    // {
    //   key: '2',
    //   field: 'INPUT',
    //   name: 'password',
    //   label: '密码'
    // },
    {
      key: '3',
      field: 'INPUT',
      name: 'workerName',
      label: t('$用户姓名$'),
      rules: [
        {
          required: true,
        },
      ],
    },
    {
      key: '4',
      field: 'SELECT',
      name: 'roleId',
      label: t('$角色$'),
      options: data.roleOptions,
      rules: [
        {
          required: true,
          message: t('$请选择角色$'),
        },
      ],
    },
  ]
}
