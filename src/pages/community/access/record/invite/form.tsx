/*
 * @Author: linqibin
 * @Date: 2022-09-19 08:50:55
 * @LastEditors: linqibin
 * @LastEditTime: 2022-09-27 11:29:01
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect } from 'react'
import { Form, Query, Select } from '@/components'
import { useApi } from '@/hooks'
import { DatePicker } from 'antd'
import { TemporaryUserTypes } from '@/assets/define/const'
import type { FormInstanceType } from '@/components/form/type'

export const FilterForm: React.FC<{
  form: FormInstanceType
}> = ({ form }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="projectId">
        <Select
          placeholder="请选择项目"
          options={projectOptions}
          allowClear
          showSearch
          optionFilterProp="label"
          style={{ width: 160 }}
        />
      </Form.Item>
      <Form.Item name="personType">
        <Select
          placeholder="请选择访客类型"
          options={TemporaryUserTypes}
          allowClear
          style={{ width: 160 }}
        />
      </Form.Item>
      <Form.Item name="searchKey">
        <Query placeholder="姓名/手机号" width={160} />
      </Form.Item>
      <Form.Item name="inviteTime">
        <DatePicker.RangePicker
          showTime
          style={{ width: 340 }}
          placeholder={['请输入邀请起始时间', '请输入邀请结束时间']}
        />
      </Form.Item>
    </Form>
  )
}
