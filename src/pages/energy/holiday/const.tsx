/*
 * @Author: linqibin
 * @Date: 2024-04-25 15:09:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-15 15:50:10
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tag } from 'antd'
import dayjs from 'dayjs'
import i18n from 'i18next'

const t = (key: string) => {
  return i18n.t(`holiday.${key}`, { ns: 'energy' })
}

export const logColumns = [
  {
    key: 'creatorName',
    title: t('operator'),
  },
  {
    key: 'createTime',
    title: t('operate_time'),
    render: (v) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'operationType',
    title: t('operate_log'),
  },
]

export const steps = [t('step_first'), t('step_second')]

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
