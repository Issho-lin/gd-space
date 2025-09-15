/*
 * @Author: linqibin
 * @Date: 2022-01-05 11:36:43
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-10 14:31:06
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { FuncTypes, DataTransTypes, DataTypes } from '@/assets/define/const'
import { DeviceStatusSpan, TdWithCopy } from '@/components'
import icon4 from '@/assets/img/icon/icon-4.png'

export const infoFormData = [
  {
    key: 3,
    field: 'TEXT',
    label: 'productKey',
    name: 'productKey',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '产品类型',
    name: 'categoryAndSubCategory',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '所属平台',
    name: 'supplierName',
  },
  {
    key: 4,
    field: 'TEXT',
    label: '通讯方式',
    name: 'networkModeName',
  },
  {
    key: 6,
    field: 'TEXT',
    label: '设备数量',
    name: 'deviceNums',
  },
]

export const funcColumns = [
  {
    key: 'funcName',
    title: '功能名称',
  },
  {
    key: 'funcType',
    title: '功能类型',
    render: (type: number) => {
      const item = FuncTypes.find((o) => o.value === type)
      return item?.label
    },
  },
  {
    key: 'funcSsid',
    title: '标识符',
  },
  {
    key: 'dataType',
    title: '数据类型',
    render: (type: number) => {
      const item = DataTypes.find((o) => o.value === type)
      return item?.label
    },
  },
  {
    key: 'dataDef',
    title: '数据定义',
    ellipsis: true,
  },
  {
    key: 'dataTransType',
    title: '数据传输类型',
    render: (type: number) => {
      const item = DataTransTypes.find((o) => o.value === type)
      return item?.label
    },
  },
  {
    key: 'remark',
    title: '备注',
    ellipsis: true,
  },
]

export const registerColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceId',
    title: '设备ID',
  },
  {
    key: 'productName',
    title: '设备所属产品',
  },
  {
    key: 'deviceType',
    title: '设备类型',
    render: (_text: string, record: any) => {
      const categoryName = record.categoryName || ''
      const subCategoryName = record.subCategoryName || ''
      const split = categoryName && subCategoryName ? '/' : ''
      return categoryName + split + subCategoryName
    },
  },
  {
    key: 'deviceStatus',
    title: '状态',
    render: (text: number) => <DeviceStatusSpan status={text} />,
  },
  {
    key: 'lastOnlineTime',
    title: '最后在线时间',
  },
]

export const _columns = [
  {
    key: 'productName',
    title: '产品名称',
    ellipsis: true,
    render: (text: string, record: any) => {
      return (
        <div className="text-over-ellipsis">
          <img
            style={{
              width: 42,
              height: 42,
              borderRadius: 8,
              marginRight: 12,
            }}
            src={record.showProductImage || icon4}
            alt=""
          />
          <TdWithCopy padding={54}>{text}</TdWithCopy>
        </div>
      )
    },
  },
  {
    key: 'productKey',
    title: 'ProductKey',
    ellipsis: true,
  },
  {
    key: 'productTypeCode',
    title: '产品型号',
    ellipsis: true,
  },
  {
    key: 'categoryAndSubCategory',
    title: '产品类型',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '创建时间',
    // width: 120,
  },
  {
    key: 'pushStatus',
    title: '发布状态',
    width: 100,
    render: (text: number) => {
      return text ? (
        <span style={{ color: '#2EA63F' }}>已发布</span>
      ) : (
        <span style={{ color: '#F9A314' }}>未发布</span>
      )
    },
  },
]

export const defineFuncFormData = [
  {
    key: 1,
    field: 'RADIO',
    name: 'funcType',
    label: '功能类型',
    options: FuncTypes,
    rules: [{ required: true, message: '请选择功能类型' }],
  },
  {
    key: 2,
    field: 'INPUT',
    name: 'funcName',
    label: '功能名称',
    rules: [{ required: true }],
  },
  {
    key: 3,
    field: 'INPUT',
    name: 'funcSsid',
    label: '标识符',
    rules: [{ required: true }],
  },
  {
    key: 4,
    field: 'RADIO',
    name: 'dataType',
    label: '数据类型',
    options: DataTypes,
    rules: [{ required: true, message: '请选择数据类型' }],
  },
  {
    key: 5,
    field: 'RADIO',
    name: 'dataTransType',
    label: '数据传输类型',
    options: DataTransTypes,
    rules: [{ required: true, message: '请选择数据传输类型' }],
  },
  {
    key: 6,
    field: 'INPUT',
    name: 'dataDef',
    label: '数据定义',
    rules: [{ required: true }],
  },
  {
    key: 7,
    field: 'TEXTAREA',
    name: 'remark',
    label: '备注',
    props: {
      rows: 4,
    },
  },
]

export const registerFormData = [
  {
    key: 1,
    field: 'INPUT',
    name: 'productName',
    label: '所属产品',
    props: {
      disabled: true,
    },
  },
  {
    key: 2,
    field: 'RADIO',
    name: 'registerType',
    label: '注册方式',
    options: [
      {
        value: 1,
        label: '批量注册',
      },
      {
        value: 2,
        label: '单个注册',
      },
    ],
  },
  {
    key: 3,
    field: 'INPUT',
    name: 'deviceName',
    label: '设备名称',
  },
]
