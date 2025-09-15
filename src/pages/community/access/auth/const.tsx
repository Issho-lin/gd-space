/*
 * @Author: linqibin
 * @Date: 2022-01-17 10:29:16
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-26 09:40:28
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon, TdWithCopy } from '@/components'
import { encryptionTel } from '@/utils/format'

export const clientColumns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'clientName',
    title: '人员姓名',
    ellipsis: true,
    width: 80,
  },
  {
    key: 'mobile',
    title: '手机号',
    render: (_text: string) => {
      return encryptionTel(_text)
    },
    ellipsis: true,
    width: 100,
  },
  {
    key: 'genderName',
    title: '性别',
    ellipsis: true,
    width: 50,
  },
  {
    key: 'clientCertificateTypeName',
    title: '证件类型',
    ellipsis: true,
    width: 80,
  },
  {
    key: 'clientCertificateCode',
    title: '证件号',
    ellipsis: true,
    width: 120,
    render: (text: string) => {
      return encryptionTel(text) || '--'
    },
  },
  {
    key: 'buildingName',
    title: '楼栋',
    ellipsis: true,
    width: 90,
  },
  {
    key: 'houseName',
    title: '房屋',
    ellipsis: true,
    width: 90,
  },
  {
    key: 'clientTypeName',
    title: '住户类型',
    ellipsis: true,
    width: 80,
  },
  {
    key: 'registerTypeName',
    title: '来源',
    ellipsis: true,
    width: 80,
  },
]

export const staffColumns = [
  {
    key: 'orgName',
    title: '组织名称',
    ellipsis: true,
    width: 150,
  },
  {
    key: 'employeeName',
    title: '人员姓名',
    ellipsis: true,
    width: 95,
  },
  {
    key: 'mobile',
    title: '手机号',
    render: (_text: string) => {
      return encryptionTel(_text)
    },
    ellipsis: true,
    width: 120,
  },
  {
    key: 'genderName',
    title: '性别',
    ellipsis: true,
    width: 70,
  },
  {
    key: 'certificateTypeName',
    title: '证件类型',
    ellipsis: true,
    width: 70,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'certificateCode',
    title: '证件号',
    ellipsis: true,
    width: 130,
    render: (text: string) => {
      return encryptionTel(text) || '--'
    },
  },
]

export const enterpriseColumns = [
  { key: 'enterpriseUserName', title: '姓名', ellipsis: true },
  { key: 'projectName', title: '所属项目', ellipsis: true },
  { key: 'enterpriseName', title: '所属企业', ellipsis: true },
  { key: 'telephone', title: '手机号' },
]

export const deviceColumns = [
  {
    key: 'deviceName',
    title: '门禁名称',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
  },
  {
    key: 'accessTypeName',
    title: '门禁类型',
    ellipsis: true,
  },
  {
    key: 'openModeName',
    title: '开门方式',
    ellipsis: true,
    render: (text: string, record: { authStatus: number }) => {
      return (
        <div className="text-over-ellipsis">
          {record.authStatus === 0 && <Icon name="alarm2" color="#f9a314" />}
          <TdWithCopy padding={14}>{text}</TdWithCopy>
        </div>
      )
    },
  },
  {
    key: 'authorizationMethodName',
    title: '授权方式',
    width: 90,
    ellipsis: true,
  },
  {
    key: 'createUserName',
    title: '授权人',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '授权时间',
    ellipsis: true,
  },
]

export const ClientRegisterType = [
  {
    value: 0,
    label: '平台',
  },
  {
    value: 1,
    label: '小程序',
  },
]
