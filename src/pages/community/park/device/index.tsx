/*
 * @Author: linqibin
 * @Date: 2023-09-15 17:04:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-13 14:15:44
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, NewTitle, Form, Table } from '@/components'
import { Input } from 'antd'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { _columns } from './const'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

const ParkDevice: React.FC = () => {
  const { useParkDeviceApi } = useApi('ParkDevice')
  const { total, devicePages, getParkingDevicePages, remoteOpenGate, loading, openLoading } =
    useParkDeviceApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getParkingDevicePages({
      ...page,
      ...queryParams,
    })
  }, [getParkingDevicePages, page, queryParams])

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const onSwitch = useCallback(
    (record: (typeof devicePages)[0], openModel: number) => {
      remoteOpenGate({
        deviceId: record.deviceId,
        openModel,
      }).then(() => {
        setPage((p) => ({ ...p }))
      })
    },
    [remoteOpenGate],
  )

  const columns = useMemo(() => {
    return [
      ..._columns,
      {
        key: 'openModel',
        title: '开关',
        render: (_v: number, record: any) => (
          <Button.Group>
            <Button size="small" type="primary" onClick={() => onSwitch(record, 1)}>
              开
            </Button>
            {/* <Button size="small" onClick={() => onSwitch(record, 2)}>
              关
            </Button> */}
          </Button.Group>
        ),
      },
    ]
  }, [onSwitch])
  return (
    <Main>
      <NewTitle>
        <Form form={searchForm} layoutMode="inline">
          <Form.Item name="searchKey">
            <Input
              placeholder="输入设备名称/设备编码搜索"
              autoComplete="off"
              style={{ width: 220 }}
            />
          </Form.Item>
          <Button type="primary" icon="search" onClick={onSearch}>
            查询
          </Button>
        </Form>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={devicePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading || openLoading}
      />
    </Main>
  )
}
export default ParkDevice
