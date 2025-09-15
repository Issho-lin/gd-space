/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 09:23:32
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { useEffect, useState } from 'react'
import { Button, Form, ButtonSeries } from '@/components'
import { Input, Select, DatePicker } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch }) => {
  const { RangePicker } = DatePicker
  const [projectId, setProjectId] = useState<number>()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            placeholder="请选择项目"
            style={{ width: 180 }}
            options={projectOptions}
            value={projectId}
            onChange={(value) => {
              setProjectId(value)
              form.setFieldsValue({ storehouseId: undefined })
            }}
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="物料名称/编号" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="timeRange">
          <RangePicker style={{ width: 250 }} placeholder={['开始日期', '结束日期']} />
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
