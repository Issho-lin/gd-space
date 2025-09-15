/*
 * @Author: linqibin
 * @Date: 2024-01-03 16:35:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-06 16:18:36
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi } from '@/hooks'
import ProjectSelect from '@/pages/building/monitor/project'
import { useCallback, useEffect, useState } from 'react'
import { Tree } from 'antd'
import styles from './floor.module.less'

interface IProps {
  onProject?: (v: number) => void
  onChange?: (v?: any) => void
}

const FloorTree: React.FC<IProps> = ({ onProject, onChange }) => {
  const [projectId, setProjectId] = useState<number>()

  const onChangeProject = useCallback((opt: OptionsType) => {
    setProjectId(opt.value)
  }, [])

  useEffect(() => {
    if (projectId) {
      onProject?.(projectId)
    }
  }, [onProject, projectId])

  const { useAreaBuildFloorTree } = useApi('ElectronicMap')
  const { getAreaBuildFloorTree, floorTree, defaultFloor } = useAreaBuildFloorTree()

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  useEffect(() => {
    if (projectId) {
      getAreaBuildFloorTree({ projectId })
    }
  }, [getAreaBuildFloorTree, projectId])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  const handleSelect = useCallback(
    (ids: any, info: any) => {
      if (!ids.length) {
        return
      }
      const { node } = info

      if (node.dataType !== 'floor') {
        setExpandedKeys((keys) => {
          if (keys.includes(node.key)) {
            return keys.filter((key) => key !== node.key)
          }
          return [...keys, node.key]
        })
        return
      }

      setSelectedKeys(ids)

      onChange?.(node)
    },
    [onChange],
  )

  useEffect(() => {
    if (defaultFloor) {
      setExpandedKeys([`area-${defaultFloor.areaCode}`, `build-${defaultFloor.parentId}`])
      setSelectedKeys([defaultFloor.key])
      onChange?.(defaultFloor)
    }
  }, [defaultFloor, onChange])
  return (
    <>
      <ProjectSelect onChange={onChangeProject} isEdit={false} />
      <Tree
        className={styles.tree}
        treeData={floorTree as any}
        selectedKeys={selectedKeys}
        onSelect={handleSelect}
        expandedKeys={expandedKeys}
        onExpand={onExpand}
      />
    </>
  )
}
export default FloorTree
