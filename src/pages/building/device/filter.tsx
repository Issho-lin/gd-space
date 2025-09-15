/*
 * @Author: linqibin
 * @Date: 2022-12-21 11:46:00
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-22 10:48:49
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import { Input } from 'antd'
import type { FormInstance } from 'antd'

interface IP {
  onSearch?: () => void
  onReset?: () => void
  form: FormInstance
  productOp?: any
}

const FilterForm: React.FC<IP> = ({ onSearch, onReset, form, productOp }) => {
  const handleReset = () => {
    form.resetFields()
    onReset?.()
  }
  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="productId">
          <Select options={productOp} placeholder="请选择产品" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入设备名称/设备编码" style={{ width: 180 }} maxLength={50} />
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
