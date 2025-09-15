/*
 * @Author: linqibin
 * @Date: 2022-04-26 18:49:40
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-30 08:41:53
 * @Description: 实时运行数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useState } from 'react'
import LayoutWithLeftTree from '@/layouts/withLeftTree'
import { Title, Button, Table, FuncButton } from '@/components'
import { columns, buildTreeData } from './const'
import Project from '../../config/device/project'
import DeviceTree from './tree'
import { useApi } from '@/hooks'
import styles from './index.module.less'

const BuildingDeviceCurrentLog: React.FC = () => {
  const { useBuildingCurrentLogApi } = useApi('BuildingLog')
  const {
    fetchRunDeviceClassify,
    fetchDeviceRunData,
    deviceClassify,
    deviceRunData,
    setDeviceRunData,
    dispatchExportCurrentData,
  } = useBuildingCurrentLogApi()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()
  const [sysProjectId, setSysProjectId] = useState<number>()
  const [deviceId, setDeviceId] = useState<number>()
  const [deviceName, setDeviceName] = useState<string>()
  const [paramName, setParamName] = useState<string>()
  const [treeData, setTreeData] = useState<any[]>([])
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const fetchData = useCallback(
    (refresh: boolean) => {
      if (!deviceId || !sysProjectId) {
        return
      }
      setPage((p) => ({ ...p, pageNum: 1 }))
      fetchDeviceRunData(
        {
          ProjectID: sysProjectId,
          DeviceID: deviceId,
        },
        refresh,
      )
    },
    [deviceId, fetchDeviceRunData, sysProjectId],
  )

  // 刷新
  const handleSearch = useCallback(
    (refresh: boolean) => {
      fetchData(refresh)
    },
    [fetchData],
  )

  // 选择项目
  const onChangeProject = useCallback((option) => {
    const { value, label } = option
    setProjectId(value)
    setProjectName(label)
    setSysProjectId(undefined)
    setDeviceId(undefined)
    setDeviceName('')
  }, [])

  // 选择设备
  const onChangeDevice = useCallback((key, node) => {
    console.log(node)
    setDeviceId(key)
    setDeviceName(node.title)
    setSysProjectId(node.projectId)
    setParamName(node.paramName)
  }, [])

  // 导出
  const handleExport = useCallback(() => {
    if (!sysProjectId || !deviceId || !projectName || !deviceName || !paramName) {
      return
    }
    dispatchExportCurrentData({
      ProjectID: sysProjectId,
      DeviceID: deviceId,
      projectName,
      deviceName,
      paramName,
    })
  }, [deviceId, deviceName, dispatchExportCurrentData, paramName, sysProjectId, projectName])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchRunDeviceClassify({
      projectId,
    })
  }, [fetchRunDeviceClassify, projectId])

  useEffect(() => {
    fetchData(false)
  }, [fetchData])

  useEffect(() => {
    if (!deviceClassify) {
      return
    }
    const tree = buildTreeData(deviceClassify)
    if (!tree.length) {
      setDeviceRunData([])
    }
    setTreeData(tree)
  }, [deviceClassify, setDeviceRunData])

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
      <div className={styles['building-device-run-data']}>
        <Title nameOnly>
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={handleExport}>
                  导出
                </Button>
              ),
            }}
          >
            <Button type="primary" icon="refresh" onClick={() => handleSearch(true)}>
              刷新
            </Button>
          </FuncButton>
        </Title>
        <Table
          rowKey="DataItemID"
          columns={columns}
          dataSource={deviceRunData}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          order
        />
      </div>
    </LayoutWithLeftTree>
  )
}
export default BuildingDeviceCurrentLog
