/*
 * @Author: liuyue
 * @Date: 2022-02-21 08:35:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 10:24:26
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Regs } from '@/utils/check'

//列表
export const parkLotcolumns = [
  // {
  //   key: 'parkCode',
  //   title: '停车场编号',
  //   width: 120,
  //   ellipsis: true,
  // },
  {
    key: 'projectName',
    title: '项目名称',
    width: 160,
    ellipsis: true,
  },
  {
    key: 'parkName',
    title: '停车场名称',
    width: 200,
    ellipsis: true,
  },
  // {
  //   key: 'city',
  //   title: '停车场位置',
  //   width: 170,
  //   render: (text: string, record: any) => {
  //     const { province, city, district } = record
  //     const addressName = province + (city ? city : '') + (district ? district : '')
  //     return addressName || '--'
  //   },
  //   ellipsis: true,
  // },
  // {
  //   key: 'parkAddress',
  //   title: '详细地址',
  //   width: 160,
  //   ellipsis: true,
  // },
  {
    key: 'supplierName',
    title: '车场厂商',
    width: 140,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'parkingLotId',
    title: '车场ID',
    width: 130,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'lotCount',
    title: '车位数',
    width: 120,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'createTime',
    width: 190,
    title: '添加时间',
    ellipsis: true,
  },
]

//addForm配置
export const buildParkLotFormData = (data: {
  projectOptions: any[]
  supplierOptions: any[]
  //regionTree: any[]
}) => {
  const Fileds = [
    {
      key: '1',
      field: 'SELECT',
      name: 'projectId',
      label: '项目名称',
      options: data.projectOptions,
      rules: [{ required: true, message: '请选择项目名称' }],
    },
    {
      key: '2',
      field: 'INPUT',
      name: 'parkName',
      label: '车场名称',
      rules: [{ required: true }],
      props: { maxLength: 50, showCount: true },
    },
    {
      key: '3',
      field: 'INPUT',
      name: 'projectArea',
      label: '车场区域',
      // rules: [{ required: true }],
      props: { placeholder: '请输入车场区域，多区域时，用英文逗号“,”隔开' },
    },
    // {
    //   key: '3',
    //   field: 'INPUT',
    //   name: 'parkCode',
    //   label: '车场编号',
    //   rules: [{ required: true }],
    // },
    // {
    //   key: '4',
    //   field: 'CASCADER',
    //   name: 'provinceList',
    //   label: '车场位置',
    //   options: data.regionTree,
    //   rules: [{ required: true, message: '请选择车场位置' }],
    // },
    // {
    //   key: '5',
    //   field: 'INPUT',
    //   name: 'parkAddress',
    //   label: '',
    //   rules: [{ required: false }],
    //   props: { placeholder: '请输入详细地址' },
    // },
    {
      key: '6',
      field: 'SPAN',
      name: 'associatedYard',
      label: '关联车场',
    },
    {
      key: '7',
      field: 'SELECT',
      name: 'supplierId',
      label: '车场厂商',
      options: data.supplierOptions,
      rules: [{ required: true, message: '请选择车场厂商' }],
    },
    {
      key: '8',
      field: 'INPUT',
      name: 'parkingLotId',
      label: '车场ID',
      rules: [{ required: true }],
    },
    {
      key: '9',
      field: 'INPUT',
      name: 'parkingProjectId',
      label: '车场项目ID',
      rules: [{ required: false }],
    },
    {
      key: '14',
      field: 'INPUT',
      name: 'lotCount',
      label: '车位数',
      rules: [{ required: false }, { pattern: Regs.numChar, message: '请输入正整数' }],
    },
    {
      key: '10',
      field: 'INPUT',
      name: 'appKey',
      label: '应用key',
      rules: [{ required: false }],
    },
    {
      key: '11',
      field: 'INPUT',
      name: 'appSecret',
      label: '应用密钥',
      rules: [{ required: false }],
    },
    {
      key: '12',
      field: 'INPUT',
      name: 'parkingLotUrl',
      label: '请求URL',
      rules: [{ required: false }],
    },
    {
      key: '13',
      field: 'INPUT',
      name: 'pictureUrl',
      label: '图片URL',
      rules: [{ required: false }],
    },
  ]
  return Fileds
}

export const detailTopInfo = [
  { label: '项目', value: 'projectName' },
  // { label: '停车场编号', value: 'parkCode' },
  { label: '车场厂商', value: 'supplierName' },
  { label: '车场ID', value: 'parkingLotId' },
  // { label: '停车场位置', value: 'addressName' },
  // { label: '详细地址', value: 'parkAddress' },
  { label: '车位数', value: 'lotCount' },
  { label: '添加时间', value: 'createTime' },
]

export const defaultActiveLot = 'equipmentd' //设备默认值

export const detailLot = [
  { tab: '设备管理', key: 'equipmentd' },
  { tab: '出入口管理', key: 'inAndOut' },
  { tab: '车位管理', key: 'parkingSpace' },
]

export const placeholderVal = {
  equipmentd: '设备名称',
  inAndOut: '通道名称/通道编号',
  parkingSpace: '车位名称/车位编号',
}

export const detailtabKey = {
  equipmentd: 'id',
  inAndOut: 'laneCode',
  parkingSpace: 'lotRid',
}

export const laneTypeOp: any = {
  0: '入口',
  1: '出口',
  2: '中央收费',
}

export const usingStatusOp: any = {
  0: '空闲',
  1: '占用',
  2: '预约',
}

export const deviceStatusOp: any = {
  0: '未激活',
  1: '在线',
  2: '离线',
}

export const runStatusOp: any = {
  0: '关闭',
  1: '开启',
}

export const detailColumns = {
  //和 detailLot 对应
  equipmentd: [
    {
      key: 'deviceName',
      title: '道闸名称',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
    {
      key: 'deviceId',
      title: '道闸编号',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
    {
      key: 'deviceStatus',
      title: '设备状态',
      ellipsis: true,
      render: (text: string, record: any) => {
        const { deviceStatus } = record
        const deviceStatusName = deviceStatusOp[deviceStatus] || '--'
        return deviceStatusName
      },
    },
    {
      key: 'runStatus',
      title: '运行状态',
      ellipsis: true,
      render: (text: string, record: any) => {
        const { runStatus } = record
        const runStatusName = runStatusOp[runStatus] || '--'
        return runStatusName
      },
    },
    {
      key: 'laneName',
      title: '所属通道',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
  ],
  inAndOut: [
    {
      key: 'laneName',
      title: '通道名称',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
    {
      key: 'laneCode',
      title: '通道编号',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
    {
      key: 'laneType',
      title: '通道类型',
      ellipsis: true,
      render: (text: string, record: any) => {
        const { laneType } = record
        const laneTypeName = laneTypeOp[laneType] || '--'
        return laneTypeName
      },
    },
    {
      key: 'devName',
      title: '关联通闸名称',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
    {
      key: 'devRid',
      title: '道闸编号',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
  ],
  parkingSpace: [
    {
      key: 'lotName',
      title: '车位名称',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
    {
      key: 'lotCode',
      title: '车位编号',
      ellipsis: true,
      render: (text: string) => {
        return text || '--'
      },
    },
    {
      key: 'lotType',
      title: '车位类型',
      ellipsis: true,
      render: (text: number) => {
        //暂时只有-1 表示没有
        const type = text && text !== -1 ? text : '--'
        return type
      },
    },
    {
      key: 'usingStatus',
      title: '使用状态',
      ellipsis: true,
      render: (text: string, record: any) => {
        const { usingStatus } = record
        const usingStatusName = usingStatusOp[usingStatus] || '--'
        return usingStatusName
      },
    },
  ],
}
