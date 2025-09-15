/*
 * @Author: linqibin
 * @Date: 2023-02-07 16:23:17
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-02 17:01:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Select } from '@/components'
import { Input } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { useEffect } from 'react'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  projectOpt: OptionsType[]
}

const FilterForm: React.FC<IP> = ({ form, onSearch, projectOpt }) => {
  useEffect(() => {
    if (projectOpt.length === 1) {
      const cur = projectOpt[0]
      form.setFieldsValue({
        projectId: cur.value,
      })
      onSearch?.()
    }
  }, [projectOpt, form, onSearch])
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOpt}
            placeholder="请选择项目"
            style={{ width: 180 }}
            showSearch
            optionFilterProp="label"
            allowClear
          />
        </Form.Item>
        <Form.Item name="strategyName">
          <Input placeholder="请输入策略名称" style={{ width: 200 }} maxLength={50} />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
    </>
  )
}
export default FilterForm
