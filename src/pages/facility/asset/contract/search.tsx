/*
 * @Author: linqibin
 * @Date: 2023-07-25 09:22:16
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 14:21:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstance } from 'antd'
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
        <Form.Item name="searchKey">
          <Input
            placeholder="输入供应商名称/合同编码查询"
            autoComplete="off"
            style={{ width: 280 }}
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
