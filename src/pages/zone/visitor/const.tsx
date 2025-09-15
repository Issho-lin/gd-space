/*
 * @Author: linqibin
 * @Date: 2024-09-24 09:20:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-22 10:19:58
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { PreviewImg } from '@components'
import { Badge } from 'antd'

export const APPROVAL_STATUS_BADGE_MAP = new Map([
  ['pendingreview', 'processing'],
  ['approved', 'success'],
  ['rejected', 'error'],
  ['expired', 'default'],
  ['cancelled', 'default'],
  ['completed', 'success'],
])

export const _columns = [
  { key: 'projectName', title: '所属项目', ellipsis: true },
  { key: 'nickName', title: '预约人姓名', ellipsis: true },
  { key: 'mobile', title: '手机号' },
  { key: 'visitorCompanyName', title: '被访问公司', ellipsis: true },
  { key: 'visitorPerson', title: '被访问人', ellipsis: true },
  { key: 'visitorPhone', title: '被访问人电话' },
  { key: 'visitTime', title: '访问时间', ellipsis: true },
  {
    key: 'appointmentStatus',
    title: '状态',
    render: (v: string, record: any) => (
      <Badge text={record.appointmentStatusName} status={APPROVAL_STATUS_BADGE_MAP.get(v) as any} />
    ),
  },
]

export const approveFormData = [
  { label: '所属项目', key: 'projectName' },
  { label: '访客姓名', key: 'nickName' },
  { label: '访客手机号', key: 'mobile' },
  { label: '访问时间', key: 'visitTime' },
  { label: '访问公司', key: 'visitorCompanyName' },
  { label: '被访问人', key: 'visitorPerson' },
  { label: '被访问人电话', key: 'visitorPhone' },
  { label: '车牌号', key: 'carNumber' },
  { label: '人脸信息', key: 'faceUrl' },
  { label: '状态', key: 'appointmentStatusName' },
]

export const detailFormData = [
  { label: '所属项目', key: 'projectName' },
  { label: '访客姓名', key: 'nickName' },
  { label: '访客手机号', key: 'mobile' },
  { label: '访问时间', key: 'visitTime' },
  { label: '访问公司', key: 'visitorCompanyName' },
  { label: '被访问人', key: 'visitorPerson' },
  { label: '被访问人电话', key: 'visitorPhone' },
  {
    key: 'appointmentStatus',
    label: '状态',
    render: (v: string, record: any) => (
      <Badge text={record.appointmentStatusName} status={APPROVAL_STATUS_BADGE_MAP.get(v) as any} />
    ),
  },
  {
    key: 'carNumber',
    label: '车牌号',
  },
  {
    key: 'faceUrl',
    label: '人脸信息',
    render: (v: string) => <PreviewImg src={v} />,
  },
]

export const openRecordColumns = [
  // { key: 'projectName', title: '项目名称' },
  // { key: 'userName', title: '访客姓名' },
  { key: 'openModeName', title: '开门方式' },
  { key: 'buildName', title: '位置' },
  { key: 'openTime', title: '开门时间' },
  { key: 'deviceId', title: '设备ID' },
  { key: 'deviceName', title: '设备名称' },
]

export const APPROVAL_OPTIONS = [
  { value: 1, label: '审核通过' },
  { value: 0, label: '驳回' },
]
