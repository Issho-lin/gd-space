/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-17 17:15:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input, Select } from 'antd'
import { useEffect } from 'react'

interface IP {
  projectOptions: OptionsType[]
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IP> = ({ projectOptions, form, onSearch }) => {
  const handleReset = () => {
    form.resetFields(['name'])
    form.setFieldsValue({ projectId: projectOptions?.[0]?.value })
    onSearch?.()
  }

  useEffect(() => {
    if (!form.getFieldValue('projectId')) {
      form.setFieldsValue({ projectId: projectOptions?.[0]?.value })
      onSearch?.()
    }
  }, [form, onSearch, projectOptions])

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="选择项目"
            allowClear
            style={{ width: 160 }}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="name">
          <Input
            placeholder={'请输入模板名称'}
            style={{
              width: 190,
            }}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索{' '}
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default FilterForm
