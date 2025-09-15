/*
 * @Author: linqibin
 * @Date: 2022-04-28 18:51:49
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-20 10:23:19
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { DeviceStatusSpan } from '@/components'

export const _columns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'collectData',
    title: '在线状态',
    render: (data: string) => <DeviceStatusSpan status={data === '1.0' ? 1 : 2} />,
  },
  {
    key: 'deviceTypeName',
    title: '产品类型',
    render: (text: string, record: { paramName: string }) => {
      return `${record.paramName}/${text}`
    },
  },
  {
    key: 'areaName',
    title: '设备房间',
  },
  {
    key: 'createTime',
    title: '创建时间',
  },
]

export const DetailData = [
  {
    key: 'deviceId',
    label: '设备ID',
  },
  {
    key: 'deviceTypeName',
    label: '设备类型',
  },
  {
    key: 'systemProjectName',
    label: '项目名称',
  },
  {
    key: 'systemProjectId',
    label: '项目ID',
  },
  {
    key: 'areaName',
    label: '设备房间',
  },
  {
    key: 'createTime',
    label: '创建时间',
  },
]

export const repairsFormData = [
  {
    key: 1,
    field: 'INPUT',
    label: '设备名称',
    name: 'deviceName',
    props: {
      disabled: true,
      placeholder: '',
    },
  },
  {
    key: 2,
    field: 'INPUT',
    label: '所属区域',
    name: 'areaName',
    props: {
      disabled: true,
      placeholder: '',
    },
  },
  {
    key: 3,
    field: 'TEXTAREA',
    label: '故障说明',
    name: 'faultDesc',
    rules: [{ required: true }],
    props: {
      rows: 4,
    },
  },
  {
    key: 4,
    field: 'DATEPICKER',
    rules: [{ required: true, message: '请选择故障时间' }],
    label: '故障时间',
    name: 'time',
    props: {
      showTime: true,
      format: 'YYYY/MM/DD HH:mm:ss',
    },
  },
]
