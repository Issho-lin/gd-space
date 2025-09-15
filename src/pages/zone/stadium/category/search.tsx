/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:03:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-11 11:17:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries } from '@components'
import type { FormInstance } from 'antd'
import { Form, Input } from 'antd'

interface IProps {
  form: FormInstance
  onSearch?: VoidFunction
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form form={form} layout="inline">
        <Form.Item name="searchKey">
          <Input autoComplete="off" style={{ width: 280 }} placeholder="输入场馆项目名称" />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
