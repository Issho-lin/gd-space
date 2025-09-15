/*
 * @Author: liuyue
 * @Date:  2023-04-07 14:46:50
 * @LastEditors: liuyue
 * @LastEditTime: 2023-04-26 14:44:19
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { DatePicker, Input } from 'antd'
import { searchKeyTypeOp } from './const'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
  projectOptions: any[]
}
const FilterForm: React.FC<IP> = ({ form, onSearch, projectOptions, onReset }) => {
  // const handleReset = () => {
  //   form.resetFields()
  //   onSearch?.()
  // }

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select options={projectOptions} placeholder="请选择项目" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="searchKeyType">
          <Select options={searchKeyTypeOp} placeholder="请选择关键字类型" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入关键字查询" style={{ width: 190 }} />
        </Form.Item>
        {/* <Form.Item name="status">
          <Select options={[]} placeholder="请选择事件类型" style={{ width: 180 }} />
        </Form.Item> */}
        <Form.Item name="time">
          <DatePicker.RangePicker
            placeholder={['开始时间', '结束时间']}
            showTime
            style={{ width: 340 }}
          />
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
export default FilterForm
