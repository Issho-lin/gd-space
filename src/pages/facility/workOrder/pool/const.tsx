/*
 * @Author: linqibin
 * @Date: 2023-06-27 18:44:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-29 17:38:48
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { WORK_LEVEL_MAP } from '@/pages/operate/const'
import { WORK_ORDER_SOURCE_MAP, WORK_ORDER_ORDERSOURCE_MAP } from '../common/const'

export const _columns = [
  {
    key: 'projectName',
    title: '所属项目',
  },
  {
    key: 'workCode',
    title: '工单编号',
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
    key: 'initiatorName',
    title: '工单发起人',
  },
  {
    key: 'address',
    title: '地址',
    ellipsis: true,
  },
  {
    key: 'source',
    title: '工单来源',
    render: (v: number) => WORK_ORDER_SOURCE_MAP.get(v),
  },
  {
    key: 'orderSource',
    title: '起单来源',
    render: (v: number) => WORK_ORDER_ORDERSOURCE_MAP.get(v),
  },
  {
    key: 'initiationTime',
    title: '发起时间',
  },
  {
    key: 'finishTime',
    title: '完成时间',
  },
  // {
  //   key: '10',
  //   title: '应收金额',
  // },
  // {
  //     key: '11',
  //     title: '状态',
  // },
]
