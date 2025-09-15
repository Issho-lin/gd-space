/*
 * @Author: liuyue
 * @Date: 2022-04-27 16:08:59
 * @LastEditors: liuyue
 * @LastEditTime: 2022-06-01 17:18:45
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

export const alarmLevelOption = {
  1: { label: '轻微', color: '#85B7D7' },
  2: { label: '中等', color: '#FA871A' },
  3: { label: '严重', color: '#FB612A' },
}

export const columns = [
  {
    key: 'systemProjectName',
    title: '项目名称',
    ellipsis: true,
    width: 130,
  },
  {
    key: 'alarmTime',
    title: '异常日期',
    ellipsis: true,
    width: 130,
  },
  {
    key: 'alarmText',
    title: '异常内容',
    width: 130,
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备名称',
    width: 130,
    ellipsis: true,
  },
  {
    key: 'alarmTypeName',
    title: '异常条件',
    width: 170,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'alarmLevel',
    title: '异常等级',
    width: 130,
    ellipsis: true,
    render: (text: number) => {
      return (
        <span
          style={{
            width: '66px',
            height: '22px',
            borderRadius: '4px',
            color: [1, 2, 3].includes(text) ? '#FFFFFF' : '#3B3939',
            fontSize: '14px',
            textAlign: 'center',
            display: 'inline-Block',
            backgroundColor: alarmLevelOption[text]?.color || 'transparent',
          }}
        >
          {alarmLevelOption[text]?.label || '--'}
        </span>
      )
    },
  },
  {
    key: 'isAlarm',
    title: '是否恢复',
    width: 100,
    ellipsis: true,
    render: (text: number) => {
      return text === 1 ? '未恢复' : '已恢复'
    },
  },
]

export const formData = [
  {
    key: 1,
    field: 'TEXT',
    name: 'systemProjectName',
    label: '项目名称',
  },
  {
    key: 2,
    field: 'TEXT',
    name: 'alarmTime',
    label: '异常日期',
  },
  {
    key: 3,
    field: 'TEXT',
    name: 'alarmText',
    label: '异常内容',
  },
  {
    key: 4,
    field: 'TEXT',
    name: 'deviceName',
    label: '设备名称',
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'alarmTypeName',
    label: '异常条件',
  },
  {
    key: 6,
    field: 'TEXT',
    name: 'alarmLevel',
    label: '异常等级',
  },
  {
    key: 7,
    field: 'TEXT',
    name: 'isAlarm',
    label: '是否恢复',
  },
]
