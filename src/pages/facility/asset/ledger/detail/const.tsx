/*
 * @Author: linqibin
 * @Date: 2023-06-14 18:04:19
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-22 15:44:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
// export const WORK_STATUS_MAP = new Map([
//   [0, '待处理'],
//   [1, '待审核'],
//   [2, '已办结'],
//   [3, '已关闭']
// ])

import { WORK_ORDER_SOURCE_MAP } from '@/pages/facility/workOrder/common/const'

import { Select, InputNumber } from 'antd'

export const _repairColumns = [
  {
    key: 'workCode',
    title: '工单编号',
    ellipsis: true,
  },
  {
    key: 'content',
    title: '维修内容',
    ellipsis: true,
  },
  // {
  //   key: '3',
  //   title: '维修级别',
  // },
  {
    key: 'businessName',
    title: '工单状态',
    // render: (v: number) => WORK_STATUS_MAP.get(v)
  },
  {
    key: 'finishTime',
    title: '完成时间',
  },
  {
    key: 'currentHandler',
    title: '处理人',
    ellipsis: true,
  },
  {
    key: 'source',
    title: '工单来源',
    render: (v: number) => WORK_ORDER_SOURCE_MAP.get(v),
  },
]

export const _pollingColumns = [
  {
    key: '1',
    title: '巡检结果',
  },
  {
    key: '2',
    title: '提交时间',
  },
  {
    key: '3',
    title: '处理人',
  },
  {
    key: '4',
    title: '设备状态',
  },
  {
    key: '5',
    title: '异常记录',
  },
  {
    key: '6',
    title: '备注',
  },
  {
    key: '7',
    title: '记录来源',
  },
]

export const _maintainColumns = [
  {
    key: '1',
    title: '任务编号',
  },
  {
    key: '2',
    title: '执行周期',
  },
  {
    key: '3',
    title: '起止日期',
  },
  {
    key: '4',
    title: '任务状态',
  },
  {
    key: '5',
    title: '完成时间',
  },
  {
    key: '6',
    title: '处理人',
  },
  {
    key: '8',
    title: '异常记录',
  },
  {
    key: '7',
    title: '记录来源',
  },
]

export const adjustBasicColumns = [
  {
    key: 'fieldName',
    title: '字段',
  },
  {
    key: 'oldValue',
    title: '调整前',
  },
  {
    key: 'newValue',
    title: '调整后',
  },
]

export const adjustSpareColumns = [
  {
    key: 'changeActionName',
    title: '调整动作',
  },
  {
    key: 'materialName',
    title: '备件名称',
  },
  {
    key: 'materialCode',
    title: '备件编码',
  },
  {
    key: 'replaceCycleBefore',
    title: '更换周期改变前',
  },
  {
    key: 'replaceCycleAfter',
    title: '更换周期改变后',
  },
  {
    key: 'demandQuantityBefore',
    title: '需求量改变前',
  },
  {
    key: 'demandQuantityAfter',
    title: '需求量改变后',
  },
]

export const adjustDeviceColumns = [
  {
    key: 'changeActionName',
    title: '调整动作',
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceCode',
    title: '设备编码',
  },
]
export const _sparePartsColumns = [
  {
    key: 'materialName',
    title: '备件名称',
  },
  {
    key: 'materialCode',
    title: '备件编码',
  },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'unitName',
    title: '单位',
  },
  {
    key: 'replaceCycle',
    title: '更换周期',
    width: '240px',
    render: (v: number, record: any) => (
      <InputNumber
        disabled
        min={0}
        value={v}
        addonAfter={
          <Select disabled defaultValue={record.replaceCycleUnit} className="select-after">
            <Select.Option value="分">分</Select.Option>
            <Select.Option value="小时">小时</Select.Option>
            <Select.Option value="天">天</Select.Option>
            <Select.Option value="月">月</Select.Option>
          </Select>
        }
      />
    ),
  },
  {
    key: 'demandQuantity',
    title: '需求量',
    render: (v: number) => <InputNumber disabled value={v} min={0} />,
  },
]
