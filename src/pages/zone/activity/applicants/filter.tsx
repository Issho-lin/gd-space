/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 18:48:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input, DatePicker } from 'antd'
import { APPROVE_STATUS_OPTIONS } from './const'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="approveStatus">
          <Select
            placeholder="请选择审核状态"
            options={APPROVE_STATUS_OPTIONS}
            allowClear
            style={{ width: 200 }}
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input
            placeholder={'输入报名人姓名/手机号'}
            style={{
              width: 200,
            }}
          />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            style={{ width: 300 }}
            placeholder={['请输入开始时间', '请输入截止时间']}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索{' '}
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default FilterForm
