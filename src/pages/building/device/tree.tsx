/*
 * @Author: linqibin
 * @Date: 2024-01-22 15:40:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 18:09:14
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { useApi } from '@/hooks'
import { Tree } from 'antd'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import styles from './tree.module.less'

interface IProps {
  value?: string
  onChange?: (keys: string) => void
}

const DeviceTypeTree: React.FC<IProps> = ({ value, onChange }) => {
  const { useDeviceTypeTree } = useApi('DeviceType')
  const { getDeviceTypeTree, deviceTypeTree } = useDeviceTypeTree()

  const { subCategoryId } = useParams<{ subCategoryId: string }>()

  useEffect(() => {
    if (!subCategoryId) {
      return
    }
    getDeviceTypeTree({ subCategoryId })
  }, [getDeviceTypeTree, subCategoryId])

  useEffect(() => {
    if (deviceTypeTree.length) {
      onChange?.(deviceTypeTree[0].key as string)
    }
  }, [deviceTypeTree, onChange])

  if (!deviceTypeTree.length) {
    return null
  }

  return (
    <Tree
      treeData={deviceTypeTree}
      defaultExpandAll
      className={styles.tree}
      selectedKeys={value !== undefined ? [value] : []}
      onSelect={(keys) => {
        if (!keys.length) {
          return
        }
        onChange?.(keys[0] as string)
      }}
    />
  )
}

export default DeviceTypeTree
