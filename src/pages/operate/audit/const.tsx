/*
 * @Author: linqibin
 * @Date: 2022-08-05 09:07:19
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-22 15:57:00
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import AuditStatusSpan from './status'
import type { ClientApproveType } from '@/api/operate/clientAudit'

export const AuditStatus = [
  {
    value: 0,
    label: '待审核',
  },
  {
    value: 1,
    label: '已通过',
  },
  {
    value: 2,
    label: '不通过',
  },
]

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'clientName',
    title: '姓名',
  },
  {
    key: 'genderName',
    title: '性别',
  },
  {
    key: 'mobile',
    title: '手机号',
  },
  {
    key: 'buildName',
    title: '楼栋名称',
  },
  {
    key: 'roomName',
    title: '房屋名称',
  },
  {
    key: 'clientTypeName',
    title: '住户类型',
  },
  {
    key: 'createTime',
    title: '创建时间',
  },
]

export const ApproveOptions = [
  {
    value: 1,
    label: '审核通过',
  },
  {
    value: 2,
    label: '审核不通过',
  },
]

export const formData = [
  {
    key: 2,
    field: 'TEXT',
    name: 'clientName',
    label: '姓名',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 4,
    field: 'TEXT',
    name: 'mobile',
    label: '手机号',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'buildName',
    label: '楼栋名称',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 6,
    field: 'TEXT',
    name: 'roomName',
    label: '房屋名称',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 7,
    field: 'TEXT',
    name: 'clientTypeName',
    label: '住户类型',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 3,
    field: 'TEXT',
    name: 'genderName',
    label: '性别',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 8,
    field: 'TEXT',
    name: 'createTime',
    label: '创建时间',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
]

export const logColumns = [
  {
    key: 'clientName',
    ellipsis: true,
    title: '姓名',
    width: 80,
  },
  {
    key: 'mobile',
    title: '手机号',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'clientTypeName',
    title: '住户类型',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'genderName',
    title: '性别',
    ellipsis: true,
    width: 60,
  },
  {
    key: 'approveStatusName',
    title: '审核状态',
    ellipsis: true,
    width: 100,
    render: (text: string, record: ClientApproveType) => {
      return <AuditStatusSpan status={record.approveStatus} label={text} />
    },
  },
  {
    key: 'unpassReason',
    title: '备注',
    ellipsis: true,
    width: 110,
  },
  {
    key: 'approvePerson',
    title: '审核人',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'approveTime',
    title: '审核时间',
    ellipsis: true,
    width: 160,
  },
]
