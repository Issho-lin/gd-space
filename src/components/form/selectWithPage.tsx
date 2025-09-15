/*
 * @Author: linqibin
 * @Date: 2024-07-05 14:09:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-05 15:40:20
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from 'antd'
import type { DefaultOptionType, SelectProps } from 'antd/lib/select'
import debounce from 'lodash/debounce'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
const SelectWithPage: React.FC<
  SelectProps & {
    /** 作为更新查询的依赖，普通对象需要用 useMemo 缓存 */
    extraQueryParams?: any
    fetchOptions: (
      page: {
        pageNum: number
        pageSize: number
      },
      searchKey?: string,
      extra?: any,
    ) => void
    total: number
  }
> & {
  Option: typeof Select.Option
} = ({
  fetchOptions,
  extraQueryParams,
  total,
  showSearch = true,
  optionFilterProp = 'label',
  ...rest
}) => {
  const { t } = useTranslation('components')
  const page = useRef({
    pageNum: 1,
    pageSize: 10,
  })
  const [searchKey, setSearchKey] = useState('')
  const [options, setOptions] = useState<typeof rest.options>([])
  useEffect(() => {
    page.current = {
      pageNum: 1,
      pageSize: 10,
    }
    fetchOptions(page.current, searchKey, extraQueryParams)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [extraQueryParams, searchKey])
  const onPopupScroll = (e) => {
    e.persist()
    const { target } = e
    // 滚动 触底 看接口是否还有剩余的值没传过来
    if (target.scrollTop + target.offsetHeight === target.scrollHeight) {
      console.log(t('$触底了$'))
      if (options?.length === total) {
        return
      }
      page.current = {
        pageNum: page.current.pageNum + 1,
        pageSize: 10,
      }
      fetchOptions(page.current, searchKey, extraQueryParams)
    }
  }
  const onSearch = debounce((value: string) => {
    console.log('searchKey---', value)
    setSearchKey(value)
  }, 1000)
  useEffect(() => {
    if (page.current.pageNum === 1) {
      setOptions(rest.options ?? [])
    } else {
      setOptions((pre) => pre?.concat(rest.options ?? []))
    }
  }, [rest.options])
  const onChange = (value: any, option: DefaultOptionType | DefaultOptionType[]) => {
    console.log(value, option)
    rest.onChange?.(value, option)
    setSearchKey('')
  }
  return (
    <Select
      onPopupScroll={onPopupScroll}
      {...rest}
      options={options}
      showSearch={showSearch}
      optionFilterProp={optionFilterProp}
      onSearch={onSearch}
      onChange={onChange}
    />
  )
}
SelectWithPage.Option = Select.Option
export default SelectWithPage
