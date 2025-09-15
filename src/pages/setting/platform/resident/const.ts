/*
 * @Author: linqibin
 * @Date: 2021-12-07 16:47:27
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-26 10:20:45
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import {
  ClientTypes,
  CredentialsTypes,
  MaritalStatus,
  Nations,
  Genders,
  Educations,
  HouseUsageStatus,
  // HouseUsageStatus,
} from '@/assets/define/const'
import { encryptionTel } from '@/utils/format'
import { Regs } from '@/utils/check'
import dayjs from 'dayjs'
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
    name: 'mobile',
    label: t('$住户电话$'),
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'clientName',
    label: t('$住户姓名$'),
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'projectName',
    label: t('$项目名称$'),
  },
  {
    key: '4',
    field: 'INPUT',
    name: 'buildingName',
    label: t('$楼栋名称$'),
  },
]
export const _columns = [
  {
    key: 'projectName',
    title: t('$项目名称$'),
    // width: 140,
    // ellipsis: true,
  },
  {
    key: 'clientName',
    title: t('$住户姓名$'),
    // width: 100,
    // ellipsis: true,
  },
  {
    key: 'mobile',
    title: t('$住户电话$'),
    // width: 120,
    // ellipsis: true,
    render: (_text: string) => {
      return encryptionTel(_text)
    },
  },
  {
    key: 'buildingName',
    title: t('$楼栋名称$'),
    // width: 100,
    // ellipsis: true,
  },
  {
    key: 'houseName',
    title: t('$房屋名称$'),
    // width: 100,
    // ellipsis: true,
  },
  {
    key: 'genderName',
    title: t('$性别$'),
    // width: 100,
    // ellipsis: true,
  },
  {
    key: 'clientNation',
    title: t('$民族$'),
    // width: 100,
    // ellipsis: true,
  },
]

export const buildProjectFormData = (data: {
  projectOptions: OptionsType[]
  buildingOptions: OptionsType[]
  houseOptions: OptionsType[]
}) => [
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
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'projectCode',
    label: t('$项目编号$'),
    props: {
      disabled: true,
      placeholder: '',
    },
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
  },
  {
    key: '4',
    field: 'INPUT',
    name: 'buildingCode',
    label: t('$楼栋编号$'),
    props: {
      disabled: true,
      placeholder: '',
    },
  },
  {
    key: '5',
    field: 'SELECT',
    name: 'houseId',
    label: t('$房屋名称$'),
    options: data.houseOptions,
    rules: [
      {
        required: true,
        message: t('$请选择房屋名称$'),
      },
    ],
  },
  {
    key: '6',
    field: 'INPUT',
    name: 'houseCode',
    label: t('$房屋编号$'),
    props: {
      disabled: true,
      placeholder: '',
    },
  },
  {
    key: '7',
    field: 'INPUT',
    name: 'houseArea',
    label: t('$房屋面积$'),
    props: {
      disabled: true,
      placeholder: '',
      addonAfter: 'm²',
    },
  },
  {
    key: '8',
    field: 'SELECT',
    name: 'houseStatus',
    label: t('$使用状态$'),
    options: HouseUsageStatus,
    props: {
      disabled: true,
      placeholder: '',
    },
  },
]
export const projectFormData = [
  {
    key: '1',
    field: 'TEXT',
    name: 'projectId',
    label: t('$项目名称$'),
  },
  {
    key: '2',
    field: 'TEXT',
    name: 'projectCode',
    label: t('$项目编号$'),
  },
  {
    key: '3',
    field: 'TEXT',
    name: 'buildingId',
    label: t('$楼栋名称$'),
  },
  {
    key: '4',
    field: 'TEXT',
    name: 'buildingCode',
    label: t('$楼栋编号$'),
  },
  {
    key: '5',
    field: 'TEXT',
    name: 'houseId',
    label: t('$房屋名称$'),
  },
  {
    key: '6',
    field: 'TEXT',
    name: 'houseCode',
    label: t('$房屋编号$'),
  },
]
export const clientFormData = [
  {
    key: '9',
    field: 'INPUT',
    name: 'clientName',
    label: t('$住户姓名$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '10',
    field: 'SELECT',
    name: 'clientType',
    label: t('$住户类型$'),
    options: ClientTypes,
    rules: [
      {
        required: true,
        message: t('$请选择住户类型$'),
      },
    ],
  },
  {
    key: '11',
    field: 'SELECT',
    name: 'clientCertificateType',
    label: t('$证件类型$'),
    options: CredentialsTypes,
    // rules: [{ required: true, message: '请选择证件类型' }],
  },
  {
    key: '12',
    field: 'INPUT',
    name: 'clientCertificateCode',
    label: t('$证件号码$'),
    // rules: [{ required: true }],
  },
  {
    key: '13',
    field: 'INPUT',
    name: 'mobile',
    label: t('$手机号码$'),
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
  {
    key: '14',
    field: 'SELECT',
    name: 'maritalStatus',
    label: t('$婚姻状态$'),
    options: MaritalStatus,
  },
  {
    key: '15',
    field: 'SELECT',
    name: 'education',
    label: t('$学历$'),
    options: Educations,
  },
  {
    key: '16',
    field: 'INPUT',
    name: 'occupation',
    label: t('$职业$'),
  },
  {
    key: '17',
    field: 'SELECT',
    name: 'clientNation',
    label: t('$民族$'),
    options: Nations,
    // rules: [{ required: true, message: '请选择民族' }],
  },
  {
    key: '18',
    field: 'INPUT',
    name: 'company',
    label: t('$工作单位$'),
  },
  {
    key: '19',
    field: 'SELECT',
    name: 'gender',
    label: t('$性别$'),
    options: Genders,
    // rules: [{ required: true, message: '请选择性别' }],
  },
  {
    key: '20',
    field: 'DATEPICKER',
    name: 'leaseTime',
    label: t('$租约截止$'),
    props: {
      disabledDate: (cur: any) => {
        return cur && dayjs().subtract(1, 'day').isAfter(cur)
      },
    },
  },
]
