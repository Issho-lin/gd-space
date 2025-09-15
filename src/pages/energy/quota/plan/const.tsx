/*
 * @Author: linqibin
 * @Date: 2024-04-25 15:09:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-30 09:35:28
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResQuotaPlanPage } from '@/api/energy/quota'
import { generateMapToOptions } from '@/utils/tool'
import { Badge, Tag, Tooltip } from 'antd'
import { Progress } from 'antd/lib'
import dayjs from 'dayjs'
import i18n from 'i18next'

const t = (key: string) => {
  return i18n.t(`quota.plan.${key}`, { ns: 'energy' })
}

export const PLAN_STATUS_MAP = new Map([
  [0, t('waiting')],
  [1, t('running')],
  [2, t('stoped')],
  [3, t('canceled')],
])

export const PLAN_BADGE_MAP = new Map([
  [0, 'warning'],
  [1, 'processing'],
  [2, 'default'],
  [3, 'error'],
])

export const APPROVAL_STATUS_MAP = new Map([
  [0, t('pending')],
  [1, t('pass')],
  [2, t('reject')],
])

export const _columns = [
  {
    key: 'typeName',
    title: t('energy_type'),
  },
  {
    key: 'planName',
    title: t('plan_name'),
    ellipsis: true,
  },
  // {
  //   key: '3',
  //   title: t('allot_quota'),
  // },
  {
    key: 'planStartDate',
    title: t('start_date'),
  },
  {
    key: 'planEndDate',
    title: t('end_date'),
  },
  {
    key: 'consumeRatio',
    title: t('quota_consume'),
    render: (v: string, record: ResQuotaPlanPage) => {
      const percent = Number(v?.replace('%', '') || 0)
      return (
        <Tooltip
          arrow={false}
          title={
            <div>
              <div>
                {t('total_energy')}：{record.totalEnergy ?? 0}
                {record.unit}
              </div>
              <div>
                {t('actual_energy')}：{record.actualEnergy ?? 0}
                {record.unit}
              </div>
              <div>
                {t('differ_energy')}：{record.differEnergy ?? 0}
                {record.unit}
              </div>
            </div>
          }
        >
          <Progress
            percent={percent}
            size="small"
            trailColor="rgb(240, 240, 240, 0.5)"
            format={() => `${percent}%`}
            status={percent > 100 ? 'exception' : percent === 100 ? 'success' : 'active'}
          />
        </Tooltip>
      )
    },
  },
  {
    key: 'planStatus',
    title: t('plan_status'),
    render: (v: number) => (
      <Badge text={PLAN_STATUS_MAP.get(v)} status={PLAN_BADGE_MAP.get(v) as any} />
    ),
  },
  {
    key: 'approveStatus',
    title: t('approval_status'),
    render: (v: number) => APPROVAL_STATUS_MAP.get(v),
  },
  {
    key: 'createTime',
    title: t('create_time'),
  },
]

export const logColumns = [
  {
    key: 'creatorName',
    title: t('operator'),
  },
  {
    key: 'createTime',
    title: t('operate_time'),
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    key: 'operationType',
    title: t('operate_type'),
  },
]

export const steps = [t('step_first'), t('step_second')]

export const SPLIT_MODE_MAP = new Map([
  [0, t('split_by_time')],
  [1, t('split_by_weight')],
])

export const SPLIT_MODE_OPTIONS = generateMapToOptions(SPLIT_MODE_MAP)

export const planInfoColumns = [
  { key: 'planName', label: t('plan_name') },
  { key: 'energyTypeName', label: t('energy_type') },
  { key: 'energyModelSubItemName', label: t('quota_item') },
  { key: 'planDate', label: t('plan_time') },
  { key: 'totalEnergy', label: t('energy_total') },
  { key: 'splitTypeName', label: t('split_mode') },
]

export const CALENDAR_VIEW_MODE_OPTIONS = [
  { label: t('day_view'), value: 'month' },
  { label: t('month_view'), value: 'year' },
]

export const MONTH_MAP = [
  i18n.t('Jan.', { ns: 'common' }),
  i18n.t('Feb.', { ns: 'common' }),
  i18n.t('Mar.', { ns: 'common' }),
  i18n.t('Apr.', { ns: 'common' }),
  i18n.t('May.', { ns: 'common' }),
  i18n.t('Jun.', { ns: 'common' }),
  i18n.t('Jul.', { ns: 'common' }),
  i18n.t('Aug.', { ns: 'common' }),
  i18n.t('Sep.', { ns: 'common' }),
  i18n.t('Oct.', { ns: 'common' }),
  i18n.t('Nov.', { ns: 'common' }),
  i18n.t('Dec.', { ns: 'common' }),
]

export const TAG_MAP = new Map([
  [
    'weekday',
    <Tag key="weekday" bordered={false}>
      {t('weekday')}
    </Tag>,
  ],
  [
    'weekend',
    <Tag key="weekend" bordered={false} color="blue">
      {t('weekend')}
    </Tag>,
  ],
  [
    'holiday',
    <Tag key="holiday" bordered={false} color="orange">
      {t('holiday')}
    </Tag>,
  ],
])

export const DATE_TYPE_MAP = new Map([
  ['weekday', 0],
  ['weekend', 1],
  ['holiday', 2],
])

export const MODEL_OPTIONS = [
  { value: 1, label: '模型一' },
  { value: 2, label: '模型二' },
]

export const getModelItemName = (data: any[], ids: number[], list: string[] = [], idx = 0) => {
  data?.forEach((item) => {
    if (item.value === ids[idx]) {
      list[idx] = item.label
    }
    if (item.children?.length) {
      getModelItemName(item.children, ids, list, idx + 1)
    }
  })
  return list
}
