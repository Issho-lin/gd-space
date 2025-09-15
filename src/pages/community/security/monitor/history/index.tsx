/*
 * @Author: linqibin
 * @Date: 2022-04-21 11:25:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 15:50:50
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, NewTitle, Query, Select, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import HistoryVideo from './source'
import type { ListType } from '@/api/community/security/device'
import Main from '@/layouts/main'

const SecurityMonitorHistory: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const { useSecurityDeviceApi } = useApi('SecurityDevice')
  const { total, deviceList, fetchDeviceList, loading } = useSecurityDeviceApi()

  const [filterForm] = Form.useForm()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [devId, setDevId] = useState(0)
  const [deviceName, setDeviceName] = useState('')
  const [visible, setVisible] = useState(false)

  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})

  // 获取列表
  const fetchList = useCallback(() => {
    fetchDeviceList({
      ...page,
      ...filters,
      isBind: 1,
    })
  }, [fetchDeviceList, filters, page])

  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 表格操作
  const onTableActions = useCallback((type, record: ListType) => {
    if (type === 'history') {
      console.log(record)
      setDevId(record.id)
      setDeviceName(record.deviceName)
      setVisible(true)
    }
  }, [])

  const [columns] = useColumn({
    _columns,
    width: 120,
    actions: ['history'],
    onClick: onTableActions,
    fixed: 'right',
  })

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  return (
    <Main>
      <NewTitle>
        <Form form={filterForm} width="auto" layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              placeholder="选择项目"
              allowClear
              style={{ width: 200 }}
              options={projectOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="输入设备名称搜索" style={{ width: 200 }} />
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
        dataSource={deviceList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        scrollX="max-content"
        rowKey={'id'}
        loading={loading}
      />
      <HistoryVideo
        visible={visible}
        devId={devId}
        deviceName={deviceName}
        onCancel={() => setVisible(false)}
      />
    </Main>
  )
}
export default SecurityMonitorHistory
