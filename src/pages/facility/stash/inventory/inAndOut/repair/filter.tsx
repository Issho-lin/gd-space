/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-18 10:05:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { DatePicker, Input, Select } from 'antd'
import { useEffect, useState } from 'react'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch }) => {
  const [projectId, setProjectId] = useState<number>()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const {
    StashManage: { useStashListByProject },
  } = useApi('Facility')
  const { stashList, fetchStashListByProject } = useStashListByProject()

  useEffect(() => {
    if (!projectId) return
    fetchStashListByProject({ projectId: projectId })
  }, [fetchStashListByProject, projectId])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { RangePicker } = DatePicker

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
            style={{ width: 125 }}
            options={projectOptions}
            value={projectId}
            onChange={(value) => {
              setProjectId(value)
              form.setFieldsValue({ storehouseId: undefined })
            }}
          />
        </Form.Item>
        <Form.Item name="storehouseId">
          <Select placeholder="请选择仓库" style={{ width: 125 }}>
            {stashList.map((item) => (
              <Select.Option key={item.id} value={item.id}>
                {item.storehouseName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="workOrderNumber">
          <Input placeholder="请输入工单编号" style={{ width: 130 }} />
        </Form.Item>
        <Form.Item name="applicantName">
          <Input placeholder="请输入申请人" style={{ width: 120 }} />
        </Form.Item>
        <Form.Item name="timeRange">
          <RangePicker style={{ width: 220 }} placeholder={['开始日期', '结束日期']} />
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
