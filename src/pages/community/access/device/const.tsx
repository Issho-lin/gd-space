/*
 * @Author: linqibin
 * @Date: 2022-01-17 09:11:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-28 17:16:55
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import type { GrantedListType } from '@/api/community/access/device'
import { Genders } from '@/assets/define/const'
//import { TdWithCopy } from '@/components'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    // width: 160,
  },
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
    // width: 160,
  },
  {
    key: 'deviceName',
    title: '门禁名称',
    ellipsis: true,
    // width: 160,
  },
  {
    key: 'buildName',
    title: '空间位置',
    ellipsis: true,
    // width: 120,
    render: (_text: string) => {
      return _text || '--'
    },
  },
  // {
  //   key: 'longitude',
  //   title: '坐标',
  //   ellipsis: true,
  //   width: 160,
  //   render: (_text: string, record: ListType) => {
  //     const { longitude, latitude } = record
  //     const split = longitude && latitude ? ',' : ''
  //     const lng = longitude || ''
  //     const lat = latitude || ''
  //     const lnglat = lng || lat ? `${lng + split + lat}` : lng + split + lat
  //     return <TdWithCopy padding={32}>{lnglat || '--'}</TdWithCopy>
  //   },
  // },
  {
    key: 'openModeName',
    title: '开门方式',
    ellipsis: true,
    // width: 160,
  },
  {
    key: 'supplierName',
    title: '厂商',
    ellipsis: true,
    // width: 100,
  },
  {
    key: 'accessTypeName',
    title: '门禁类型',
    ellipsis: true,
    // width: 110,
  },
  // {
  //   key: 'deviceStatus',
  //   title: '状态',
  //   ellipsis: true,
  //   width: 100,
  //   render: (status: number) => <DeviceStatusSpan status={status} />,
  //   fixed: 'right' as 'right',
  // },
]

export const grantedClientCloumns = [
  {
    key: 'userName',
    title: '人员姓名',
  },
  {
    key: 'userMobile',
    title: '手机号',
  },
  {
    key: 'gender',
    title: '性别',
    render: (gender: number) => {
      return Genders.find((item) => item.value === gender)?.label
    },
  },
  {
    key: 'userCertificateCode',
    title: '证件号码',
  },
  {
    key: 'userHouseName',
    title: '房屋',
    render: (_text: string, record: GrantedListType) => {
      const { userTypeName, userBuildingName, userHouseName } = record
      return userBuildingName + userHouseName + (userTypeName ? `(${userTypeName})` : '')
    },
  },
  {
    key: 'createTime',
    title: '授权时间',
  },
]

export const grantedStaffColumns = [
  {
    key: 'userName',
    title: '人员姓名',
  },
  {
    key: 'userMobile',
    title: '手机号',
  },
  {
    key: 'gender',
    title: '性别',
    render: (gender: number) => {
      return Genders.find((item) => item.value === gender)?.label
    },
  },
  {
    key: 'userOrgName',
    title: '组织信息',
  },
  {
    key: 'createTime',
    title: '授权时间',
  },
]

export const grantedEnterpriseStaffColumns = [
  {
    key: 'userName',
    title: '人员姓名',
  },
  {
    key: 'userMobile',
    title: '手机号',
  },
  {
    key: 'gender',
    title: '性别',
    render: (gender: number) => {
      return Genders.find((item) => item.value === gender)?.label
    },
  },
  {
    key: 'userOrgName',
    title: '企业名称',
  },
  {
    key: 'createTime',
    title: '授权时间',
  },
]

export const grantedTemporaryColumns = [
  {
    key: 'userName',
    title: '人员姓名',
  },
  {
    key: 'gender',
    title: '性别',
    render: (gender: number) => {
      return Genders.find((item) => item.value === gender)?.label
    },
  },
  {
    key: 'userMobile',
    title: '手机号',
  },
  {
    key: 'userCertificateCode',
    title: '证件号码',
  },
  {
    key: 'userTypeName',
    title: '人员类型',
  },
  {
    key: 'validityTime',
    title: '有效通行时间',
    render: (_text: string, record: GrantedListType) => {
      const { validityStartTime, validityTime } = record
      const start = validityStartTime || ''
      const end = validityTime || ''
      return (
        <>
          {start}
          <br />
          {end}
        </>
      )
    },
  },
  {
    key: 'createTime',
    title: '授权时间',
  },
]

export const detailFormData = [
  {
    key: 1,
    field: 'TEXT',
    label: '设备名称',
    name: 'deviceName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '设备ID',
    name: 'deviceId',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '门禁类型',
    name: 'accessTypeName',
  },
  {
    key: 7,
    field: 'TEXT',
    label: '项目名称',
    name: 'projectName',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '绑定时间',
    name: 'addTime',
  },
  {
    key: 4,
    field: 'TEXT',
    label: '开门方式',
    name: 'openModeName',
  },
  { key: 9, field: 'TEXT', label: '厂商', name: 'supplierName' },
  {
    key: 6,
    field: 'TEXT',
    label: '空间位置',
    name: 'buildName',
  },
  {
    key: 8,
    field: 'TEXT',
    label: '坐标',
    name: 'lnglat',
  },
]
