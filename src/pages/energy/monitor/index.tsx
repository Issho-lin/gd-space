/*
 * @Author: linqibin
 * @Date: 2024-06-07 17:02:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-29 17:11:21
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/withFixedLeft'
import { Form, NewTitle, Table } from '@components'
import SearchForm from './search'
import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { useColumnConfig } from './const'
import FloorTree from './floor'
import ProjectSelect from '../common/project'
import { useApi } from '@hooks'
import { useNavigate } from 'react-router-dom'

const EnergyMonitor: React.FC = () => {
  const { useEnergyMonitorApi } = useApi('EnergyMonitor')
  const { getEnergyMonitorPages, pageData, pageLoading, total } = useEnergyMonitorApi()

  const [form] = Form.useForm()

  const navigate = useNavigate()

  const [queryParams, getQueryParams] = useReducer(() => {
    return form.getFieldsValue()
  }, {})

  const [projectId, setProjectId] = useState<number>()
  const [areaCode, setAreaCode] = useState<string>()
  const [buildId, setBuildId] = useState<number>()
  const [floorId, setFloorId] = useState<number>()

  const treeRef = useRef<any>(null)

  const [deviceStatus, setDeviceStatus] = useState(-1)

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    setDeviceStatus(-1)
    onSearch()
    treeRef.current?.reset()
  }

  const onDeviceStatusFilter = (v: any) => {
    setDeviceStatus(v)
  }

  const onChangeProject = useCallback((v) => {
    setProjectId(v)
    setAreaCode(undefined)
    setBuildId(undefined)
    setFloorId(undefined)
  }, [])

  const onChange = useCallback((v: any) => {
    console.log(v)
    setAreaCode(v?.areaCode)
    setBuildId(v?.buildingId)
    setFloorId(v?.floorId)
  }, [])

  useEffect(() => {
    if (!projectId) {
      return
    }
    getEnergyMonitorPages({
      ...queryParams,
      ...page,
      projectId,
      areaCode,
      buildingId: buildId,
      floorId,
      deviceStatus: deviceStatus === -1 ? undefined : deviceStatus,
    })
  }, [
    areaCode,
    buildId,
    deviceStatus,
    floorId,
    getEnergyMonitorPages,
    page,
    projectId,
    queryParams,
  ])

  const handleAction = (type: string, record: (typeof pageData)[0]) => {
    //
    if (type === 'detail') {
      console.log(record)
      navigate(
        location.pathname +
          '/' +
          record.id +
          '?deviceCode=' +
          record.deviceCode +
          '&deviceType=' +
          record.typeCode +
          '&productCode=' +
          record.productCode +
          '&projectId=' +
          projectId +
          '&deviceId=' +
          record.deviceId,
      )
    }
  }

  const [columns] = useColumnConfig({
    onActions: handleAction,
    onDeviceStatusFilter,
    deviceStatus,
  })

  return (
    <Main tree={<FloorTree ref={treeRef} projectId={projectId} onChange={onChange} />}>
      <NewTitle
        renderOperate={
          <ProjectSelect value={projectId} onChange={onChangeProject} divider={false} />
        }
      >
        <SearchForm form={form} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={pageData}
        loading={pageLoading}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
    </Main>
  )
}
export default EnergyMonitor
