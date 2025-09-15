/*
 * @Author: linqibin
 * @Date: 2022-04-27 17:26:54
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-10 15:52:57
 * @Description: 智慧楼控-楼控配置-设备监控数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Table } from '@/components'
import { useCallback, useEffect, useReducer, useState } from 'react'
import FilterForm from './filter'
import { useApi, useColumn } from '@/hooks'
import { _columns } from './const'
import type { DeviceDataItemType } from '@/api/community/building/config'
import { message } from 'antd'

type SelectedRowType = {
  deviceId: number
  systemProjectId: number
  dataItemId: number
}

const BuildingDeviceMonitorItemConfig: React.FC = () => {
  // const { useFetchProjectOptionsApi } = useApi('Common')
  // const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useBuildingDataItemApi, useBuildingShowManufactureApi } = useApi('BuildingConfig')
  const { fetchShowManufacture, projectOptions } = useBuildingShowManufactureApi()
  const { fetchBuildingDeviceDataItem, dataItemList, total, dispatchUpdateBuildingDeviceDataItem } =
    useBuildingDataItemApi()

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [selectedRows, setSelectedRows] = useState<SelectedRowType[]>([])
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  // 查询表单
  const [filterForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})

  // 查询列表
  const fetchList = useCallback(() => {
    fetchBuildingDeviceDataItem({
      ...page,
      ...filters,
    })
  }, [fetchBuildingDeviceDataItem, filters, page])
  // 查询监听
  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 表格操作监听
  const onTableAction = useCallback(
    (type, record: DeviceDataItemType) => {
      if (type === 'hide') {
        console.log(record)
        dispatchUpdateBuildingDeviceDataItem(
          {
            data: [
              {
                isHide: record.isHide === 1 ? 0 : 1,
                deviceId: record.deviceId,
                systemProjectId: record.systemProjectId,
                dataItemId: record.dataItemId,
              },
            ],
          },
          updateFilters,
        )
      }
    },
    [dispatchUpdateBuildingDeviceDataItem],
  )
  // 批量显示隐藏
  const onPatchHide = useCallback(
    (status) => {
      if (!selectedRows.length) {
        message.info('请勾选要更新的数据')
        return
      }
      dispatchUpdateBuildingDeviceDataItem(
        {
          data: selectedRows.map((item) => ({
            ...item,
            isHide: status,
          })),
        },
        updateFilters,
      )
    },
    [dispatchUpdateBuildingDeviceDataItem, selectedRows],
  )

  // 表格操作栏配置
  const [columns] = useColumn({
    _columns,
    actions: ['hide'],
    width: 90,
    onClick: onTableAction,
  })

  useEffect(() => {
    fetchShowManufacture()
  }, [fetchShowManufacture])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  return (
    <>
      <FilterForm
        form={filterForm}
        onSearch={onSearch}
        projectOptions={projectOptions}
        onPatchHide={onPatchHide}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={dataItemList}
        total={total}
        onSelect={(keys, rows) => {
          setSelectedKeys(keys)
          setSelectedRows(
            rows.map((r) => ({
              deviceId: r.deviceId,
              systemProjectId: r.systemProjectId,
              dataItemId: r.dataItemId,
            })),
          )
        }}
        selectedRowKeys={selectedKeys}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
    </>
  )
}
export default BuildingDeviceMonitorItemConfig
