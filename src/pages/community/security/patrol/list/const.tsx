/*
 * @Author: linqibin
 * @Date: 2022-04-06 10:25:02
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-21 19:04:34
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { PatrolModeTypes } from '@/assets/define/const'
import type { PatrolJobListType } from '@/api/community/security/patrol'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    width: 160,
    ellipsis: true,
  },
  {
    key: 'name',
    title: '任务名称',
    width: 160,
    ellipsis: true,
  },
  {
    key: 'type',
    title: '巡更类型',
    width: 120,
    render: (text: number) => {
      return PatrolModeTypes.find((item) => item.value === text)?.label
    },
  },
  {
    key: 'jobTime',
    title: '任务时间',
    width: 180,
  },
  {
    key: 'patrolTime',
    title: '巡更时间',
    width: 120,
    render: (_text: string, record: PatrolJobListType) => {
      return record.startTime + '~' + record.endTime
    },
  },
  {
    key: 'deviceCount',
    title: '设备数量',
    width: 100,
  },
  {
    key: 'executorName',
    title: '执行人员',
    width: 100,
  },
]

export const operateStatus = [
  {
    value: 0,
    label: '未开始',
  },
  {
    value: 1,
    label: '已完成',
  },
  {
    value: 2,
    label: '已超时',
  },
  {
    value: 3,
    label: '待执行',
  },
]

export const TaskInfo = [
  {
    key: 'taskName',
    title: '任务名称',
  },
  {
    key: 'taskTime',
    title: '任务时间',
  },
  {
    key: 'deviceNum',
    title: '设备数量',
  },
]
