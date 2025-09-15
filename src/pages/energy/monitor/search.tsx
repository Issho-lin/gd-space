/*
 * @Author: linqibin
 * @Date: 2022-12-21 11:46:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-07 17:13:20
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import { Input } from 'antd'
import type { FormInstance } from 'antd'
import { DEVICE_TYPE_OPTIONS } from './const'

interface IP {
  onSearch?: () => void
  onReset?: () => void
  form: FormInstance
}

const SearchForm: React.FC<IP> = ({ onSearch, onReset, form }) => {
  const handleReset = () => {
    form.resetFields()
    onReset?.()
  }
  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="deviceType">
          <Select
            options={DEVICE_TYPE_OPTIONS}
            allowClear
            placeholder="请选择产品"
            style={{ width: 180 }}
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入表具名称/设备编码搜索" style={{ width: 200 }} maxLength={50} />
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
export default SearchForm
