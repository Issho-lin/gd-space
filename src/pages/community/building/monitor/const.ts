/*
 * @Author: linqibin
 * @Date: 2022-05-31 11:34:05
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-11 08:35:23
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const initStatis = [
  {
    label: '全部',
    value: '--',
  },
  {
    label: '运行',
    value: '--',
  },
  {
    label: '停止',
    value: '--',
  },
  {
    label: '告警',
    value: '--',
  },
]

export function statisReducer(_state: any, payload: any) {
  return [
    {
      label: '全部',
      value: payload.deviceNum.toLocaleString(),
    },
    {
      label: '运行',
      value: payload.deviceRunningNum.toLocaleString(),
    },
    {
      label: '停止',
      value: payload.deviceErrorNum.toLocaleString(),
    },
    {
      label: '告警',
      value: payload.deviceAlarmNum.toLocaleString(),
    },
  ]
}
