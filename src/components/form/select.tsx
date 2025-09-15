/*
 * @Author: linqibin
 * @Date: 2022-01-27 16:32:55
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 14:48:26
 * @Description: antd-select
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import { Select } from 'antd'
import type { SelectProps } from 'antd/lib/select'

export default class _Select extends React.Component<SelectProps<any>> {
  static Option = Select.Option
  render() {
    const { children, ...rest } = this.props
    return <Select {...rest}>{children}</Select>
  }
}
