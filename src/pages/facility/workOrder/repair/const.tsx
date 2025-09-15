/*
 * @Author: linqibin
 * @Date: 2023-06-28 08:53:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-08 09:18:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WORK_LEVEL_MAP } from '@/pages/operate/const'
import { WORK_ORDER_SOURCE_MAP, WORK_ORDER_ORDERSOURCE_MAP } from '../common/const'

export const statisticsData = [
  {
    value: '100',
    label: '全部',
  },
  {
    value: '100',
    label: '待接单',
  },
  {
    value: '100',
    label: '与客户联系/上门',
  },
  {
    value: '100',
    label: '维修处理',
  },
  {
    value: '100',
    label: '完成确认',
  },
  {
    value: '100',
    label: '主管处理',
  },
  {
    value: '100',
    label: '已完成',
  },
  {
    value: '100',
    label: '已关闭',
  },
]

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
    key: 'currentHandler',
    title: '当前处理人',
    ellipsis: true,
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
