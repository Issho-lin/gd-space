/*
 * @Author: linqibin
 * @Date: 2023-07-25 09:22:16
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-28 08:59:17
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
        <Form.Item name="creatorName">
          <Input placeholder="输入申请人" style={{ width: 280 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            placeholder={['提交开始时间', '提交截止时间']}
            style={{ width: 340 }}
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
