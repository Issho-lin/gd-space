/*
 * @Author: linqibin
 * @Date: 2022-09-19 08:51:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-03 08:40:02
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import AuditStatusSpan from '@/pages/operate/audit/status'
import type { InviteLogType } from '@/api/community/access/record'

export const _columns = [
  {
    key: 'personName',
    title: '姓名',
  },
  {
    key: 'personPhone',
    title: '手机号',
  },
  {
    key: 'personTypeName',
    title: '访客类型',
  },
  {
    key: 'projectName',
    title: '拜访小区',
  },
  {
    key: 'userName',
    title: '邀请人',
  },
  {
    key: 'createTime',
    title: '邀请时间',
  },
  {
    key: 'passTime',
    title: '有效通行时间',
  },
  {
    key: 'passTypeName',
    title: '状态',
    render: (text: string, record: InviteLogType) => {
      return <AuditStatusSpan status={record.passType} label={text} />
    },
  },
]

export const formData = [
  {
    key: 2,
    field: 'TEXT',
    name: 'personName',
    label: '姓名',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 4,
    field: 'TEXT',
    name: 'personPhone',
    label: '手机号',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'personTypeName',
    label: '访客类型',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 6,
    field: 'TEXT',
    name: 'projectName',
    label: '拜访小区',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 9,
    field: 'TEXT',
    name: 'buildName',
    label: '位置',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },

  {
    key: 7,
    field: 'TEXT',
    name: 'userName',
    label: '邀请人',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  {
    key: 3,
    field: 'TEXT',
    name: 'createTime',
    label: '邀请时间',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
  // {
  //   key: 8,
  //   field: 'TEXT',
  //   name: 'passTime',
  //   label: '有效通行时间',
  //   itemStyle: {
  //     marginBottom: 2,
  //     marginTop: 2,
  //   },
  // },
  {
    key: 1,
    field: 'TEXT',
    name: 'passTypeName',
    label: '状态',
    itemStyle: {
      marginBottom: 2,
      marginTop: 2,
    },
  },
]

export const openLogColumns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'userName',
    title: '用户姓名',
  },
  {
    key: 'userTypeName',
    title: '用户类型',
  },
  {
    key: 'openModeName',
    title: '开门方式',
  },
  {
    key: 'buildName',
    title: '位置',
  },
  {
    key: 'openTime',
    title: '开门时间',
  },
  {
    key: 'deviceId',
    title: '设备ID',
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
]
