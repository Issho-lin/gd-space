/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-19 18:30:41
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResEnrollDetail } from '@/api/zone/activity'
import { generateMapToOptions } from '@/utils/tool'
import { Badge, Space } from 'antd'
import dayjs from 'dayjs'

export enum APPROVE_STATUS {
  pending = 0,
  passed = 1,
  rejected = 2,
  cancelled = 3,
  completed = 4,
}

export const APPROVE_STATUS_MAP = new Map([
  [APPROVE_STATUS.pending, '待审核'],
  [APPROVE_STATUS.passed, '审核通过'],
  [APPROVE_STATUS.rejected, '已驳回'],
  [APPROVE_STATUS.cancelled, '已取消'],
  [APPROVE_STATUS.completed, '已完成'],
])

export const APPROVE_STATUS_OPTIONS = generateMapToOptions(APPROVE_STATUS_MAP)

export const APPROVE_STATUS_BADGE_MAP = new Map([
  [APPROVE_STATUS.pending, 'processing'],
  [APPROVE_STATUS.passed, 'success'],
  [APPROVE_STATUS.rejected, 'error'],
  [APPROVE_STATUS.cancelled, 'default'],
  [APPROVE_STATUS.completed, 'default'],
])

export const ApproveOptions = [
  {
    value: 1,
    label: '审核通过',
  },
  {
    value: 2,
    label: '驳回',
  },
]

export const detailColumns = [
  { key: 'activityName', title: '活动名称' },
  {
    key: 'createTime',
    title: '报名时间',
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  { key: 'userName', title: '报名人姓名' },
  { key: 'userPhone', title: '报名人手机号' },
  { key: 'userCompony', title: '报名人公司' },
  {
    key: 'personInfoList',
    title: '同行人',
    render: (_: any, record: ResEnrollDetail) => {
      const partnerList = record.personInfoList.filter((item) => item.isEnroller === 'N')
      return (
        <Space direction="vertical">
          {partnerList.map((item, idx) => (
            // eslint-disable-next-line react/no-array-index-key
            <div key={idx}>
              {item.personName} | {item.personPhone} | {item.companyName}
            </div>
          ))}
        </Space>
      )
    },
  },
  // {
  //   key: 'approveStatus',
  //   title: '状态',
  //   render: (v: number) => (
  //     <Badge status={APPROVE_STATUS_BADGE_MAP.get(+v) as any} text={APPROVE_STATUS_MAP.get(+v)} />
  //   ),
  // },
]

export const resultColumns = [
  {
    key: 'approveStatus',
    title: '状态',
    render: (v: number) => (
      <Badge status={APPROVE_STATUS_BADGE_MAP.get(+v) as any} text={APPROVE_STATUS_MAP.get(+v)} />
    ),
  },
  { key: 'remark', title: '备注', span: 24 },
]

export const _columns = [
  {
    key: 'activityName',
    title: '活动名称',
    ellipsis: true,
  },
  {
    key: 'personName',
    title: '报名人姓名',
    ellipsis: true,
  },
  {
    key: 'personPhone',
    title: '报名人手机号',
    ellipsis: true,
  },
  // {
  //   key: 'partner',
  //   title: '同行人',
  //   ellipsis: true,
  // },
  {
    key: 'createTime',
    title: '报名时间',
    ellipsis: true,
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'approveStatus',
    title: '状态',
    render: (v: number) => (
      <Badge status={APPROVE_STATUS_BADGE_MAP.get(v) as any} text={APPROVE_STATUS_MAP.get(v)} />
    ),
  },
]
