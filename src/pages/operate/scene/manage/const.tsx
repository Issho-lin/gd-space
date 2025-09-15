/*
 * @Author: linqibin
 * @Date: 2023-04-17 10:00:03
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 16:51:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'id',
    title: '场景ID',
  },
  {
    key: 'sceneName',
    title: '场景名称',
    ellipsis: true,
  },
  {
    key: 'sceneDesc',
    title: '场景描述',
    ellipsis: true,
  },
  {
    key: 'executeNum',
    title: '执行次数',
  },
  {
    key: 'lastExecuteTime',
    title: '最近执行时间',
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]

export const templateColumns = [
  {
    key: 'tempName',
    title: '场景模板名称',
    ellipsis: true,
  },
  {
    key: 'sceneDesc',
    title: '场景说明',
    ellipsis: true,
  },
]

export const templateDatasource = [
  {
    id: 1,
    name: '电瓶车阻梯',
    desc: '电瓶车和电梯摄像头联动，电瓶车入电梯，电梯门打开',
  },
]
