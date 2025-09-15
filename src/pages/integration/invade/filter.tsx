/*
 * @Author: linqibin
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-10 11:31:33
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import { DatePicker, Input } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { useEffect } from 'react'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
}

const FilterForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const handleReset = () => {
    form.resetFields()
    onReset?.()
  }

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="请选择项目"
            allowClear
            style={{ width: 180 }}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="请输入设备名称" maxLength={50} style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            placeholder={['告警起始时间', '告警截止时间']}
            style={{ width: 260 }}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default FilterForm
