/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-29 11:02:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'
import { DeviceStatusOpt, RunStatusOpt } from './const'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
}

const FilterForm: React.FC<IP> = ({ form, onReset, onSearch }) => {
  const handleReset = () => {
    form.resetFields()
    onReset?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchKey">
          <Input placeholder="请输入设备名称/设备编号" style={{ width: 190 }} maxLength={50} />
        </Form.Item>
        <Form.Item name="runStatus">
          <Select
            options={RunStatusOpt}
            placeholder="请选择运行状态"
            style={{ width: 180 }}
            allowClear
          />
        </Form.Item>
        <Form.Item name="deviceStatus">
          <Select
            options={DeviceStatusOpt}
            placeholder="请选择设备状态"
            style={{ width: 180 }}
            allowClear
          />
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
