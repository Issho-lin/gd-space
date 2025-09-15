/*
 * @Author: linqibin
 * @Date: 2023-06-27 18:36:25
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 15:03:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Select } from '@/components'
import { useApi, useResize } from '@/hooks'
import type { FormInstance } from 'antd'
import { DatePicker, Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  onSearch?: VoidFunction
  onReset?: VoidFunction
  form: FormInstance
}

const SearchForm: React.FC<IP> = ({ onReset, onSearch, form }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [size] = useResize()

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            placeholder="所属项目"
            style={{ width: size <= 1800 ? 160 : 200 }}
            options={projectOptions}
            allowClear
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input
            placeholder="工单编号/内容"
            autoComplete="off"
            style={{ width: size <= 1800 ? 160 : 200 }}
          />
        </Form.Item>
        <Form.Item name="deviceSearch">
          <Input
            placeholder="设备名称/位置"
            autoComplete="off"
            style={{ width: size <= 1800 ? 160 : 200 }}
          />
        </Form.Item>
        <Form.Item name="peopleSearch">
          <Input
            placeholder="工单发起人/维修人员"
            autoComplete="off"
            style={{ width: size <= 1800 ? 160 : 200 }}
          />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker showTime style={{ width: 330 }} />
        </Form.Item>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </Form>
    </>
  )
}

export default SearchForm
