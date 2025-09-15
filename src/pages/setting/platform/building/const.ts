import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'platform',
  })
}
/*
 * @Author: linqibin
 * @Date: 2021-12-06 15:04:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-04 16:34:36
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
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
    key: 'projectCode',
    title: t('$项目编号$'),
    // width: 120,
    // ellipsis: true,
  },
  {
    key: 'projectName',
    title: t('$项目名称$'),
    // width: 160,
    // ellipsis: true,
  },
  {
    key: 'areaCode',
    title: t('$区域编码$'),
  },
  {
    key: 'buildingCode',
    title: t('$楼栋编号$'),
    // width: 120,
    // ellipsis: true,
  },
  {
    key: 'buildingName',
    title: t('$楼栋名称$'),
    // width: 120,
    // ellipsis: true,
  },
  {
    key: 'houseNumber',
    title: t('$房屋数$'),
    // width: 80,
    // ellipsis: true,
  },
  {
    key: 'aboveGroundFloor',
    title: t('$地上楼层数$'),
  },
  {
    key: 'undergroundFloor',
    title: t('$地下楼层数$'),
  },
  {
    key: 'createTime',
    title: t('$创建时间$'),
    // width: 160,
    // ellipsis: true,
  },
]
