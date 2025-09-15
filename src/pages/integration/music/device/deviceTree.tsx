/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 16:56:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tree } from 'antd'
import React, { useEffect } from 'react'
import { useApi } from '@/hooks'
import styles from './deviceTree.module.less'
import { Loading } from '@components'
interface IP {
  onCheck?: (data: string[]) => void
  parentSelect?: boolean
  projectId?: number
  productId?: number
  checkedKeys?: string[]
}

export interface IR {
  init?: () => void
}

const DeviceTree: React.ForwardRefRenderFunction<IR, IP> = ({
  onCheck,
  projectId,
  productId,
  checkedKeys,
}) => {
  const { useFloorDeviceTree } = useApi('Common')
  const { getFloorDeviceTree, deviceTree, loading } = useFloorDeviceTree()

  useEffect(() => {
    if (!projectId || !productId) {
      return
    }
    getFloorDeviceTree({
      projectId,
      productId,
      productCategory: 'public_service',
      subCategory: 'sub_background_music',
    })
  }, [getFloorDeviceTree, productId, projectId])

  // const onExpand = useCallback((keys) => {
  //   // setExpandedKeys(keys)
  // }, [])

  console.log(deviceTree.length)

  

  if (!deviceTree.length) {
    return <Loading show={loading} />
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
