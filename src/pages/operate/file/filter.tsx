/*
 * @Author: linqibin
 * @Date: 2022-07-06 16:46:12
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-23 10:30:39
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Query } from '@/components'
import { DatePicker, Select } from 'antd'
import type { FormInstanceType } from '@/components/form/type'

const FilterForm: React.FC<{
  form: FormInstanceType
  fileTypeOptions: any
}> = ({ form, fileTypeOptions }) => {
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="fileClassify">
        <Select
          placeholder={'请选择文件类型'}
          labelInValue
          options={fileTypeOptions}
          style={{ width: 160, height: 32 }}
          allowClear
        />
      </Form.Item>
      <Form.Item name="time">
        <DatePicker.RangePicker style={{ width: 230 }} />
      </Form.Item>
      <Form.Item name="searchName">
        <Query width={210} placeholder="输入文件名称、上传人" />
      </Form.Item>
    </Form>
  )
}
export default FilterForm
