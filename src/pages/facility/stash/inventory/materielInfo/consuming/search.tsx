/*
 * @Author: linqibin
 * @Date: 2023-07-28 16:11:55
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-14 11:52:12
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
        <Form.Item name="searchValue">
          <Input placeholder="输入物料名称/编号" autoComplete="off" style={{ width: 280 }} />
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
