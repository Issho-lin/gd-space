/*
 * @Author: linqibin
 * @Date: 2022-04-28 14:42:02
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-30 11:05:54
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const DurationRadioOptions = [
  {
    label: '日',
    value: 3,
  },
  {
    label: '月',
    value: 2,
  },
  {
    label: '年',
    value: 1,
  },
]

export const dataTip = {
  3: {
    current: '当日',
    before: '昨日',
    unit: '时',
  },
  2: {
    current: '当月',
    before: '上月',
    unit: '日',
  },
  1: {
    current: '当年',
    before: '去年',
    unit: '月',
  },
}

export const _columns1 = (type: number) => [
  {
    title: '分项名称',
    key: 'countName',
    ellipsis: true,
  },
  {
    title: '项目名称',
    key: 'systemProjectName',
    ellipsis: true,
  },
  {
    title: '能源类型',
    key: 'energyTypeName',
    ellipsis: true,
  },
  {
    title: '能耗总数',
    key: 'total',
    ellipsis: true,
  },
  {
    title: `${dataTip[type]?.current}占比`,
    key: 'currentDayRate',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    title: '分项数量',
    ellipsis: true,
    key: 'typeCount',
  },
  {
    title: '记录时间',
    key: 'createTime',
    ellipsis: true,
  },
]

export const _columns2 = (type: number) => [
  {
    title: '设备名称',
    key: 'deviceName',
    ellipsis: true,
  },
  {
    title: '项目名称',
    key: 'systemProjectName',
    ellipsis: true,
  },
  {
    title: `${dataTip[type]?.current}电耗`,
    key: 'energyValue',
    ellipsis: true,
  },
  {
    title: `${dataTip[type]?.current}占比`,
    key: 'currentDayRate',
    ellipsis: true,
  },
  {
    title: `${dataTip[type]?.before}电耗`,
    key: 'yesterdayEnergyValue',
    ellipsis: true,
  },
  {
    title: `${dataTip[type]?.before}占比`,
    key: 'yesterDayRate',
    ellipsis: true,
  },
  {
    title: '记录时间',
    key: 'createTime',
    ellipsis: true,
  },
]

//设备统计详情列表
export const detailColumns = [
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'areaName',
    title: '区域/房间',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'onlineStatus',
    title: '在线状态',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'currentValue',
    title: '电耗(kW·h)',
    ellipsis: true,
  },
]

export const detailMap = (type: number) => {
  return {
    1: {
      //分项统计
      title: '分项统计详情',
      name: 'countName',
      basicInfo: [
        { label: '项目名称', value: 'systemProjectName' },
        { label: '能源类型', value: 'energyTypeName' },
        { label: '能耗总数', value: 'total' },
        { label: `${dataTip[type]?.current}占比`, value: 'currentDayRate' },
        { label: '设备数量', value: 'deviceNum' },
        { label: '记录时间', value: 'createTime' },
      ],
      subTitle: '设备列表',
      columns: detailColumns,
    },
    2: {
      //重点设备统计
      title: '设备统计详情',
      name: 'deviceName',
      basicInfo: [
        { label: '项目名称', value: 'systemProjectName' },
        { label: '区域/房间', value: 'areaName' },
        { label: `${dataTip[type]?.current}电耗`, value: 'energyValue', unit: 'kW·h' },
        { label: `${dataTip[type]?.current}占比`, value: 'currentDayRate' },
        { label: `${dataTip[type]?.before}电耗`, value: 'yesterdayEnergyValue', unit: 'kW·h' },
        { label: `${dataTip[type]?.before}占比`, value: 'yesterDayRate' },
        { label: '记录时间', value: 'createTime' },
      ],
      subTitle: '设备耗电统计',
      operate: 'export',
      echart: 'line',
    },
  }
}
