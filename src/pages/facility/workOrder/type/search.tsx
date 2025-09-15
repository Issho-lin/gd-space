/*
 * @Author: linqibin
 * @Date: 2023-06-27 18:36:25
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-19 15:31:25
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form } from '@/components'
import type { FormInstance } from 'antd'
import { Input, Select } from 'antd'

interface IP {
  onSearch?: VoidFunction
  onReset?: VoidFunction
  form: FormInstance
  projectOpts?: OptionsType[]
}

const SearchForm: React.FC<IP> = ({ onReset, onSearch, form, projectOpts }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            placeholder="选择所属项目"
            allowClear
            options={projectOpts}
            style={{ width: 200 }}
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入工单类型名称查询" autoComplete="off" style={{ width: 200 }} />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
      <Button onClick={onReset}>重置</Button>
    </>
  )
}

export default SearchForm
