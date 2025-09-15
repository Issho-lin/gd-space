/*
 * @Author: linqibin
 * @Date: 2023-07-28 11:09:15
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-25 09:52:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstance } from 'antd'
import { DatePicker } from 'antd'
import { Input } from 'antd'

interface IP {
  form: FormInstance
  onSearch: () => void
  onReset: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="applyerName">
          <Input placeholder="借用人姓名" style={{ width: 200 }} autoComplete="off" />
        </Form.Item>
        <Form.Item name="materialName">
          <Input placeholder="物料名称" style={{ width: 200 }} autoComplete="off" />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            placeholder={['预计归还开始时间', '预计归还结束时间']}
            style={{ width: 320 }}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" onClick={onSearch}>
          查询
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
