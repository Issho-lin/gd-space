/*
 * @Author: linqibin
 * @Date: 2023-02-14 11:07:55
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-15 14:47:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { HandleStatus } from '../../invade/status'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'alarmTypeName',
    title: '报警类型',
  },
  {
    key: 'alarmAddress',
    title: '报警地点',
  },
  {
    key: 'alarmData',
    title: '报警内容',
  },
  {
    key: 'alarmTime',
    title: '报警时间',
  },
  {
    key: 'keepWatchRecordId',
    title: '巡检记录ID',
  },
  {
    key: 'noticeTel',
    title: '通知手机号',
  },
  {
    key: 'status',
    title: '处理结果',
    render: (status: number) => <HandleStatus value={status} />,
  },
]
