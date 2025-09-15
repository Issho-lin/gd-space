/*
 * @Author: linqibin
 * @Date: 2022-01-20 11:27:43
 * @LastEditors: linqibin
 * @LastEditTime: 2022-09-26 16:22:42
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { encryptionTel } from '@/utils/format'
import type { ListType } from '@/api/community/access/temporary'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    width: 150,
    ellipsis: true,
  },
  {
    key: 'personName',
    title: '人员姓名',
    width: 100,
    ellipsis: true,
  },
  {
    key: 'genderName',
    title: '性别',
    width: 70,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'personPhone',
    title: '手机号码',
    render: (text: string) => encryptionTel(text),
    width: 130,
    ellipsis: true,
  },
  {
    key: 'certificateTypeName',
    title: '证件类型',
    ellipsis: true,
    width: 90,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'idCard',
    title: '证件号',
    ellipsis: true,
    width: 130,
    render: (text: string) => {
      return encryptionTel(text) || '--'
    },
  },
  {
    key: 'personTypeName',
    title: '人员类型',
    width: 100,
    ellipsis: true,
  },
  {
    key: 'passTime',
    title: '有效通行时间',
    width: 300,
    ellipsis: true,
    render: (_text: string, record: ListType) => {
      return record.passStartTime + '--' + record.passEndTime
    },
  },
]

export const shareForm = [
  {
    key: 1,
    field: 'TEXT',
    label: '访客姓名',
    name: 'personName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '手机号',
    name: 'personPhone',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '有效通行时间',
    name: 'passTime',
  },
  {
    key: 4,
    field: 'TEXT',
    label: '访客链接',
    name: 'link',
  },
]
