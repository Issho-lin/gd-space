/*
 * @Author: linqibin
 * @Date: 2023-05-25 18:02:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-02 08:56:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Select } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { DatePicker } from 'antd'
import { Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  form: FormInstance
  onSearch?: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (projectOptions?.length) {
      form.setFieldsValue({
        projectId: projectOptions[0].value,
      })
      onSearch?.()
    }
  }, [form, onSearch, projectOptions])

  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="选择项目名称"
            style={{ width: 220 }}
            allowClear={false}
            onChange={onSearch}
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="请输入姓名/工号" style={{ width: 220 }} maxLength={30} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker style={{ width: 280 }} />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
    </>
  )
}
export default SearchForm
