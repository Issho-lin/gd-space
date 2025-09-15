/*
 * @Author: linqibin
 * @Date: 2024-09-06 17:25:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-04 09:05:41
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { useEffect, useState } from 'react'
import type { FormInstance } from 'antd'
import { Form, ButtonSeries, Button } from '@/components'
import { DatePicker, Select } from 'antd'
interface IP {
  form: FormInstance
  onSearch: () => void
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
            style={{ width: 225 }}
            options={projectOptions}
            value={projectId}
            onChange={(value) => {
              setProjectId(value)
              form.setFieldsValue({ storehouseId: undefined })
            }}
          />
        </Form.Item>
        <Form.Item name="timeRange">
          <RangePicker style={{ width: 250 }} placeholder={['开始日期', '结束日期']} />
        </Form.Item>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            查询
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </ButtonSeries>
      </Form>
    </>
  )
}
export default FilterForm
