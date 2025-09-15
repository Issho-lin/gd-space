/*
 * @Author: linqibin
 * @Date: 2022-04-26 18:49:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:53:22
 * @Description: 设备历史数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import LayoutWithLeftTree from '@/layouts/withLeftTree'
import { Title, Form, Button, Table, FuncButton } from '@/components'
import { columns, buildTreeData } from './const'
import Project from '../../config/device/project'
import DeviceTree from '../current/tree'
import { DatePicker, message } from 'antd'
import { useApi } from '@/hooks'
import dayjs from 'dayjs'

type DataRefType = {
  paramName: string
  deviceId: number
  deviceName: string
  dataItemId: number
  dataItemName: string
}

const BuildingDeviceHistoryLog: React.FC = () => {
  const { useBuildingHistoryLogApi } = useApi('BuildingLog')
  const {
    fetchHistoryDeviceClassify,
    deviceClassify,
    fetchDeviceHistoryData,
    historyData,
    setHistoryData,
    total,
    dispatchExportHistoryData,
  } = useBuildingHistoryLogApi()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()
  // const [sysProjectId, setSysProjectId] = useState<string>()
  const [deviceId, setDeviceId] = useState<number>()
  const [dataItemId, setDataItemId] = useState<number>()
  const [dataRef, setDataRef] = useState<DataRefType>()
  const [treeData, setTreeData] = useState<any[]>([])
  // const [filters, setFilters] = useState({})
  const [refresh, setRefresh] = useState(false)
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filterForm] = Form.useForm()

  const initDate = useMemo(() => {
    return [dayjs().subtract(1, 'month'), dayjs()]
  }, [])

  const [filters, updateFilters] = useReducer(
    () => {
      const values = filterForm.getFieldsValue()
      const {
        date: [start, end],
      } = values
      return {
        startDate: dayjs(start).format('YYYY-MM-DD'),
        endDate: dayjs(end).format('YYYY-MM-DD'),
      }
    },
    {
      startDate: dayjs(initDate[0]).format('YYYY-MM-DD'),
      endDate: dayjs(initDate[1]).format('YYYY-MM-DD'),
    },
  )

  const fetchList = useCallback(() => {
    if (!deviceId || !projectId || !dataItemId) {
      return
    }
    const { startDate, endDate } = filters
    if (dayjs(startDate).add(31, 'day').isBefore(dayjs(endDate))) {
      message.info('最多可选择31天查询')
      return
    }
    fetchDeviceHistoryData(
      {
        data: {
          deviceId,
          systemProjectId: projectId,
          dataItemId,
          baseQueryVO: page,
          startDate,
          endDate,
        },
      },
      refresh,
    )
  }, [dataItemId, deviceId, fetchDeviceHistoryData, filters, page, projectId, refresh])

  // 条件查询
  const onSearch = useCallback((bool: boolean) => {
    setRefresh(bool)
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  // 导出
  const onExport = useCallback(() => {
    if (!projectId || !projectName || !dataRef?.deviceId) {
      return
    }
    dispatchExportHistoryData({
      data: {
        ...dataRef,
        ...filters,
        systemProjectId: projectId,
        projectName,
      },
    })
  }, [dataRef, dispatchExportHistoryData, filters, projectId, projectName])

  // 选择项目
  const onChangeProject = useCallback((option) => {
    const { value, label } = option
    setProjectId(value)
    setProjectName(label)
    // setSysProjectId(undefined)
    setDeviceId(undefined)
    setDataItemId(undefined)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  // 选择设备
  const onChangeDevice = useCallback((key, node) => {
    if (!key) {
      return
    }
    const [devId, itemId] = key.split('-')
    // setSysProjectId(projId)
    setDeviceId(+devId)
    setDataItemId(+itemId)
    setDataRef(node.dataRef)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchHistoryDeviceClassify({
      projectId,
    })
  }, [fetchHistoryDeviceClassify, projectId])

  useEffect(() => {
    if (!deviceClassify) {
      return
    }
    const tree = buildTreeData(deviceClassify)
    if (!tree.length) {
      setHistoryData([])
    }
    setTreeData(tree)
  }, [deviceClassify, setHistoryData])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  return (
    <LayoutWithLeftTree
      width={260}
      tree={
        <div style={{ paddingTop: 14 }}>
          <Project onChange={onChangeProject} />
          <DeviceTree treeData={treeData} onChange={onChangeDevice} />
        </div>
      }
    >
      <div>
        <Title nameOnly>
          <Form layoutMode="inline" form={filterForm}>
            <Form.Item name="date" initialValue={initDate}>
              <DatePicker.RangePicker style={{ width: 246 }} allowClear={false} />
            </Form.Item>
          </Form>
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" onClick={onExport} icon="export">
                  导出
                </Button>
              ),
            }}
          >
            <Button icon="search" type="primary" onClick={() => onSearch(false)}>
              查询
            </Button>
            <Button icon="refresh" type="primary" onClick={() => onSearch(true)}>
              刷新
            </Button>
          </FuncButton>
        </Title>
        <Table
          rowKey="orderNumber"
          columns={columns}
          dataSource={historyData}
          scrollX="max-content"
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
        />
      </div>
    </LayoutWithLeftTree>
  )
}
export default BuildingDeviceHistoryLog
