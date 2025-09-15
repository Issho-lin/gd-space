/*
 * @Author: linqibin
 * @Date: 2021-12-13 14:07:46
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-12 16:09:27
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Educations, CredentialsTypes, Genders } from '@/assets/define/const'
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
    name: 'orgName',
    label: t('$机构$'),
    style: {
      width: 160,
    },
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'employeeJob',
    label: t('$职务$'),
    style: {
      width: 160,
    },
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'employeeInfo',
    label: '',
    style: {
      width: 300,
      height: 32,
    },
    props: {
      placeholder: t('$请输入手机号码、员工姓名、证件号码$'),
      prefix: <i className="iconfont icon-search" />,
    },
  },
]
export const _columns = [
  {
    key: 'employeeCode',
    title: t('$工号$'),
    ellipsis: true,
  },
  {
    key: 'employeeName',
    title: t('$员工姓名$'),
    ellipsis: true,
  },
  {
    key: 'mobile',
    title: t('$手机号码$'),
    ellipsis: true,
    render: (_text: string) => {
      return encryptionTel(_text)
    },
  },
  {
    key: 'orgName',
    title: t('$机构$'),
    ellipsis: true,
  },
  {
    key: 'employeeJob',
    title: t('$职务$'),
    ellipsis: true,
  },
  {
    key: 'employeeEducation',
    title: t('$学历$'),
    ellipsis: true,
    render: (text: number) => {
      return Educations.find((item) => item.value === text)?.label
    },
  },
  {
    key: 'postEmployeeRelDTOs',
    title: t('$岗位$'),
    ellipsis: true,
    render: (record: any) => {
      return record?.[0]?.postName
    },
  },
]
export const buildFormData = (orgTree: any) => [
  {
    key: '1',
    field: 'INPUT',
    name: 'employeeName',
    label: t('$员工姓名$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'employeeJob',
    label: t('$职务$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '3',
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
    key: '4',
    field: 'TREESELECT',
    name: 'employeeOrg',
    label: t('$机构$'),
    treeData: orgTree,
    rules: [
      {
        required: true,
        message: t('$请选择机构$'),
      },
    ],
    props: {
      treeDefaultExpandAll: true,
    },
  },
  {
    key: '5',
    field: 'SELECT',
    name: 'certificateType',
    label: t('$证件类型$'),
    options: CredentialsTypes,
    rules: [
      {
        required: true,
        message: t('$请选择证件类型$'),
      },
    ],
  },
  {
    key: '6',
    field: 'INPUT',
    name: 'certificateCode',
    label: t('$证件号码$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '7',
    field: 'INPUT',
    name: 'employeeCode',
    label: t('$工号$'),
    props: {
      disabled: true,
      placeholder: t('$自动生成$'),
    },
  },
  {
    key: '8',
    field: 'SELECT',
    name: 'gender',
    label: t('$性别$'),
    options: Genders,
    rules: [
      {
        required: true,
        message: t('$请选择性别$'),
      },
    ],
  },
  {
    key: '9',
    field: 'DATEPICKER',
    name: 'birthday',
    label: t('$出生日期$'),
    rules: [
      {
        required: true,
        message: t('$请选择出生日期$'),
      },
    ],
  },
  {
    key: '10',
    field: 'INPUT',
    name: 'nativePlace',
    label: t('$籍贯$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '11',
    field: 'INPUT',
    name: 'address',
    label: t('$住址$'),
    rules: [
      {
        required: true,
      },
    ],
  },
  {
    key: '12',
    field: 'SELECT',
    name: 'employeeEducation',
    label: t('$学历$'),
    options: Educations,
    rules: [
      {
        required: true,
        message: t('$请选择学历$'),
      },
    ],
  },
]
export const detailData = [
  {
    key: 1,
    field: 'TEXT',
    label: t('$工号$'),
    name: 'employeeCode',
  },
  {
    key: 2,
    field: 'TEXT',
    label: t('$姓名$'),
    name: 'employeeName',
  },
  {
    key: 3,
    field: 'TEXT',
    label: t('$手机号码$'),
    name: 'mobile',
  },
  {
    key: 4,
    field: 'TEXT',
    label: t('$机构$'),
    name: 'orgName',
  },
  {
    key: 5,
    field: 'TEXT',
    label: t('$职务$'),
    name: 'employeeJob',
  },
  {
    key: 6,
    field: 'TEXT',
    label: t('$证件类型$'),
    name: 'certificateTypeName',
  },
  {
    key: 7,
    field: 'TEXT',
    label: t('$证件号码$'),
    name: 'certificateCode',
  },
  {
    key: 8,
    field: 'TEXT',
    label: t('$籍贯$'),
    name: 'nativePlace',
  },
  {
    key: 9,
    field: 'TEXT',
    label: t('$出生日期$'),
    name: 'birthday',
  },
  {
    key: 10,
    field: 'TEXT',
    label: t('$住址$'),
    name: 'address',
  },
  {
    key: 11,
    field: 'TEXT',
    label: t('$学历$'),
    name: 'employeeEducationName',
  },
  {
    key: 12,
    field: 'TEXT',
    label: t('$岗位$'),
    name: 'postName',
  },
]
