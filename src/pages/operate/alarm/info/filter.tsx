/*
 * @Author: linqibin
 * @Date: 2022-07-06 16:46:12
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-10 15:27:24
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form } from '@/components'
import { DatePicker, Select } from 'antd'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import type { FormInstanceType } from '@/components/form/type'

const FilterForm: React.FC<{
  form?: FormInstanceType
}> = ({ form }) => {
  const { useFetchConstantsApi } = useApi('AlarmManage')
  const { alarmType, sourceType, handlingStatus, fetchConstants } = useFetchConstantsApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchConstants({ constantsType: 'alarm_management.alarm_type_id' })
  }, [fetchConstants])

  useEffect(() => {
    fetchConstants({ constantsType: 'alarm_management.source_type' })
  }, [fetchConstants])

  useEffect(() => {
    fetchConstants({ constantsType: 'alarm_management.handling_status' })
  }, [fetchConstants])

  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="projectId">
        <Select
          placeholder="项目"
          style={{ width: 160 }}
          allowClear
          options={projectOptions}
          showSearch
          optionFilterProp="label"
        />
      </Form.Item>

      <Form.Item name="sourceType">
        <Select placeholder="来源" style={{ width: 160 }} allowClear options={sourceType} />
      </Form.Item>

      <Form.Item name="alarmTypeId">
        <Select placeholder="告警类型" style={{ width: 160 }} allowClear options={alarmType} />
      </Form.Item>

      <Form.Item name="handlingStatus">
        <Select placeholder="处理状态" style={{ width: 160 }} allowClear options={handlingStatus} />
      </Form.Item>

      <Form.Item name="times">
        <DatePicker.RangePicker style={{ width: 250 }} />
      </Form.Item>
    </Form>
  )
}
export default FilterForm
