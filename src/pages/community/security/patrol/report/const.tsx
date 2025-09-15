/*
 * @Author: linqibin
 * @Date: 2022-04-19 11:19:22
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-11 16:56:56
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { PatrolModeTypes } from '@/assets/define/const'

export const _columns = [
  {
    key: 'jobTime',
    title: '日期',
    ellipsis: true,
    width: 90,
  },
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'name',
    title: '巡更任务名称',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'type',
    title: '巡更类型',
    ellipsis: true,
    width: 80,
    render: (text: number) => {
      return PatrolModeTypes.find((item) => item.value === text)?.label
    },
  },
  {
    key: 'finalStatus',
    title: '完成情况',
    ellipsis: true,
    width: 80,
  },
  {
    key: 'errorStatus',
    title: '异常项',
    ellipsis: true,
    width: 60,
  },
  {
    key: 'executorName',
    title: '执行人',
    ellipsis: true,
    width: 160,
    render: (text: string) => {
      return text?.replace(',', '/')
    },
  },
  {
    key: 'lastUpdateTime',
    title: '最后更新时间',
    ellipsis: true,
    width: 110,
  },
]
