/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:45:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 14:28:52
 * @Description: 安防事件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useReducer, useState } from 'react'
import { Form, ButtonSeries, Button, Table, Query, NewTitle } from '@/components'
import { useApi, useColumn, useLocation } from '@/hooks'
import { _columns } from './const'
import { Select, DatePicker } from 'antd'
import { useFetchProjectOptionsApi } from '@/hooks/useApi/common'
import SecurityEventDetail from './detail'
import dayjs from 'dayjs'
// import type { IRouteComponentProps } from 'umi'
import type { ListType } from '@/api/community/security/event'
import Main from '@/layouts/main'
// import { useLocation } from 'react-router-dom'

const SecurityEvent: React.FC = () => {
  const location = useLocation()
  const { useEventApi } = useApi('SecurityEvent')
  const { total, eventList, fetchEventList, loading } = useEventApi() //eventDetail fetchEventDetail
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants, constants: eventTypes } = useFetchConstantsApi()

  const [filterForm] = Form.useForm()

  const [id, setId] = useState<number>()
  const [showDetail, setShowDetail] = useState(false)
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filters, updateFilters] = useReducer(() => {
    const value = filterForm.getFieldsValue()
    const { time } = value
    const [beginTime, endTime] = time?.map((item: any) => dayjs(item).format('YYYY-MM-DD')) || []
    return {
      ...value,
      beginTime,
      endTime,
      time: undefined,
    }
  }, {})

  // 获取列表
  const fetchList = useCallback(() => {
    fetchEventList({
      ...page,
      ...filters,
    })
  }, [fetchEventList, filters, page])
  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 表格操作监听
  const handleTableActions = useCallback((type, record: ListType) => {
    if (type === 'detail') {
      setShowDetail(true)
      setId(record.id)
      console.log(record)
    }
  }, [])
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    width: 10,
    fixed: 'right',
    actions: ['detail'],
    onClick: handleTableActions,
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchConstants({ constantsType: 'video_security_event.event_type' })
  }, [fetchConstants])

  //概览跳转传入异常事件类型
  useEffect(() => {
    const { eventType } = location.query
    if (eventType) {
      filterForm.setFieldsValue({
        eventType,
      })

      setTimeout(() => {
        updateFilters()
        setPage((p) => ({ ...p, pageNum: 1 }))
      }, 200)
    }
  }, [filterForm, location.query])

  return (
    <Main>
      <NewTitle>
        <Form form={filterForm} width="auto" layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              placeholder="选择项目"
              allowClear
              showSearch
              optionFilterProp="label"
              style={{ width: 160 }}
              options={projectOptions}
            />
          </Form.Item>
          <Form.Item name="time">
            <DatePicker.RangePicker style={{ width: 246 }} />
          </Form.Item>
          <Form.Item name="eventType">
            <Select placeholder="请选择事件类型" allowClear style={{ width: 160 }}>
              {eventTypes.map((item) => (
                <Select.Option key={item.id} value={item.code}>
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="请输入设备名称" style={{ width: 170 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={handleSearch} icon="search" style={{ marginRight: 0 }}>
            查询
          </Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={eventList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        scrollX={'1370px'}
        rowKey={'id'}
        loading={loading}
      />
      <SecurityEventDetail
        id={id}
        visible={showDetail}
        onClose={() => setShowDetail(false)}
        onHandleSuccess={fetchList}
      />
    </Main>
  )
}
export default SecurityEvent
