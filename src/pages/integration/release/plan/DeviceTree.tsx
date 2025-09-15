/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-17 11:40:49
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tree } from 'antd'
import React, { useEffect } from 'react'
import { useApi } from '@/hooks'
import styles from './DeviceTree.module.less'
interface IP {
  onCheck?: (data: string[]) => void
  parentSelect?: boolean
  projectId?: number
  checkedKeys?: string[]
}

export interface IR {
  init?: () => void
}

const DeviceTree: React.ForwardRefRenderFunction<IR, IP> = ({
  onCheck,
  projectId,
  checkedKeys,
}) => {
  const { useFloorDeviceTree } = useApi('Common')
  const { getFloorDeviceTree, deviceTree } = useFloorDeviceTree()

  useEffect(() => {
    if (!projectId) {
      return
    }
    getFloorDeviceTree({
      projectId,
      productCategory: 'public_service',
      subCategory: 'information_delivery',
    })
  }, [getFloorDeviceTree, projectId])

  // const onExpand = useCallback((keys) => {
  //   // setExpandedKeys(keys)
  // }, [])

  // console.log(deviceTree.length)

  if (!deviceTree.length) {
    return null
  }

  return (
    <Tree
      className={styles.tree}
      treeData={deviceTree}
      onCheck={onCheck as any}
      checkedKeys={checkedKeys}
      // expandedKeys={expandedKeys}
      // onExpand={onExpand}
      defaultExpandAll
      checkable
    />
  )
}
export default React.forwardRef(DeviceTree)
