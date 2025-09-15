/*
 * @Author: linqibin
 * @Date: 2021-12-01 16:22:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-18 11:08:16
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
// import { TdStatusSpan } from '@/components'
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'platform',
  })
}
const prototypeOption = {
  0: t('$新建项目$'),
  1: t('$扩建项目$'),
  2: t('$改建项目$'),
  3: t('$迁建项目$'),
  4: t('$恢复项目$'),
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
    key: 'projectName',
    title: t('$项目名称$'),
    ellipsis: true,
    width: 140,
  },
  {
    key: 'projectCode',
    title: t('$项目编码$'),
    ellipsis: true,
    width: 120,
  },
  {
    key: 'orgName',
    title: t('$所属组织$'),
    ellipsis: true,
    width: 110,
  },
  {
    key: 'projectTypeName',
    title: t('$项目类型$'),
    ellipsis: true,
    width: 120,
  },
  {
    key: 'regionInfo',
    title: t('$项目地址$'),
    ellipsis: true,
    width: 160,
    render: (test: string, record: any) => {
      return test + record.street
    },
  },
  {
    key: 'projectArea',
    title: t('$项目面积（㎡）$'),
    ellipsis: true,
    width: 100,
  },
  // {
  //   key: 'buildingNums',
  //   title: t('$楼栋数$'),
  //   ellipsis: true,
  //   width: 80,
  // },
  // {
  //   key: 'houseNums',
  //   title: t('$房屋数$'),
  //   ellipsis: true,
  //   width: 80,
  // },
  // {
  //   key: 'longitude',
  //   title: '经度',
  //   ellipsis: true,
  //   width: 100,
  // },
  // {
  //   key: 'latitude',
  //   title: '纬度',
  //   ellipsis: true,
  //   width: 100,
  // },
  // {
  //   key: 'status',
  //   title: '状态',
  //   ellipsis: true,
  //   width: 100,
  //   render: (status: number) => {
  //     return <TdStatusSpan status={status} />
  //   },
  // },
]
export const detailInfo = [
  {
    label: t('$项目名称$'),
    value: 'projectName',
  },
  {
    label: t('$项目编号$'),
    value: 'projectCode',
  },
  {
    label: t('$项目类型$'),
    value: 'projectType',
    map: prototypeOption,
  },
  {
    label: t('$关联机构$'),
    value: 'orgName',
  },
  {
    label: t('$地区$'),
    value: 'regionInfo',
  },
  {
    label: t('$详细地址$'),
    value: 'street',
  },
  {
    label: t('$坐标$'),
    value: 'longitude',
    subValue: 'latitude',
  },
  {
    label: t('$楼栋数$'),
    value: 'buildingNums',
  },
  {
    label: t('$房屋数$'),
    value: 'houseNums',
  },
  {
    label: t('$项目面积$'),
    value: 'projectArea',
    unit: 'm²',
  },
  {
    label: t('$项目管理员$'),
    value: 'managerName',
  },
  {
    label: t('$联系电话$'),
    value: 'telephone',
  },
  {
    label: t('$备注$'),
    value: 'remarks',
  },
]
export const authColumns = [
  {
    key: 'employeeName',
    title: t('$姓名$'),
    ellipsis: true,
    width: 100,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'orgName',
    title: t('$所属机构$'),
    ellipsis: true,
    width: 120,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'mobile',
    title: t('$手机号$'),
    ellipsis: true,
    width: 120,
    render: (text: string) => {
      return text || '--'
    },
  },
]
