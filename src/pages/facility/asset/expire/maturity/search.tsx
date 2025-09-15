/*
 * @Author: linqibin
 * @Date: 2023-06-27 14:32:47
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-27 17:55:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IP {
  onSearch?: () => void
  onReset?: () => void
  form?: FormInstance
}

const SearchForm: React.FC<IP> = ({ onSearch, form, onReset }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchKey">
          <Input placeholder="输入设备资产名称/编号查询" style={{ width: 220 }} />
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
