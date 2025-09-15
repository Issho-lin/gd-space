/*
 * @Author: linqibin
 * @Date: 2023-07-12 08:36:57
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-15 16:38:33
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import WaitReceiveOrder from './Wait'
import ContactOrder from './Contact'
import RepairOrder from './Repair'
import ConfirmOrder from './Confirm'
import ChargeOrder from './Charge'
import AlarmHandle from './Alarm/Handle'
import AlarmCharge from './Alarm/Charge'
import type { ConfigItems } from './Normal'

export default {
  '1': WaitReceiveOrder,
  '2': ContactOrder,
  '3': RepairOrder,
  '4': ConfirmOrder,
  '5': ChargeOrder,
  '6': AlarmHandle,
  '7': AlarmCharge,
}

export const ConfigMap: Record<string, ConfigItems> = {
  // 创建工单
  '1': {
    hasDispatchType: false,
    hasMultiMode: false,
    hasExceptionHandle: false,
    hasForward: false,
    nodeHandler: null,
    handlerOpt: null,
    hasNotify: false,
  },
  // 待接单
  '2': {
    hasDispatchType: true,
    hasMultiMode: false,
    hasExceptionHandle: false,
    hasForward: false,
    hasNotify: true,
    nodeHandler: {
      title: '调度人设置',
      lastTaskChoiceAssignee: false,
    },
    handlerOptTitle: '调度人操作',
    handlerOpt: [
      {
        title: '派单',
        type: 'resolve',
        desc: '流程进入下一步',
      },
    ],
  },
  // 与客户联系上门
  '3': {
    hasDispatchType: false,
    hasMultiMode: false,
    hasExceptionHandle: false,
    hasForward: false,
    hasNotify: true,
    nodeHandler: {
      title: '节点处理人',
      lastTaskChoiceAssignee: true,
    },
    handlerOptTitle: '处理人操作',
    handlerOpt: [
      {
        title: '通过',
        type: 'resolve',
        desc: '流程进入下一步',
      },
    ],
  },
  // 维修处理
  '4': {
    hasDispatchType: false,
    hasMultiMode: false,
    hasExceptionHandle: true,
    hasForward: false,
    hasNotify: true,
    nodeHandler: {
      title: '节点处理人',
      lastTaskChoiceAssignee: true,
    },
    handlerOptTitle: '处理人操作',
    handlerOpt: [
      {
        title: '通过',
        type: 'resolve',
        desc: '流程进入下一步',
      },
    ],
  },
  // 完成确认
  '5': {
    hasDispatchType: false,
    hasMultiMode: true,
    hasExceptionHandle: true,
    hasForward: false,
    hasNotify: true,
    nodeHandler: {
      title: '节点处理人',
      lastTaskChoiceAssignee: true,
    },
    handlerOptTitle: '处理人操作',
    handlerOpt: [
      {
        title: '通过',
        type: 'resolve',
        desc: '流程进入下一步',
      },
    ],
  },
  // 主管处理
  '6': {
    hasDispatchType: false,
    hasMultiMode: false,
    hasExceptionHandle: true,
    hasForward: false,
    hasNotify: true,
    nodeHandler: {
      title: '节点处理人',
      lastTaskChoiceAssignee: false,
    },
    handlerOptTitle: '处理人操作',
    handlerOpt: [
      {
        title: '通过',
        type: 'resolve',
        desc: '流程进入下一步',
      },
      {
        title: '驳回',
        type: 'reject',
        desc: '流程回退到某个节点',
      },
    ],
  },
  // 告警处理
  '7': {
    hasDispatchType: false,
    hasMultiMode: false,
    hasExceptionHandle: false,
    hasForward: true,
    hasNotify: true,
    nodeHandler: {
      title: '节点处理人',
      lastTaskChoiceAssignee: true,
    },
    handlerOptTitle: '处理人操作',
    handlerOpt: [
      {
        title: '通过',
        type: 'resolve',
        desc: '流程进入下一步',
      },
    ],
  },
  // 告警主管处理
  '8': {
    hasDispatchType: false,
    hasMultiMode: false,
    hasExceptionHandle: false,
    hasForward: false,
    hasNotify: true,
    nodeHandler: {
      title: '节点处理人',
      lastTaskChoiceAssignee: false,
    },
    handlerOptTitle: '处理人操作',
    handlerOpt: [
      {
        title: '通过',
        type: 'resolve',
        desc: '流程进入下一步',
      },
      {
        title: '驳回',
        type: 'reject',
        desc: '流程回退到某个节点',
      },
    ],
  },
  // 应急预案--无开关
  '9': {
    hasDispatchType: false,
    hasMultiMode: false,
    hasExceptionHandle: false,
    hasForward: false,
    nodeHandler: null,
    handlerOpt: null,
    hasNotify: false,
    actNameEditable: true,
    actNameToBusiness: true,
    hasSwitch: false,
  },
  // 应急预案--有开关
  '10': {
    hasDispatchType: false,
    hasMultiMode: false,
    hasExceptionHandle: false,
    hasForward: false,
    nodeHandler: null,
    handlerOpt: null,
    hasNotify: false,
    actNameEditable: true,
    actNameToBusiness: true,
    hasSwitch: true,
  },
}

export const ActId_Prefix = 'Activity_'
export const ExceptionHandleOpt = [
  {
    value: 0,
    label: '不处理',
  },
  {
    value: 1,
    label: '通过',
  },
  {
    value: 2,
    label: '转办',
  },
]

export const TimeoutDateTypeOpt = [
  {
    value: 'minute',
    label: '分钟',
  },
  {
    value: 'hour',
    label: '小时',
  },
  {
    value: 'day',
    label: '天',
  },
]

export const AutoOperatorTypeOpt = [
  {
    value: 1,
    label: '保持当前状态',
  },
  {
    value: 2,
    label: '关闭',
  },
]
