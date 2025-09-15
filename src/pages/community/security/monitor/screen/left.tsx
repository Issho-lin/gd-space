/*
 * @Author: linqibin
 * @Date: 2022-03-30 11:54:53
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 16:03:44
 * @Description: 左侧列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import ProjectSelect from './project'
import { Search, SubTitle } from '@/components'
import DeviceList from './device'
import { useApi } from '@/hooks'
import styles from './left.module.less'
import type { DeviceType } from '@/api/community/security/monitor'

const LeftList: React.FC<{
  active?: string
  onClick?: (key: string, item: DeviceType) => void
  onProject?: (id: number, name: string, isInit: boolean) => void
  projectId?: number
  selectedKeys?: number[]
  refresh?: boolean
  getList?: (list: DeviceType[]) => void
  onCancelCollect?: (id: number) => void
}> = ({
  active,
  onClick,
  onProject,
  projectId,
  selectedKeys,
  refresh,
  getList,
  onCancelCollect,
}) => {
  const { useMonitorScreenApi } = useApi('SecurityMonitor')
  const {
    fetchSplitUserDevice,
    focusDevice,
    groupDevice,
    projectDevice,
    dispatchCancelDeviceFocus,
  } = useMonitorScreenApi()

  const { useFloorDeviceTree } = useApi('Common')
  const { getFloorDeviceTree, deviceTree } = useFloorDeviceTree()

  const [searchKey, setSearchKey] = useState('')

  const onChangeProject = useCallback(
    (item: OptionsType, isInit: boolean) => {
      const { value, label } = item
      if (!value) {
        return
      }
      onProject?.(value, label, isInit)
    },
    [onProject],
  )

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchSplitUserDevice({ projectId, searchKey })
    getFloorDeviceTree({
      projectId,
      searchKey,
      productCategory: 'smart_video',
      subCategory: 'video_monitoring',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, searchKey, refresh])

  useEffect(() => {
    getList?.(projectDevice)
  }, [getList, projectDevice])

  const onCancel = (e: React.MouseEvent<HTMLElement, MouseEvent>, id: number) => {
    e.stopPropagation()
    console.log(id)
    if (projectId) {
      dispatchCancelDeviceFocus({
        devId: id,
        projectId,
      }).then(() => {
        fetchSplitUserDevice({ projectId, searchKey })
        onCancelCollect?.(id)
      })
    }
  }

  return (
    <div className={styles['left-list']}>
      <SubTitle style={{ marginBottom: 27 }}>分屏监控</SubTitle>
      <ProjectSelect onChange={onChangeProject} />
      <Search
        placeholder="设备名称"
        onSearch={setSearchKey}
        style={{ width: 194, marginBottom: 15 }}
      />
      <DeviceList
        active={active}
        onClick={onClick}
        focusDevice={focusDevice}
        groupDevice={groupDevice}
        // projectDevice={projectDevice}
        floorDevice={deviceTree?.[0]?.children ?? []}
        selectedKeys={selectedKeys}
        onCancelCollect={onCancel}
      />
    </div>
  )
}
export default LeftList
