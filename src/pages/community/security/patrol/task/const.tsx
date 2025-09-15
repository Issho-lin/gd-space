/*
 * @Author: liuyue
 * @Date: 2022-04-07 09:17:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 09:49:02
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Cascader, Form } from 'antd'

//addForm配置
export const taskTypeOption = {
  video: {
    label: '视频',
    checkTimeLabel: '视频截取长度',
    timeMoreLabel: '视频截取时段',
  },
  picture: {
    label: '图片',
    checkTimeLabel: '图片查看时长',
    timeMoreLabel: '抓图时段',
  },
}

export const buildTaskFormData = (data: {
  projectOptions: any[]
  taskType: string
  validateCheckTime: () => void
}) => {
  const Fileds = [
    {
      key: '1',
      field: 'SPAN',
      name: 'taskSet',
      label: '任务设置',
    },
    {
      key: 'projectId',
      field: 'SELECT',
      name: 'projectId',
      label: '所属项目',
      options: data.projectOptions,
      rules: [{ required: true, message: '请选择所属项目' }],
    },
    {
      key: '3',
      field: 'INPUT',
      name: 'name',
      label: '巡更任务名称',
      rules: [
        { required: true },
        { pattern: /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/, message: '只能输入中英文、数字或下划线' },
      ],
      props: { maxLength: 20, showCount: true },
    },
    {
      key: '4',
      field: 'DATEPICKER',
      name: 'effectTime',
      label: '任务生效时间',
      rules: [{ required: true, message: '请选择任务生效时间' }],
    },
    {
      key: '5',
      field: 'RADIO',
      name: 'modeType',
      label: '任务生成方式',
      rules: [{ required: true, message: '' }],
      option: [
        { label: '执行人员手动生成', value: 1, disable: false },
        { label: '系统自动生成', value: 0, disable: true },
      ],
    },
    {
      key: '6',
      field: 'SPAN',
      name: 'equipmentText',
      label: '巡更设备',
    },
    {
      key: '7',
      field: 'EQUIPMENT',
      name: 'devices',
      label: '',
      rules: [{ required: true }],
    },
    {
      key: '8',
      field: 'SPAN',
      name: 'vidioSet',
      label: taskTypeOption[data.taskType]?.label + '巡更设置',
    },
    {
      key: '9',
      field: 'RADIO',
      name: 'cycleType',
      label: '巡更时间',
      rules: [{ required: true, message: '' }],
      option: [
        { label: '每天', value: 0, disable: false },
        { label: '每周', value: 1, disable: false },
        { label: '每月', value: 2, disable: false },
      ],
    },
    {
      key: '10',
      field: 'TIMEMORE',
      name: 'cycleTime',
      label: '',
      rules: [{ required: true }],
    },
    {
      key: '11',
      field: 'TIMEORANGE',
      name: 'timeList',
      label: taskTypeOption[data.taskType]?.timeMoreLabel,
      rules: [{ required: true, message: '请选择' + taskTypeOption[data.taskType]?.timeMoreLabel }],
    },
    {
      key: '12',
      field: 'INPUT',
      name: 'checkTime',
      label: taskTypeOption[data.taskType]?.checkTimeLabel,
      rules: [{ required: true, validator: data.validateCheckTime }],
    },
    {
      key: '13',
      field: 'SPAN',
      name: 'men',
      label: '执行人员',
    },
    {
      key: '14',
      field: 'EXECUTIVE',
      name: 'personList',
      label: '任务执行人员',
      rules: [{ required: true }],
    },
  ]
  return Fileds
}

//巡更设备列表
const deviceStatusOptions = {
  0: '未激活',
  1: '在线',
  2: '离线',
}

export const buildEquipmentcolumns = (data: {
  standardsOptions: any[]
  standardsChange: (record: any, v: any[]) => void
}) => [
  {
    key: 'deviceName',
    title: '视频设备名称',
    ellipsis: true,
    width: 170,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'spaceName',
    title: '设备位置',
    ellipsis: true,
    width: 140,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'standards',
    title: '稽查标准',
    ellipsis: true,
    width: 190,
    render: (_text: string, record: any) => {
      return (
        <Form.Item
          name={`equipment-${record.deviceId}`}
          rules={[{ required: true, message: '请选择稽查标准' }]}
        >
          <Cascader
            placeholder={'请选择稽查标准'}
            options={data.standardsOptions}
            fieldNames={{ label: 'standName', value: 'id', children: 'child' }}
            bordered={false}
            onChange={(v) => data.standardsChange(record, v)}
          />
        </Form.Item>
      )
    },
  },
]

//巡更设备详情列表
export const equipmentDetailcolumns = [
  {
    key: 'deviceName',
    title: '设备名称',
    width: 150,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'deviceId',
    title: '设备ID',
    width: 190,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'spaceName',
    title: '设备位置',
    ellipsis: true,
    width: 130,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'deviceStatus',
    title: '在线状态',
    width: 70,
    render: (text: number) => {
      return <span className={'deviceStatus_' + text}>{deviceStatusOptions[text]}</span>
    },
  },
]
export const cycleTypeOption = {
  0: '每天',
  1: '每周',
  2: '每月',
}

export const weekOption = {
  1: '周一',
  2: '周二',
  3: '周三',
  4: '周四',
  5: '周五',
  6: '周六',
  7: '周日',
}

export const taskStatusOption = {
  0: '正常运行',
  1: '已结束',
  2: '未开始',
}

export const filtersOptions = [
  {
    value: 0,
    label: '正常运行',
  },
  {
    value: 1,
    label: '已结束',
  },
  {
    value: 2,
    label: '未开始',
  },
]

//任务列表
export const taskColumns = [
  {
    key: 'projectName',
    title: '项目名称',
    width: 120,
    ellipsis: true,
  },
  {
    key: 'name',
    title: '巡更任务名称',
    width: 150,
    ellipsis: true,
  },
  {
    key: 'type',
    title: '任务类型',
    width: 90,
    ellipsis: true,
    render: (text: number) => {
      return text === 0 ? '图片巡更' : '视频巡更'
    },
  },
  {
    key: 'startTime',
    title: '任务周期',
    width: 200,
    render: (_text: string, record: any) => {
      return record.startTime + '-' + record.endTime
    },
    ellipsis: true,
  },
  {
    key: 'cycleStartTime',
    title: '巡更时间',
    width: 200,
    render: (_text: any, record: any) => {
      const { cycleStartTime, cycleEndTime, cycleDay, cycleType } = record
      let timeOrange = '--'
      if (cycleStartTime && cycleEndTime) {
        timeOrange = cycleStartTime + '-' + cycleEndTime
      }

      let cycleDayAry = cycleDay ? cycleDay.split(',') : []
      //周
      if (cycleType === 1) {
        cycleDayAry = cycleDayAry.map((item: number) => {
          return weekOption[item]
        })
      }
      //月
      if (cycleType === 2) {
        cycleDayAry = cycleDayAry.map((item: number) => {
          return item + '日'
        })
      }

      if (cycleType === 0) {
        return '每天  ' + timeOrange
      } else {
        return cycleDayAry.join(',') + ' ' + timeOrange
      }
    },
    ellipsis: true,
  },
  {
    key: 'deviceCount',
    title: '设备数量',
    width: 90,
    ellipsis: true,
    render: (text: string) => {
      return text || '0'
    },
  },
  {
    key: 'executorName',
    title: '执行人员',
    width: 170,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
]

const taskType = {
  0: '图片巡更',
  1: '视频巡更',
}

const modeType = {
  0: '系统自动生成',
  1: '执行人员手动生成',
}

export const detailInfo = [
  { label: '巡更任务名称', value: 'name' },
  { label: '所属项目', value: 'projectName' },
  { label: '任务类型', value: 'type', map: taskType },
  { label: '任务生效时间', value: 'startTime', subValue: 'endTime' },
  { label: '任务生成方式', value: 'modeType', map: modeType },
]

//巡更设备详情列表
export const detailColumns = [
  {
    key: 'deviceName',
    title: '视频设备名称',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'spaceName',
    title: '设备位置',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'standardParentName',
    title: '稽查标准',
    ellipsis: true,
    render: (_text: string, record: any) => {
      const { standardParentName, standardChildrenName } = record
      return standardParentName + '-' + standardChildrenName
    },
  },
]
