/*
 * @Author: linqibin
 * @Date: 2023-05-23 09:29:45
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-29 10:46:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ConditionSymbol, DataType } from '../const'
import { DatePicker, Input, InputNumber, Select } from 'antd'
import dayjs from 'dayjs'
import NumRange from './NumRange'

interface IP {
  limitProps?: any
  width?: string | number
  dataType?: DataType
  value?: any
  onChange?: (value: any, opt?: any) => void
  allowClear?: boolean
  operator?: string
}

const SpecsItem: React.FC<IP> = ({
  limitProps,
  width = '100%',
  dataType,
  value,
  onChange,
  allowClear,
  operator,
}) => {
  console.log(dataType, limitProps)
  if (!limitProps) {
    return (
      <Input
        style={{ width }}
        placeholder="输入对比值"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
    )
  }
  const { defaultValue, min, max, step, precise, unit, length } = limitProps

  if (dataType === DataType.DATE) {
    return (
      <DatePicker
        style={{ width }}
        value={dayjs(value)}
        showTime
        onChange={(_e, str) => onChange?.(str)}
      />
    )
  }
  if (dataType === DataType.INT) {
    const range = min && max ? `${min}~${max} ` : ''
    if (operator === ConditionSymbol.between) {
      return <NumRange value={value} onChange={onChange} limitProps={limitProps} />
    }
    return (
      <InputNumber
        placeholder={`${range}${step ? ' 步长' + step : ''}`}
        min={min}
        max={max}
        step={step}
        precision={0}
        style={{ width }}
        addonAfter={unit}
        defaultValue={defaultValue}
        value={value}
        onChange={onChange}
      />
    )
  }
  if (dataType === DataType.FLOAT || dataType === DataType.DOUBLE) {
    const range = min && max ? `，范围：${min}~${max} ` : ''
    if (operator === ConditionSymbol.between) {
      return <NumRange value={value} onChange={onChange} limitProps={limitProps} />
    }
    return (
      <InputNumber
        placeholder={`输入对比值${range}${step ? '，步长：' + step : ''} ${
          precise ? '，精度：' + precise : ''
        }`}
        min={min}
        max={max}
        precision={precise ?? undefined}
        style={{ width }}
        addonAfter={unit}
        defaultValue={defaultValue}
        onChange={onChange}
        value={value}
      />
    )
  }
  if (dataType === DataType.TEXT) {
    return (
      <Input
        placeholder={`最大长度：${length}`}
        addonAfter={unit}
        maxLength={length}
        style={{ width }}
        defaultValue={defaultValue}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
    )
  }
  if (dataType === DataType.BOOL || dataType === DataType.ENUM) {
    return (
      <Select
        options={limitProps}
        fieldNames={{ label: 'name', value: 'value' }}
        style={{ width }}
        defaultValue={defaultValue}
        placeholder="选择对比值"
        onChange={onChange}
        value={value}
        allowClear={allowClear}
      />
    )
  }
  if (dataType === DataType.RAW) {
    return (
      <InputNumber
        style={{ width }}
        placeholder="输入对比值"
        max={Number.MAX_SAFE_INTEGER}
        min={Number.MIN_SAFE_INTEGER}
        defaultValue={defaultValue}
        onChange={onChange}
        value={value}
      />
    )
  }
  return (
    <Input
      style={{ width }}
      placeholder="输入对比值"
      defaultValue={defaultValue}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
    />
  )
}
export default SpecsItem
