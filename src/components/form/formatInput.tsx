/*
 * @Author:liuyue
 * @Date:2023-05-09 11:20:40
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-07 16:41:03
 * @Description: 限制输入中英文数字的input
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Input } from 'antd'
import type { InputProps, FormInstance } from 'antd'

const FormatInput: React.FC<
  InputProps & {
    onChange?: (v?: string) => void
    name: string
    ref?: any
    form?: FormInstance
  }
> = ({ form, name, onChange, width, style, ref, ...props }) => {
  const [value, setValue] = useState<string>()
  const handleChange = useCallback(
    (e) => {
      const { value: v } = e.target
      setValue(v)
      onChange?.(v)
    },
    [onChange],
  )

  const checkAndSetInputData = useCallback(
    (e) => {
      form?.setFieldsValue({
        [name]: e.target.value?.replace(/[^\u4e00-\u9fa5^a-z^A-Z^0-9]/gi, '') || '',
      })
    },
    [form, name],
  )

  return (
    <Input
      value={value}
      onChange={handleChange}
      style={{ width, ...style }}
      onBlur={(e) => checkAndSetInputData(e)}
      ref={ref}
      autoComplete="off"
      {...props}
    />
  )
}
export default FormatInput
