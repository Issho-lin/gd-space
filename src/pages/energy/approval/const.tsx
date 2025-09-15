/*
 * @Author: linqibin
 * @Date: 2024-05-14 16:03:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-07 10:56:53
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Badge } from 'antd'
import i18n from 'i18next'

const t = (key: string) => {
  // @ts-ignore
  return i18n.t(`approval.${key}`, { ns: 'energy' })
}

export const APPROVAL_STATUS_MAP = new Map([
  [0, '处理中'],
  [1, '审批通过'],
  [2, '审批驳回'],
  [3, '已取消'],
])

export const APPROVAL_STATUS_BADGE_MAP = new Map([
  [0, 'processing'],
  [1, 'success'],
  [2, 'error'],
  [3, 'default'],
])

export const APPROVAL_TYPE_MAP = new Map([
  ['PLAN_ADD', '新增'],
  ['PLAN_EDIT', '编辑'],
  ['PLAN_DELETE', '删除'],
])

export const _columns = [
  {
    key: 'planName',
    title: t('plan_name'),
    ellipsis: true,
  },
  {
    key: 'approvalType',
    title: t('approval_type'),
    render: (v) => APPROVAL_TYPE_MAP.get(v),
  },
  {
    key: 'planStartDate',
    title: t('planning_cycle'),
    render: (v, record) => `${v}~${record.planEndDate}`,
  },
  {
    key: 'approvalNumber',
    title: t('request_code'),
  },
  {
    key: 'initiatorName',
    title: t('sponsor'),
  },
  {
    key: 'initiationTime',
    title: t('start_time'),
  },
  {
    key: 'approvalStatus',
    title: t('approval_status'),
    render: (v: number) => (
      <Badge text={APPROVAL_STATUS_MAP.get(v)} status={APPROVAL_STATUS_BADGE_MAP.get(v) as any} />
    ),
  },
]

export const approvalInfoColumns = [
  { key: 'approvalTypeName', label: t('approval_type') },
  { key: 'initiatorName', label: t('sponsor') },
  { key: 'initiationTime', label: t('start_time') },
  { key: 'approvalSpendTime', label: t('approval_duration') },
  { key: 'rejectRemark', label: t('approval_remark') },
]
