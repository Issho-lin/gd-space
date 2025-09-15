/*
 * @Author: linqibin
 * @Date: 2021-12-06 18:17:02
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-17 17:10:54
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import {
  HouseTypes,
  HouseUsageStatus,
  ClientTypes,
  CredentialsTypes,
  Genders,
} from '@/assets/define/const'
import { Regs } from '@/utils/check'
import { encryptionTel } from '@/utils/format'
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'platform'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'platform',
  })
}
export const filterFormData = [
  {
    key: '1',
    field: 'INPUT',
    name: 'projectName',
    label: t('$项目名称$'),
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'houseName',
    label: t('$房屋名称$'),
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'houseCode',
    label: t('$房屋编号$'),
  },
  {
    key: '4',
    field: 'INPUT',
    name: 'buildingName',
    label: t('$楼栋名称$'),
  },
]
export const buildHouseFormData = (data: {
  projectOptions: any[]
  buildingOptions: any[]
  floorOptions: any[]
  isText?: boolean
  isAdd?: boolean
  isDeviceHouse?: boolean
}) => {
  let Fileds = [
    {
      key: '1',
      field: 'SELECT',
      name: 'projectId',
      label: t('$项目名称$'),
      options: data.projectOptions,
      rules: [
        {
          required: true,
          message: t('$请选择项目名称$'),
        },
      ],
      isDeviceHouseItem: true,
    },
    {
      key: '2',
      field: 'INPUT',
      name: 'projectCode',
      label: t('$项目编号$'),
      props: {
        disabled: true,
        placeholder: t('$自动生成项目编码$'),
      },
      isDeviceHouseItem: true,
    },
    {
      key: '3',
      field: 'SELECT',
      name: 'buildingId',
      label: t('$楼栋名称$'),
      options: data.buildingOptions,
      rules: [
        {
          required: true,
          message: t('$请选择楼栋名称$'),
        },
      ],
      isDeviceHouseItem: true,
    },
    {
      key: '4',
      field: 'SELECT',
      name: 'floorId',
      label: t('$楼层名称$'),
      options: data.floorOptions,
      rules: [
        {
          required: true,
        },
      ],
      isDeviceHouseItem: true,
    },
    {
      key: '5',
      field: 'SELECT',
      name: 'houseType',
      label: t('$房屋类型$'),
      options: HouseTypes,
      rules: [
        {
          required: true,
          message: t('$请选择房屋类型$'),
        },
      ],
      isDeviceHouseItem: true,
    },
    {
      key: '6',
      field: 'INPUT',
      name: 'houseName',
      label: t('$房屋名称$'),
      rules: [
        {
          required: true,
        },
      ],
      isDeviceHouseItem: true,
    },
    {
      key: '7',
      field: 'INPUT',
      name: 'houseCode',
      label: t('$房屋编号$'),
      isDeviceHouseItem: false,
    },
    {
      key: '8',
      field: 'INPUT',
      name: 'houseArea',
      label: t('$房屋面积$'),
      rules: [
        {
          pattern: Regs.figure,
          message: t('$面积应为不小于0的有效数字$'),
        },
      ],
      props: {
        addonAfter: 'm²',
      },
      isDeviceHouseItem: false,
    },
    {
      key: '9',
      field: 'SELECT',
      name: 'houseStatus',
      label: t('$使用状态$'),
      options: HouseUsageStatus,
      isDeviceHouseItem: false,
    },
    {
      key: '10',
      field: 'INPUT',
      name: 'thirdPartyHouseCode',
      label: t('$外部房号$'),
      isDeviceHouseItem: false,
    },
  ]
  if (data.isText) {
    Fileds = Fileds.map((item) => ({
      ...item,
      isText: true,
    }))
  } else if (!data.isAdd) {
    Fileds = Fileds.map((item, index) => ({
      ...item,
      isText: index < 3 || index === 4,
    }))
  } else if (data.isDeviceHouse) {
    Fileds = Fileds.filter((item) => item.isDeviceHouseItem)
  }
  return Fileds
}
export const clientFormData = [
  {
    key: '1',
    field: 'INPUT',
    name: 'clientName',
    label: t('$住户姓名$'),
    required: true,
  },
  {
    key: '2',
    field: 'SELECT',
    name: 'clientType',
    label: t('$住户类型$'),
    options: ClientTypes,
    required: true,
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'mobile',
    label: t('$手机号码$'),
    required: true,
  },
  {
    key: '4',
    field: 'SELECT',
    name: 'gender',
    label: t('$性别$'),
    options: Genders,
    required: false,
  },
  {
    key: '5',
    field: 'SELECT',
    name: 'clientCertificateType',
    label: t('$证件类型$'),
    options: CredentialsTypes,
    required: false,
  },
  {
    key: '6',
    field: 'INPUT',
    name: 'clientCertificateCode',
    label: t('$证件号$'),
    required: false,
  },
]
export const _columns = [
  {
    key: 'projectName',
    title: t('$项目名称$'),
    ellipsis: true,
    width: 150,
  },
  {
    key: 'projectCode',
    title: t('$项目编号$'),
    ellipsis: true,
    width: 150,
  },
  {
    key: 'buildingName',
    title: t('$楼栋名称$'),
    ellipsis: true,
    width: 100,
  },
  {
    key: 'floorName',
    title: t('$楼层名称$'),
    ellipsis: true,
    width: 100,
  },
  {
    key: 'houseCode',
    title: t('$房屋编号$'),
    ellipsis: true,
    width: 150,
  },
  {
    key: 'houseName',
    title: t('$房屋名称$'),
    ellipsis: true,
    width: 120,
  },
  {
    key: 'clientName',
    title: t('$住户姓名$'),
    ellipsis: true,
    width: 100,
    render: (_text: string, record: any) => {
      const { clientPageVOList } = record
      if (!Array.isArray(clientPageVOList)) {
        return ''
      }
      // 业主
      const owner = clientPageVOList?.find((item: { clientType: number }) => item.clientType === 0)
      return owner ? owner.clientName : clientPageVOList[0]?.clientName
    },
  },
  {
    key: 'mobile',
    title: t('$手机号码$'),
    ellipsis: true,
    width: 120,
    render: (_text: string, record: any) => {
      const { clientPageVOList } = record
      if (!Array.isArray(clientPageVOList)) {
        return ''
      }
      // 业主
      const owner = clientPageVOList?.find((item: { clientType: number }) => item.clientType === 0)
      return owner ? encryptionTel(owner.mobile) : encryptionTel(clientPageVOList[0]?.mobile)
    },
  },
  {
    key: 'clientType',
    title: t('$住户类型$'),
    ellipsis: true,
    width: 100,
    render: (_text: string, record: any) => {
      const { clientPageVOList } = record
      if (!Array.isArray(clientPageVOList)) {
        return ''
      }
      // 业主
      const owner = clientPageVOList?.find((item: { clientType: number }) => item.clientType === 0)
      const type = owner ? owner.clientType : clientPageVOList[0]?.clientType
      return ClientTypes.find((item) => item.value === type)?.label
    },
  },
  {
    key: 'createTime',
    title: t('$创建时间$'),
    width: 170,
    ellipsis: true,
  },
]
