/*
 * @Author: linqibin
 * @Date: 2023-07-13 14:32:22
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-19 08:54:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { InputNumber, Space } from 'antd'
import { useMemo } from 'react'

interface IP {
  width?: string | number
  value?: string
  onChange?: (value: string) => void
  limitProps?: any
}

const NumRange: React.FC<IP> = ({ width = '100%', value, onChange, limitProps }) => {
  const [min, max] = useMemo(() => {
    if (!value) {
      return []
    }
    return value?.split(',')
  }, [value])

  const onChangeMin = (v: string) => {
    onChange?.(`${v ?? ''},${max ?? ''}`)
  }

  const onChangeMax = (v: string) => {
    onChange?.(`${min ?? ''},${v ?? ''}`)
  }

  return (
    <Space style={{ width }}>
      <InputNumber
        style={{ width: '100%' }}
        value={min}
        min={
          limitProps?.min !== undefined && limitProps?.min !== null
            ? `${limitProps.min}`
            : `${Number.MIN_SAFE_INTEGER}`
        }
        max={max !== undefined && max !== '' && max !== null ? `${+max - 1}` : max}
        placeholder={`最小值 ${
          limitProps?.min !== undefined && limitProps?.min !== null ? `(${limitProps.min})` : ''
        }`}
        onChange={onChangeMin as any}
        // precision={limitProps?.precise}
        // step={limitProps?.step}
      />
      <span>~</span>
      <InputNumber
        style={{ width: '100%' }}
        value={max}
        min={min !== undefined && min !== '' && min !== null ? `${+min + 1}` : min}
        max={
          limitProps?.max !== undefined && limitProps?.max !== null
            ? `${limitProps.max}`
            : `${Number.MAX_SAFE_INTEGER}`
        }
        placeholder={`最大值 ${
          limitProps?.max !== undefined && limitProps?.max !== null ? `(${limitProps.max})` : ''
        }`}
        onChange={onChangeMax as any}
        // precision={limitProps?.precise}
        // step={limitProps?.step}
      />
    </Space>
  )
}
export default NumRange
