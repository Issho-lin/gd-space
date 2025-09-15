/*
 * @Author: linqibin
 * @Date: 2023-06-29 11:10:18
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-21 15:46:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const columns = [
  {
    key: 1,
    dataIndex: 'costType',
    title: '费用类型',
  },
  {
    key: 2,
    dataIndex: 'costName',
    title: '详情',
  },
  {
    key: 3,
    dataIndex: 'costNum',
    title: '数量',
  },
  {
    key: 4,
    dataIndex: 'costPrice',
    title: '单价（元）',
  },
  {
    key: 5,
    dataIndex: 'costTotal',
    title: '应收金额（元）',
  },
]

export const pickMaterialColumns = [
  {
    key: 'materialCode',
    title: '存货编号',
  },
  {
    key: 'materialName',
    title: '存货名称',
  },
  {
    key: 'materialSpecs',
    title: '规格型号',
  },
  {
    key: 'unitOfMeas',
    title: '单位',
  },
  {
    key: 'lockNum',
    title: '数量',
  },
]

export const repairContentColumns = [
  // {
  //   key: 'order',
  //   title: '序号',
  // },
  {
    key: 'name',
    title: '维修类型',
  },
  {
    key: 'showManHour',
    title: '参考工时',
  },
  // {
  //   key: '3',
  //   title: '参考人工费（元）',
  // },
]

export const repairPersonColumns = [
  // {
  //   key: 'order',
  //   title: '序号',
  // },
  {
    key: 'repairStaffName',
    title: '维修人员',
  },
  {
    key: 'showManHour',
    title: '维修工时',
  },
  // {
  //   key: '3',
  //   title: '维修人工费（元）',
  // },
]

export const repairMaterialColumns = [
  // {
  //   key: 'order',
  //   title: '序号',
  // },
  {
    key: 'materialName',
    title: '物料名称',
  },
  {
    key: 'outboundNum',
    title: '数量',
  },
]

export const relatedDeviceColumns = [
  // {
  //   key: 'order',
  //   title: '序号',
  // },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceCode',
    title: '设备编码',
  },
]
