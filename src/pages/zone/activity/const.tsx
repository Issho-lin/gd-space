/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-19 16:51:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { type ResActivityPage } from '@/api/zone/activity'
import { generateMapToOptions } from '@/utils/tool'
import { Icon, PreviewImg } from '@components'
import { useFilters } from '@hooks'
import { Badge, Checkbox, Space, Tag, Typography } from 'antd'
import Link from 'antd/es/typography/Link'
import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './detail.module.less'

export enum ACTIVITY_STATUS {
  NotStarted = 0,
  InProgress = 1,
  End = 2,
}

export enum PUBLISH_STATUS {
  Published = 0,
  UnPublished = 1,
}

export const ACTIVITY_STATUS_MAP = new Map([
  [ACTIVITY_STATUS.NotStarted, '未开始'],
  [ACTIVITY_STATUS.InProgress, '进行中'],
  [ACTIVITY_STATUS.End, '已结束'],
])

export const PUBLISH_STATUS_MAP = new Map([
  [PUBLISH_STATUS.Published, '已发布'],
  [PUBLISH_STATUS.UnPublished, '未发布'],
])

export const ACTIVITY_STATUS_OPTIONS = generateMapToOptions(ACTIVITY_STATUS_MAP)

export const ACTIVITY_STATUS_BADGE_MAP = new Map([
  [ACTIVITY_STATUS.NotStarted, 'warning'],
  [ACTIVITY_STATUS.InProgress, 'processing'],
  [ACTIVITY_STATUS.End, 'default'],
])

export const CONDITION_SET_MAP = new Map([
  [0, '普通用户'],
  [1, '企业员工'],
])

export const CONDITION_SET_OPTIONS = generateMapToOptions(CONDITION_SET_MAP)

export function useColumnData() {
  const navigate = useNavigate()
  const [activityStatus, setActivityStatus] = useState<number>(-1)

  const handleApplicantsClick = useCallback(
    (id: number) => {
      navigate(location.pathname + '/1?activityId=' + id)
    },
    [navigate],
  )

  const handleActualClick = useCallback(
    (id: number) => {
      navigate(location.pathname + '/2?activityId=' + id)
    },
    [navigate],
  )

  const [columnData] = useFilters({
    _columns: [
      {
        key: 'projectName',
        title: '所属项目',
        ellipsis: true,
      },
      {
        key: 'activityName',
        title: '活动名称',
        ellipsis: true,
      },
      {
        key: 'activityCode',
        title: '活动编码',
        ellipsis: true,
      },
      {
        key: 'activityStartTime',
        title: '活动时间',
        width: 300,
        render: (_v: string, record: ResActivityPage) =>
          `${record.activityStartTime}~${record.activityEndTime}`,
      },
      {
        key: 'enrollStartTime',
        title: '报名时间',
        width: 300,
        render: (_v: string, record: ResActivityPage) => {
          if (record.enrollStartTime && record.enrollEndTime) {
            return `${record.enrollStartTime}~${record.enrollEndTime}`
          }
          return '--'
        },
      },
      {
        key: 'enrollCount',
        title: '报名人数',
        ellipsis: true,
        render: (text: number, record: { id: number }) => {
          return (
            <Link
              onClick={() => handleApplicantsClick(record.id)}
              style={{ color: text !== 0 ? '#2F73E6' : '#000' }}
            >
              {text}
            </Link>
          )
        },
      },
      {
        key: 'actualCount',
        title: '实际参与人数',
        ellipsis: true,
        render: (text: number, record: { id: number }) => {
          return (
            <Link
              onClick={() => handleActualClick(record.id)}
              style={{ color: text !== 0 ? '#2F73E6' : '#000' }}
            >
              {text}
            </Link>
          )
        },
      },
      {
        key: 'publishStatus',
        title: '发布状态',
        render: (v: number) => (
          <Typography.Text type={v === PUBLISH_STATUS.Published ? 'success' : 'secondary'}>
            {PUBLISH_STATUS_MAP.get(v)}
          </Typography.Text>
        ),
      },
      {
        key: 'activityStatus',
        title: '活动状态',
        filters: ACTIVITY_STATUS_OPTIONS,
        filterVal: activityStatus,
        onFilter: setActivityStatus,
        render: (v: number) => (
          <Badge
            status={ACTIVITY_STATUS_BADGE_MAP.get(v) as any}
            text={ACTIVITY_STATUS_MAP.get(v)}
          />
        ),
      },
    ],
  })

  return { columnData, activityStatus, setActivityStatus }
}

export const activityInfoColumns = [
  { key: 'projectName', label: '所属项目' },
  { key: 'activityName', label: '活动名称' },
  { key: 'activityAddress', label: '活动地址' },
  {
    key: 'activityStartTime',
    label: '活动时间',
    render: (_v: string, record: ResActivityPage) =>
      `${record.activityStartTime}~${record.activityEndTime}`,
  },
  {
    key: 'conditionSet',
    label: '参与条件设置',
    render: (v: number) => {
      if (v === 2) {
        return (
          <Space>
            {CONDITION_SET_OPTIONS.map((item) => (
              <Checkbox key={item.value} checked>
                {item.label}
              </Checkbox>
            ))}
          </Space>
        )
      }
      return <Checkbox checked>{CONDITION_SET_MAP.get(v)}</Checkbox>
    },
  },
  {
    key: 'isSignIn',
    label: '是否需要签到',
    render: (v: number) => {
      return <Checkbox checked>{v === 1 ? '是' : '否'}</Checkbox>
    },
  },
  {
    key: 'activityImage',
    label: '活动图片',
    span: 24,
    render: (v: string, _: ResActivityPage, imagePath: string) => {
      if (!v) {
        return '--'
      }
      const imageList = v.split(',')
      return (
        <Space>
          {imageList.map((item) => (
            <PreviewImg key={item} src={imagePath + item} />
          ))}
        </Space>
      )
    },
  },
  {
    key: 'activityMethod',
    label: '活动方式',
    span: 24,
    render: (v: string) => <div dangerouslySetInnerHTML={{ __html: v }} className={styles.rich} />,
  },
  {
    key: 'activityNotice',
    label: '活动须知',
    span: 24,
  },
]

export const enrollSettingCoulmns = [
  {
    key: 'isEnroll',
    label: '是否需要报名',
    render: (v: number) => {
      return <Checkbox checked>{v === 1 ? '是' : '否'}</Checkbox>
    },
  },
  {
    key: 'personLimit',
    label: '报名人数上限',
  },
  {
    key: 'enrollStartTime',
    label: '报名时间',
    render: (_v: string, record: ResActivityPage) => {
      if (record.enrollStartTime && record.enrollEndTime) {
        return `${record.enrollStartTime}~${record.enrollEndTime}`
      }
      return '--'
    },
  },
  {
    key: 'isApprove',
    label: '是否需要审批',
    render: (v: number) => {
      return <Checkbox checked>{v === 1 ? '是' : '否'}</Checkbox>
    },
  },
  {
    key: 'approvePersonList',
    label: '审批人',
    render: (v: ResActivityPage['approvePersonList']) => {
      return (
        <Space>
          {v.map((item) => (
            <Tag
              key={item.userId}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
              style={{ marginBottom: 6 }}
            >
              {item.userName}
            </Tag>
          ))}
        </Space>
      )
    },
  },
]
