/*
 * @Author: kongchao
 * @Date: 2022-04-18 18:31:41
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-07 14:54:39
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { EventStatusSpan } from '@/components'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 25,
  },
  {
    key: 'eventTypeName',
    title: '事件类型',
    ellipsis: true,
    width: 25,
  },
  {
    key: 'eventDesc',
    title: '事件描述',
    ellipsis: true,
    width: 40,
  },
  {
    key: 'eventTime',
    title: '事件时间',
    ellipsis: true,
    width: 40,
  },
  {
    key: 'deviceName',
    title: '事件设备',
    ellipsis: true,
    width: 40,
  },
  {
    key: 'eventStatus',
    title: '状态',
    ellipsis: true,
    width: 20,
    render: (status: number) => <EventStatusSpan status={status} />,
  },
]

export const HandleOptions = [
  { value: 0, label: '待处理' },
  { value: 1, label: '已处理' },
]
