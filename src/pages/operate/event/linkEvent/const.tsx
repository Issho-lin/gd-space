/*
 * @Author: liuyue
 * @Date: 2023-04-07 14:46:50
 * @LastEditors: liuyue
 * @LastEditTime: 2023-05-05 15:38:55
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

// import { EventStatusSpan } from '@/components'

// 安防事件状态
export const eventStatusOp = [
  { value: 0, label: '待处理' },
  { value: 1, label: '已处理' },
  { value: 2, label: '处理中' },
]

export const detailData = [
  {
    key: 1,
    field: 'TEXT',
    label: '事件名称',
    name: 'projectName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '时间',
    name: 'deviceName',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '设备名称',
    name: 'deviceId',
  },
  {
    key: 4,
    field: 'TEXT',
    label: 'MAC地址',
    name: 'position',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '事件图片',
    name: 'supplierName',
  },
]

export const _columns = [
  // {
  //   key: 'eventStatus',
  //   title: '事件状态',
  //   ellipsis: true,
  //   render: (status: number) => <EventStatusSpan status={status} />,
  // },
  // {
  //   key: 'eventLevel',
  //   title: '事件等级',
  //   ellipsis: true,
  //   render: (text: number) => (
  //     <ValidStatusSpan
  //       status={text}
  //       options={[
  //         { label: '一般', value: 0 },
  //         { label: '严重', value: 1 },
  //       ]}
  //     />
  //   ),
  // },
  {
    key: 'eventName',
    title: '事件名称',
    ellipsis: true,
  },
  {
    key: 'sceneName',
    title: '执行场景名称',
    ellipsis: true,
  },
  {
    key: 'deviceCode',
    title: '设备编号',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'projectName',
    title: '所属项目',
    ellipsis: true,
  },
  {
    key: 'projectAddress',
    title: '项目地址',
    ellipsis: true,
  },
  {
    key: 'deviceAddress',
    title: '设备地址',
    ellipsis: true,
  },
  {
    key: 'showEventCondition',
    title: '事件触发条件',
    ellipsis: true,
  },
  // {
  //   key: '4',
  //   title: '事件类型',
  //   ellipsis: true,
  // },
  {
    key: 'eventTriggerTime',
    title: '事件触发时间',
    ellipsis: true,
  },
  {
    key: 'eventDuration',
    title: '事件持续时长',
    ellipsis: true,
  },
  {
    key: 'eventProcessingTime',
    title: '事件处理时间',
    ellipsis: true,
  },
  {
    key: 'eventProcessingDesc',
    title: '事件处理描述',
    ellipsis: true,
  },
]

export const mColumns = [
  {
    key: 'sceneName',
    title: '执行场景名称',
    ellipsis: true,
  },
  {
    key: 'noticePlanName',
    title: '通知方案名称',
    ellipsis: true,
  },
  {
    key: 'noticeRuleName',
    title: '通知规则名称',
    ellipsis: true,
  },
  {
    key: 'noticeRule',
    title: '通知规则',
    ellipsis: true,
  },
  {
    key: 'noticeMessage',
    title: '通知消息',
    ellipsis: true,
  },
  {
    key: 'noticeLevel',
    title: '推送层级',
    ellipsis: true,
  },
  {
    key: 'showMethod',
    title: '显示方式',
    ellipsis: true,
  },
  {
    key: 'noticeTarget',
    title: '通知人员',
    ellipsis: true,
  },
  {
    key: 'noticeResult',
    title: '通知结果',
    ellipsis: true,
  },
]

export const dColumns = [
  {
    key: 'sceneName',
    title: '执行场景名称',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
  },
  {
    key: 'macAddress',
    title: 'MAC地址',
    ellipsis: true,
  },
  {
    key: 'executeContent',
    title: '执行内容',
    ellipsis: true,
  },
  {
    key: 'executeResult',
    title: '执行结果',
    ellipsis: true,
  },
  {
    key: 'executeTime',
    title: '执行时间',
    ellipsis: true,
  },
]

export const searchKeyTypeOp = [
  {
    label: '事件名称',
    value: 1,
  },
  {
    label: '设备名称',
    value: 2,
  },
  {
    label: '触发条件',
    value: 3,
  },
]
