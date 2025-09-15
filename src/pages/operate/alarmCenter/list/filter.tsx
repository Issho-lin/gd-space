/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-07 10:49:51
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { DatePicker } from 'antd'
import { useEffect } from 'react'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  projectOptions: any[]
}
const FilterForm: React.FC<IP> = ({ form, onSearch, projectOptions }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }

  useEffect(() => {
    if (projectOptions?.length === 1) {
      form.setFieldsValue({
        projectIds: projectOptions[0].value,
      })

      onSearch?.()
    }
  }, [form, onSearch, projectOptions])

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectIds">
          <Select options={projectOptions} placeholder="请选择项目" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="warningSource">
          <Select
            options={[
              { label: '系统', value: 1 },
              { label: 'IoT', value: 2 },
            ]}
            placeholder="请选择告警来源"
            style={{ width: 180 }}
          />
        </Form.Item>
        <Form.Item name="rangeDate">
          <DatePicker.RangePicker style={{ width: 260 }} />
        </Form.Item>
        {/* <Form.Item name="status">
          <Select options={alarmOptions} placeholder="请选择消警状态" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="请输入告警设备名称" style={{ width: 190 }} />
        </Form.Item> */}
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
