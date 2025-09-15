/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 16:39:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  // alarmTypeOp: any
  // categoryOptions: any
}
const FilterForm: React.FC<IP> = ({ form, onSearch }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }

  return (
    <>
      <Form layoutMode="inline" form={form}>
        {/* <Form.Item name="categoryId">
          <Select options={categoryOptions} placeholder="请选择所属产品" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="id">
          <Select options={alarmTypeOp} placeholder="请选择告警类型" style={{ width: 180 }} />
        </Form.Item> */}
        <Form.Item name="searchKey">
          <Input placeholder="输入编码、名称查询" style={{ width: 280 }} autoComplete="off" />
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
