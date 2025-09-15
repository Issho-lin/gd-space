/*
 * @Author: liuyue
 * @Date: 2023-02-02 11:38:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-04 14:38:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'platform',
  })
}

export const formData = [
  {
    key: '1',
    field: 'INPUT',
    name: 'projectCode',
    label: t('$项目编号$'),
    style: {
      width: 150,
    },
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'projectName',
    label: t('$项目名称$'),
    style: {
      width: 150,
    },
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'buildingCode',
    label: t('$楼栋编号$'),
    style: {
      width: 150,
    },
  },
  {
    key: '4',
    field: 'INPUT',
    name: 'buildingName',
    label: t('$楼栋名称$'),
    style: {
      width: 150,
    },
  },
]
export const _columns = [
  {
    key: 'projectName',
    title: t('$项目名称$'),
    ellipsis: true,
  },
  {
    key: 'buildingCode',
    title: t('$楼栋编号$'),
    ellipsis: true,
  },
  {
    key: 'buildingName',
    title: t('$楼栋名称$'),
    ellipsis: true,
  },
  {
    key: 'currentFloor',
    title: t('$楼层$'),
  },
  {
    key: 'floorName',
    title: t('$楼层名称$'),
    ellipsis: true,
  },
  {
    key: 'floorCode',
    title: t('$楼层编号$'),
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: t('$创建时间$'),
    ellipsis: true,
  },
  {
    key: 'createName',
    title: t('$创建人$'),
    ellipsis: true,
  },
]
