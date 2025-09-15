/*
 * @Author: linqibin
 * @Date: 2021-11-30 15:04:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-12 11:10:20
 * @Description: 页面左侧布局树组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback, useEffect } from 'react'
import { Tree } from 'antd'
import cx from 'classnames'
import styles from './forLeftLayout.module.less'
import type { TreeDataNode } from 'antd'

const LeftLayoutTree: React.FC<{
  treeData: TreeDataNode[]
  onSelect?: (id?: number, node?: TreeDataNode) => void
  className?: string
  title?: React.ReactNode
  defaultExpandAll?: boolean
  defaultSelected?: boolean
  style?: React.CSSProperties
}> = ({
  treeData = [],
  onSelect,
  className,
  title,
  defaultExpandAll,
  defaultSelected = true,
  style,
}) => {
  const [selectedKeys, setSelectedKeys] = useState<(number | string)[]>([])
  const handleTreeSelect = useCallback(
    (ids, info) => {
      if (!ids.length) {
        return
      }
      setSelectedKeys(ids)
      onSelect?.(ids[0], info?.selectedNodes?.[0])
    },
    [onSelect],
  )

  useEffect(() => {
    if (!title && !selectedKeys.length && treeData.length && defaultSelected) {
      setSelectedKeys([treeData[0].key])
    }
  }, [selectedKeys, treeData, title, defaultSelected])

  return (
    <div
      className={cx(styles['left-layout-tree'], className)}
      style={{ paddingTop: !title ? 27 : 0, ...style }}
    >
      {title && (
        <div
          className={cx(styles.all, { [styles.active]: !selectedKeys.length })}
          onClick={() => {
            setSelectedKeys([])
            onSelect?.()
          }}
        >
          {title}
        </div>
      )}
      {treeData.length > 0 && (
        <Tree
          treeData={treeData}
          onSelect={handleTreeSelect}
          selectedKeys={selectedKeys}
          defaultExpandAll={defaultExpandAll}
        />
      )}
    </div>
  )
}
export default LeftLayoutTree
