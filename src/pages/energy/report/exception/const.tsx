/*
 * @Author: linqibin
 * @Date: 2024-07-05 16:50:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-12 11:38:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WORK_LEVEL_MAP } from '@/pages/operate/const'

export const _columns = [
  {
    key: 'workCode',
    title: '工单编号',
    ellipsis: true,
  },
  {
    key: 'initiatorName',
    title: '执行人员',
  },
  {
    key: 'addressDetail',
    title: '计量空间',
    ellipsis: true,
  },
  {
    key: 'initiationTime',
    title: '发起时间',
  },
  {
    key: 'typeName',
    title: '工单类型',
  },
  {
    key: 'workLevel',
    title: '工单等级',
    render: (v: number) => WORK_LEVEL_MAP.get(v),
  },
  {
    key: 'content',
    title: '工单内容',
    ellipsis: true,
  },
  {
    key: 'businessName',
    title: '状态',
  },
]
