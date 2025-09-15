/*
 * @Author: linqibin
 * @Date: 2024-07-05 16:50:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-17 16:10:48
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import {
  // WORK_ORDER_ORDERSOURCE_MAP,
  WORK_ORDER_SOURCE_MAP,
} from '@/pages/facility/workOrder/common/const'
import { PreviewImg } from '@components'
import { Space } from 'antd'
import { WORK_LEVEL_MAP } from '@/pages/operate/const'

export const _columns = [
  {
    key: 'projectName',
    title: '所属项目',
  },
  {
    key: 'workCode',
    title: '工单编号',
    ellipsis: true,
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
    key: 'addressDetail',
    title: '计量空间',
    ellipsis: true,
  },
  {
    key: 'source',
    title: '工单来源',
    render: (v: number) => WORK_ORDER_SOURCE_MAP.get(v),
  },
  {
    key: 'initiationTime',
    title: '发起时间',
  },
]

export const workOrderDetailColumns = [
  { label: '工单编号', key: 'workCode' },
  { label: '发起时间', key: 'initiationTime' },
  { label: '状态', key: 'workOrderStatus' },
  { label: '处理人', key: 'currentHandler' },
  { label: '工单发起人', key: 'initiatorName' },
  { label: '工单类型', key: 'workOrderType' },
  { label: '工单来源', key: 'source', render: (v) => WORK_ORDER_SOURCE_MAP.get(v) },
  { label: '所属项目', key: 'projectName' },
  { label: '工单内容', key: 'content', span: 24 },
  {
    label: '现场照片',
    key: 'fileList',
    span: 24,
    render: (v) => {
      if (v?.length) {
        return (
          <Space>
            {v.map((item) => (
              <PreviewImg key={item.id} src={item.filePath} />
            ))}
          </Space>
        )
      }
      return '--'
    },
  },
]

export const exceptionsInfoColumns = [
  { label: '模型名称', key: 'modelName' },
  { label: '计量空间', key: 'meterSpace' },
  { label: '上报值', key: 'reportValue' },
  { label: '异常时间', key: 'anomalyTime' },
]

export const workOrderHandleColumns = [
  { label: '处理反馈', key: 'handleDesc', span: 24 },
  {
    label: '上传图片',
    key: 'handleAttachmentList',
    span: 24,
    render: (v) => {
      if (v?.length) {
        return (
          <Space>
            {v.map((item) => (
              <PreviewImg key={item.id} src={item.filePath} />
            ))}
          </Space>
        )
      }
      return '--'
    },
  },
]
