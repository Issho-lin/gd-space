/*
 * @Author: linqibin
 * @Date: 2022-02-24 15:38:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 16:47:17
 * @Description: 项目下拉组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Select } from '@/components'
import { useEffect, useMemo, useState } from 'react'
import Cache from '@/utils/cache'
import styles from './selectWithCache.module.less'
import type { SelectProps } from 'antd/lib/select'

interface PropsType extends SelectProps<any> {
  width?: number | string
  formItem?: boolean
  initValue?: boolean
  // 约定包含'selectedCache'字段
  cacheKey?: string
  options: OptionsType[]
  resetStyle?: boolean
}

const SelectWithCache: React.FC<PropsType> = ({
  width = 240,
  value,
  onChange,
  allowClear,
  style,
  children,
  // formItem,
  initValue,
  cacheKey,
  options,
  showSearch = true,
  optionFilterProp = 'children',
  resetStyle,
  ...rest
}) => {
  const [init, setInit] = useState(true)
  const [opt, setOpt] = useState<any>()

  const _value = useMemo(() => {
    if (!init || !initValue || value !== undefined) {
      return value
    }
    const selectedCache = cacheKey && Cache.get(cacheKey)
    if (selectedCache?.value && options?.length > 0) {
      if (options.filter((item) => item.value === selectedCache?.value).length > 0) {
        setOpt(selectedCache)
        return selectedCache.value
      } else {
        setOpt(options[0])
        return options[0].value
      }
    }

    if (options?.length > 0) {
      setOpt(options[0])
      return options[0].value
    }

    if (options?.length === 0) {
      setOpt([])
      return undefined
    }
  }, [cacheKey, init, initValue, options, value])

  useEffect(() => {
    if (initValue && value === undefined && _value !== undefined) {
      // @ts-ignore
      onChange?.(_value, opt)
    }
  }, [_value, initValue, onChange, opt, value])

  return (
    <Select
      style={{
        width,
        ...style,
      }}
      value={_value}
      onChange={(v, o) => {
        if (cacheKey) {
          Cache.set(cacheKey, o)
        }
        setInit(false)
        onChange?.(v, o)
      }}
      allowClear={allowClear}
      showSearch={showSearch}
      optionFilterProp={optionFilterProp}
      className={!resetStyle ? styles.project_selector : ''}
      {...rest}
    >
      {children}
      {options.map((item) => (
        <Select.Option key={item.value} value={item.value} extra={item}>
          {item.label}
        </Select.Option>
      ))}
    </Select>
  )
}

export default SelectWithCache
