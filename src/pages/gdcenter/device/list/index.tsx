/*
 * @Author: linqibin
 * @Date: 2023-03-20 11:30:42
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-23 17:32:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, DataPanel, Form, NewTitle, Table } from '@/components'
import { Input } from 'antd'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useColumns } from './const'
import { useApi } from '@/hooks'
import { ReportData, ModelData } from './detail'
import { JsonFormat } from '@/utils/format'
import Main from '@/layouts/main'

const DeviceList: React.FC = () => {
  const {
    Device: { useDeviceListApi },
  } = useApi('GdCenter')
  const {
    fetchProductList,
    productOpt,
    fetchDeviceStatis,
    deviceStatis,
    fetchDeviceList,
    total,
    deviceList,
    dispatchRefresh,
    fetchDeviceData,
    fetchDeviceMatter,
  } = useDeviceListApi()

  useEffect(() => {
    fetchProductList()
  }, [fetchProductList])

  const [form] = Form.useForm()
  const [detailForm] = Form.useForm()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [deviceStatus, setDeviceStatus] = useState<number>()
  const [onlineStatus, setOnlineStatus] = useState<number>()
  const [createTimeType, setCreateTimeType] = useState<number>()

  const [productCode, setProductCode] = useState('')

  const [showReport, setShowReport] = useState(false)
  const [showModel, setShowModel] = useState(false)

  useEffect(() => {
    fetchDeviceStatis({ productCode })
  }, [fetchDeviceStatis, productCode])

  const changeProduct = useCallback((opt) => {
    if (!opt) {
      setProductCode('')
      return
    }
    setProductCode(opt.code)
  }, [])

  const [filters, updateFilters] = useReducer(() => {
    return form.getFieldsValue()
  }, {})

  useEffect(() => {
    fetchDeviceList({
      ...page,
      ...filters,
      deviceStatus,
      onlineStatus,
      createTimeType,
    })
  }, [createTimeType, deviceStatus, fetchDeviceList, filters, onlineStatus, page])

  const onDeviceStatusFilter = useCallback(({ value }) => {
    setOnlineStatus(value === -1 ? undefined : value)
  }, [])

  const onRunStatusFilter = useCallback(({ value }) => {
    setDeviceStatus(value === -1 ? undefined : value)
  }, [])

  const onActions = useCallback(
    async (type, record: (typeof deviceList)[0]) => {
      if (type === 'overview') {
        const data = await fetchDeviceData({ deviceCode: record.deviceCode })
        if (!data) {
          return
        }
        setShowReport(true)
        detailForm.setFieldsValue({
          ...data,
          data: JsonFormat(data.data),
        })
      } else if (type === 'model') {
        const data = await fetchDeviceMatter({ deviceId: record.deviceId })
        if (!data) {
          return
        }
        setShowModel(true)
        detailForm.setFieldsValue({
          modelData: JsonFormat(data.modelData),
        })
      }
    },
    [detailForm, fetchDeviceData, fetchDeviceMatter],
  )

  const [columns] = useColumns({
    onDeviceStatusFilter,
    onRunStatusFilter,
    onActions,
  })

  const onRefresh = useCallback(() => {
    dispatchRefresh(() => {
      setPage((p) => ({
        ...p,
        pageNum: 1,
      }))
      fetchDeviceStatis({ productCode })
    })
  }, [dispatchRefresh, fetchDeviceStatis, productCode])

  const onSorterChange = (sorter: any) => {
    if (sorter.order === 'ascend') {
      setCreateTimeType(2)
    } else if (sorter.order === 'descend') {
      setCreateTimeType(1)
    } else {
      setCreateTimeType(undefined)
    }
  }

  const onSearch = () => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  return (
    <Main>
      <DataPanel
        data={deviceStatis}
        option={productOpt}
        onChange={changeProduct}
        allowClear
        immediately={false}
        updata={onRefresh}
      />
      <NewTitle>
        <Form form={form} layoutMode="inline">
          <Form.Item name="searchKey">
            <Input style={{ width: 240 }} placeholder="请输入设备名称/编码" />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={deviceList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        onSorterChange={onSorterChange}
      />
      <ReportData form={detailForm} visible={showReport} onCancel={() => setShowReport(false)} />
      <ModelData form={detailForm} visible={showModel} onCancel={() => setShowModel(false)} />
    </Main>
  )
}
export default DeviceList
