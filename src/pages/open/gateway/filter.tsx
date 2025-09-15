/*
 * @Author: linqibin
 * @Date: 2023-02-09 14:31:21
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-09 16:27:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  projectOptions: OptionsType[]
}

const FilterForm: React.FC<IP> = ({ form, onSearch, projectOptions }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="请选择项目"
            style={{ width: 160 }}
            allowClear
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input style={{ width: 220 }} placeholder="请输入厂商/网关名称进行搜索" />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
    </>
  )
}
export default FilterForm
