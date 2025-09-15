/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: liuyue
 * @LastEditTime: 2023-02-28 15:43:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'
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
    if (projectOptions.length === 1) {
      const cur = projectOptions[0]
      form.setFieldsValue({
        projectId: cur.value,
      })
      onSearch?.()
    }
  }, [projectOptions, form, onSearch])

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select options={projectOptions} placeholder="请选择项目" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="loopGroupName">
          <Input placeholder="请输入分组名称" style={{ width: 190 }} />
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
