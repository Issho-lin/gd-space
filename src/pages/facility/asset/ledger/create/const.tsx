/*
 * @Author: linqibin
 * @Date: 2023-06-08 09:48:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 14:31:49
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'
import { DeviceStatusMap, RunStatusMap } from '../const'
import { DevStatusTd, RunStatusTd } from '../status'
import { Select, InputNumber } from 'antd'
import { useColumn } from '@/hooks'
export const _deviceColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备编码',
    ellipsis: true,
  },
  {
    key: 'productName',
    title: '所属产品',
    ellipsis: true,
  },
  {
    key: 'position',
    title: '安装位置',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    render: (v: number) => {
      return <DevStatusTd status={v}>{DeviceStatusMap.get(v)}</DevStatusTd>
    },
  },
  {
    key: 'runStatus',
    title: '运行状态',
    render: (v: number) => {
      return <RunStatusTd status={v}>{RunStatusMap.get(v)}</RunStatusTd>
    },
  },
]

export function useColumns(
  onDeleteSparePart: (actionType: string, record: any) => void,
  onChangeCycle: (n: number, record: any) => void,
  onChangeCount: (n: number, record: any) => void,
  onChangeCycleUnit: (number: string, record: any) => void,
) {
  const _sparePartsColumns = [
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
          min={0}
          value={v}
          onChange={(e) => onChangeCycle(e as number, record)}
          addonAfter={
            <Select
              defaultValue={record.replaceCycleUnit}
              onChange={(unit) => onChangeCycleUnit(unit, record)}
              className="select-after"
            >
              <Select.Option value="分">分</Select.Option>
              <Select.Option value="小时">时</Select.Option>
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
      render: (v: number, record: any) => (
        <InputNumber value={v} min={1} max={Number(record.stockQty ?? 1)} precision={0} onChange={(e) => onChangeCount(e as number, record)} />
      ),
    },
  ]
  const [sparePartColumns] = useColumn({
    _columns: _sparePartsColumns,
    actions: ['delete'],
    admin: true,
    fixed: 'right',
    width: 100,
    onClick: onDeleteSparePart,
  })
  return [sparePartColumns]
}
export const PurchaseModeMap = new Map([
  [0, '租赁'],
  [1, '采购'],
  [2, '内购'],
])

export const PurchaseModeOptions = generateMapToOptions(PurchaseModeMap)

export const sparePartOptions = [
  {
    label: '工具仪器类',
    value: 0,
  },
  {
    label: '劳保类',
    value: 1,
  },
]
