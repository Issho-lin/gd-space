/*
 * @Author: linqibin
 * @Date: 2024-11-06 10:35:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-14 16:17:07
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useMeetingRoomTypeList } from '@/hooks/useApi/zone/meetingRoom'
import { Button, ButtonSeries, Select } from '@components'
import { useProjectStore } from '@store/projects'
import type { FormInstance } from 'antd'
import { DatePicker, Form, Input } from 'antd'
import { APPROVE_STATUS_OPTIONS } from './const'

interface IProps {
  form: FormInstance
  onSearch?: VoidFunction
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const projectList = useProjectStore((state) => state.projectList)
  const { roomTypeList } = useMeetingRoomTypeList()

  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form form={form} layout="inline">
        <Form.Item name="projectId">
          <Select
            style={{ width: 180 }}
            placeholder="请选择项目"
            options={projectList}
            allowClear
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="meetingRoomTypeId">
          <Select
            style={{ width: 180 }}
            placeholder="请选择会议室类型"
            options={roomTypeList}
            allowClear
          />
        </Form.Item>
        <Form.Item name="roomName">
          <Input autoComplete="off" style={{ width: 180 }} placeholder="输入会议室名称" />
        </Form.Item>
        <Form.Item name="approveStatus">
          <Select
            style={{ width: 180 }}
            placeholder="请选择会议室状态"
            options={APPROVE_STATUS_OPTIONS}
            allowClear
          />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            format="YYYY-MM-DD"
            style={{ width: 300 }}
            placeholder={['开始时间', '结束时间']}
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
export default SearchForm
