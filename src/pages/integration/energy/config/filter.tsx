/*
 * @Author: linqibin
 * @Date: 2023-02-16 17:18:16
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-16 17:21:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
  projectOpt: OptionsType[]
}

const FilterForm: React.FC<IP> = ({ form, onReset, onSearch, projectOpt }) => {
  const handleReset = () => {
    form.resetFields()
    onReset?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOpt}
            placeholder="请选择项目"
            allowClear
            style={{ width: 180 }}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="searchDeviceKey">
          <Input placeholder="输入设备名称/编号" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入用户姓名/编号" style={{ width: 180 }} />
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
