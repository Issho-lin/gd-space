/*
 * @Author: linqibin
 * @Date: 2023-12-01 15:37:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-04 11:10:33
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Empty, Form, FuncButton, Loading, NewTitle, Table } from '@/components'
import { DatePicker } from 'antd'
import { useApi, useLocation } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import dayjs from 'dayjs'

const DeviceInfo: React.FC = () => {
  const { query } = useLocation()

  const {
    Device: { useDeviceDataApi },
  } = useApi('Buildings')
  const {
    exportDeviceData,
    getDevTableHeader,
    devHeaderLoading,
    columns,
    getDeviceData,
    deviceData,
    deviceDataTotal,
    devDataLoading,
  } = useDeviceDataApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(
    () => {
      const { time } = form.getFieldsValue()
      if (!time) {
        return {}
      }
      const [startTime, endTime] = time.map((item: any) =>
        dayjs(item).format('YYYY-MM-DD HH:mm:ss'),
      )
      return {
        startTime,
        endTime,
      }
    },
    {
      startTime: dayjs().format('YYYY-MM-DD') + ' 00:00:00',
      endTime: dayjs().format('YYYY-MM-DD') + ' 23:59:59',
    },
  )

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onExport = () => {
    console.log(query)
    exportDeviceData.run({
      ...query,
      ...queryParams,
    })
  }

  useEffect(() => {
    if (query?.deviceType) {
      getDevTableHeader({ deviceType: query.deviceType, productCode: query.productCode })
    }
  }, [getDevTableHeader, query.deviceType, query.productCode])

  useEffect(() => {
    getDeviceData({
      ...query,
      ...page,
      ...queryParams,
    })
  }, [getDeviceData, page, query, queryParams])

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            admin={true}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportDeviceData.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <Form form={form} layoutMode="inline">
          <Form.Item
            name="time"
            initialValue={[
              dayjs(dayjs().format('YYYY-MM-DD') + ' 00:00:00'),
              dayjs(dayjs().format('YYYY-MM-DD') + ' 23:59:59'),
            ]}
          >
            <DatePicker.RangePicker showTime style={{ width: 360 }} />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search" onClick={onSearch}>
          查询
        </Button>
      </NewTitle>
      {columns ? (
        <Table
          order
          rowKey="id"
          bordered={true}
          columns={columns}
          dataSource={deviceData}
          total={deviceDataTotal}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          loading={devDataLoading}
        />
      ) : (
        <Empty />
      )}
      <Loading show={devHeaderLoading || (!columns && devDataLoading)} />
    </>
  )
}
export default DeviceInfo
