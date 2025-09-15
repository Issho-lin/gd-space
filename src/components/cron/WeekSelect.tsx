/*
 * @Author: linqibin
 * @Date: 2023-05-16 11:14:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-14 15:36:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { useContext } from 'react'
import type { SelectProps } from 'antd'
import { Select } from 'antd'
import GlobalContext from './GlobalContext'

const weekOptions = {
  SUN: '星期日',
  MON: '星期一',
  TUE: '星期二',
  WED: '星期三',
  THU: '星期四',
  FRI: '星期五',
  SAT: '星期六',
}

export { weekOptions as weekOptionsObj }

const WeekSelect: React.FC<SelectProps<any>> = (props) => {
  const { language } = useContext(GlobalContext)
  const { week: weekOptionsByL } = language
  return (
    <Select size="small" {...props} onClick={(e) => e.preventDefault()}>
      {Object.entries(weekOptions).map(([weekCode, weekName]) => {
        return (
          <Select.Option key={weekCode} value={weekCode}>
            {/* @ts-ignore */}
            {weekOptionsByL?.[`${weekCode}`.toLocaleLowerCase()] || weekName}
          </Select.Option>
        )
      })}
    </Select>
  )
}

export default WeekSelect
