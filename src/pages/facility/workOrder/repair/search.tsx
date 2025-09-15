/*
 * @Author: linqibin
 * @Date: 2023-06-28 16:35:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-19 15:30:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form } from '@/components'
import type { FormInstance } from 'antd'
import { DatePicker, Input } from 'antd'

interface IP {
  onSearch?: VoidFunction
  onReset?: VoidFunction
  form: FormInstance
}

const SearchForm: React.FC<IP> = ({ onReset, onSearch, form }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchKey">
          <Input placeholder="输入工单编号/内容" autoComplete="off" style={{ width: 200 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker style={{ width: 330 }} showTime />
        </Form.Item>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </Form>
    </>
  )
}

export default SearchForm
