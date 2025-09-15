/*
 * @Author: linqibin
 * @Date: 2021-12-28 16:33:29
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-28 11:59:43
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'alarmTime',
    title: '告警时间',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'sourceTypeName',
    title: '来源',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'alarmTypeName',
    title: '告警类型',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'handlingStatusName',
    title: '处理状态',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'handler',
    title: '处理人',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'handlingTime',
    title: '处理时间',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
]

export const HandleOptions = [
  { value: 2, label: '已处理' },
  { value: 1, label: '待处理' },
]

export const detailType = {
  parking_error_open_record: '异常开闸',
  parking_error_inout_record: '异常进出',
  video_security_event: '安防事件',
  door_error_logs: '门禁异常',
  platform_alarm: '楼控告警',
}

export const inOrOutOp: any = {
  1: '入场',
  2: '出场',
}
export const errorTypeOenOp: any = {
  1: '人工放行',
  2: '其他',
}

export const errorTypeOp: any = {
  1: '出场无入场记录',
  2: '出入场时间一致',
  3: '异常缴费',
  4: '其他',
}

export const detailMap = {
  parking_error_open_record: {
    title: 'plate',
    content: [
      {
        label: '项目名称',
        value: 'projectName',
        width: '100px',
      },
      {
        label: '车场名称',
        value: 'parkName',
      },
      {
        label: '异常开闸类型',
        value: 'alarmTypeName',
      },
      {
        label: '出入场',
        value: 'inOrOut',
        width: '75px',
        map: inOrOutOp,
      },
      {
        label: '开闸时间',
        value: 'openTime',
        width: '100px',
      },
      {
        label: '通道',
        value: 'laneName',
        width: '75px',
      },
    ],
  },
  platform_alarm: {
    title: 'projectName',
    content: [
      {
        label: '告警类型',
        value: 'alarmTypeName',
      },
      {
        label: '告警时间',
        value: 'alarmTime',
      },
      {
        label: '告警内容',
        value: 'alarmContent',
      },
      {
        label: '来源',
        value: 'sourceTypeName',
        width: '70px',
      },
      {
        label: '告警设备',
        value: 'deviceName',
      },
      {
        label: '处理时间',
        value: 'handlingTime',
      },
    ],
  },
  door_error_logs: {
    title: 'projectName',
    content: [
      {
        label: '告警类型',
        value: 'alarmTypeName',
      },
      {
        label: '告警时间',
        value: 'alarmTime',
      },
      {
        label: '来源',
        value: 'sourceTypeName',
        width: '70px',
      },
      {
        label: '告警设备',
        value: 'deviceName',
      },
      {
        label: '处理时间',
        value: 'handlingTime',
      },
    ],
  },
}
