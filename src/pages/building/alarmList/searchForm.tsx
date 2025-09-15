/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-29 17:56:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { alarmOptions } from '@/pages/operate/alarmCenter/list/const'
import { Input } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const SearchForm: React.FC<IP> = ({ form, onSearch }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="status">
          <Select options={alarmOptions} placeholder="请选择消警状态" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="请输入告警设备名称" style={{ width: 190 }} />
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
