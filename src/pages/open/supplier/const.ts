/*
 * @Author: linqibin
 * @Date: 2021-12-16 11:17:17
 * @LastEditors: liuyue
 * @LastEditTime: 2022-03-25 10:24:00
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { SupplierTypes } from '@/assets/define/const'
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'open'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'open',
  })
}
export const _columns = [
  {
    key: 'supplierCode',
    title: t('$厂商编号$'),
    ellipsis: true,
  },
  {
    key: 'supplierName',
    title: t('$厂商名称$'),
    ellipsis: true,
  },
  {
    key: 'supplierType',
    title: t('$厂商类型$'),
    ellipsis: true,
    render: (text: number) => {
      const supplierType = SupplierTypes.find((item) => item.value === text)
      return supplierType?.label
    },
  },
  {
    key: 'projectName',
    title: t('$应用渠道$'),
    ellipsis: true,
  },
  {
    key: 'applicationKey',
    title: t('$应用Key$'),
    ellipsis: true,
  },
  {
    key: 'applicationPassword',
    title: t('$应用密钥$'),
    ellipsis: true,
  },
  {
    key: 'requestUrl',
    title: t('$请求url$'),
    ellipsis: true,
  },
  {
    key: 'remark',
    title: t('$备注$'),
    ellipsis: true,
  },
]
export const formData = [
  {
    key: '1',
    field: 'INPUT',
    name: 'supplierCode',
    label: t('$厂商编号$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '2',
    field: 'SELECT',
    name: 'supplierType',
    label: t('$厂商类型$'),
    options: SupplierTypes,
    rules: [
      {
        required: true,
        message: t('$请选择厂商类型$'),
      },
    ],
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'supplierName',
    label: t('$厂商名称$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '5',
    field: 'INPUT',
    name: 'applicationKey',
    label: t('$应用Key$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '6',
    field: 'INPUT',
    name: 'applicationPassword',
    label: t('$应用秘钥$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '7',
    field: 'INPUT',
    name: 'requestUrl',
    label: t('$请求url$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  // {
  //   key: '4',
  //   field: 'TREESELECT',
  //   name: 'authorizedProject',
  //   label: '授权项目',
  //   treeData: data.projectData,
  //   props: {
  //     treeCheckable: true,
  //     maxTagCount: 1,
  //     popupMatchSelectWidth: true,
  //   },
  //   rules: [{ required: true }],
  // },
]
