/*
 * @Author: linqibin
 * @Date: 2022-04-28 18:30:55
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-10 14:46:45
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon, TdWithCopy } from '@/components'

export const chartsColor = {
  darker: {
    axisLabel: '#7BA9D2',
    axisLine: '#4A4F69',
    borderColor: '#232738',
    splitLine: '#4A4F69',
    legendColor: '#7BA9D2',
  },
  whiter: {
    axisLabel: '#3C3C3C',
    axisLine: '#979797',
    borderColor: '#ffffff',
    splitLine: '#DCDCDC',
    legendColor: '#3C3C3C',
  },
}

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

export const focusColumns = (type: number) => [
  {
    key: 'systemProjectName',
    title: '项目名称',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'currentValue',
    title: `${dataTip[type].current}(kW·h)`,
    ellipsis: true,
  },
  {
    key: 'beforeValue',
    title: `${dataTip[type].before}(kW·h)`,
    ellipsis: true,
    render: (text: string) => {
      return text || '0'
    },
  },
  {
    key: 'beforeValue',
    title: '增长',
    ellipsis: true,
    render: (text: string, record: any) => {
      const { currentValue, beforeValue } = record

      const types =
        currentValue > beforeValue ? 'rising' : currentValue < beforeValue ? 'falling' : 'noChange'
      const value = beforeValue
        ? ((Math.abs(currentValue - beforeValue) / beforeValue) * 100).toFixed(2) + '%'
        : '--%'

      return (
        <TdWithCopy padding={32}>
          <span style={{ display: 'flex' }}>
            {types === 'falling' && <Icon type="falling" color="rgba(60, 211, 51, 1)" />}
            {types === 'rising' && <Icon type="rising" color="rgba(240, 34, 34, 1)" />}
            {value}
          </span>
        </TdWithCopy>
      )
    },
  },
]

export const dataSource = [
  {
    id: 1,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: null,
  },
  {
    id: 2,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: '4472.34',
  },
  {
    id: 3,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: '3272.34',
  },
  {
    id: 4,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: '3472.34',
  },
  {
    id: 5,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: null,
  },
  {
    id: 6,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: '1472.34',
  },
  {
    id: 7,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: '3262.34',
  },
  {
    id: 8,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: '3372.34',
  },
  {
    id: 9,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: '3072.34',
  },
  {
    id: 10,
    projectName: '金海湾花园',
    deviceName: 'FE63476587',
    currentValue: '3472.34',
    beforeValue: '4472.34',
  },
]

export const energyOptions = [
  {
    label: '电',
    value: 1,
  },
  {
    label: '水',
    value: 2,
    disabled: true,
  },
  {
    label: '气',
    value: 3,
    disabled: true,
  },
  {
    label: '油',
    value: 4,
    disabled: true,
  },
]
