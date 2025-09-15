/*
 * @Author: linqibin
 * @Date: 2024-01-03 16:35:38
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-07 14:25:49
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Divider, Tree } from 'antd'
import styles from './tree.module.less'
import React from 'react'
import { Select } from '@components'
import { useProjectStore } from '@store/projects'

interface IProps {
  onChange?: (v?: any) => void
  deviceType: string
}

const updateTreeData = (list: any[], key: React.Key, children: any[]): any[] =>
  list.map((node) => {
    if (node.key === key) {
      return {
        ...node,
        children: children.map((item) => ({
          ...item,
          title: item.deviceName,
          key: item.deviceId,
          dataType: 'device',
          isLeaf: true,
        })),
      }
    }
    if (node.children) {
      return {
        ...node,
        children: updateTreeData(node.children, key, children),
      }
    }
    return node
  })

const DeviceTree: React.FC<IProps> = ({ onChange, deviceType }) => {
  const { useAreaBuildFloorTree } = useApi('ElectronicMap')
  const { getAreaBuildFloorTree } = useAreaBuildFloorTree()
  const { useEnergyMonitorApi } = useApi('EnergyMonitor')
  const { getEnergyMonitorPages } = useEnergyMonitorApi()
  const [treeData, setTreeData] = useState<any[]>([])

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const [loadedKeys, setLoadedKeys] = useState<React.Key[]>([])

  const projectList = useProjectStore((state) => state.projectList)
  const [projectId, setProjectId] = useState<number>()

  useEffect(() => {
    if (projectId) {
      getAreaBuildFloorTree({ projectId, isLeaf: false }).then((res) => {
        setTreeData(res as any)
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  const handleSelect = useCallback(
    (ids: any, info: any) => {
      const { node } = info

      console.log(node)

      if (node.dataType !== 'device') {
        setExpandedKeys((keys) => {
          if (keys.includes(node.key)) {
            return keys.filter((key) => key !== node.key)
          }
          return [...keys, node.key]
        })
        return
      }
      if (!ids.length) {
        return
      }
      setSelectedKeys(ids)
      onChange?.(node)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useEffect(() => {
    if (projectList.length > 0) {
      setProjectId(projectList[0].value)
    }
  }, [projectList])

  const onLoadData = async (node: any) => {
    console.log(node.loading)
    if (node.loading) {
      return
    }
    if (node.children?.length) {
      return
    }
    node.loading = true
    const res = await getEnergyMonitorPages({
      pageNum: 1,
      pageSize: 1000,
      projectId: node.projectId,
      areaCode: node.areaCode,
      buildingId: node.buildingId,
      floorId: node.floorId,
      deviceType,
    })
    node.loading = false
    if (!res?.data?.length) {
      node.isLeaf = true
      node.disabled = true
    } else {
      setTreeData((pre) => [...updateTreeData(pre, node.key, res.data)])
    }
    console.log(res)
  }

  return (
    <>
      <Select
        placeholder="项目名称"
        options={projectList}
        style={{ width: 'calc(100% - 40px)', position: 'absolute' }}
        allowClear={false}
        showSearch
        optionFilterProp="label"
        value={projectId}
        onChange={(v) => {
          setProjectId(v)
          onChange?.()
        }}
      />
      <Divider style={{ marginTop: 60, marginBottom: 20 }} />
      {!!treeData?.length && (
        <Tree
          className={styles.tree}
          treeData={treeData as any}
          selectedKeys={selectedKeys}
          onSelect={handleSelect}
          defaultExpandAll
          expandedKeys={expandedKeys}
          onExpand={onExpand}
          loadData={onLoadData}
          onLoad={setLoadedKeys}
          loadedKeys={loadedKeys}
        />
      )}
    </>
  )
}
export default DeviceTree
