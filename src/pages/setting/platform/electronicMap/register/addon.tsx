/*
 * @Author: linqibin
 * @Date: 2024-01-11 10:34:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 17:49:03
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Graph, Node } from '@antv/x6'
import { Addon } from '@antv/x6'
import styles from './addon.module.less'
import { useApi } from '@/hooks'
import { Tree } from 'antd'
import cx from 'classnames'
import type { INodeExtra } from './canvas'
// import { useModel } from 'umi'

interface IProps {
  graph?: Graph
  projectId?: number
  areaCode?: string
  buildId?: number
  floorId?: number
}

const AddonList: React.FC<IProps> = ({ graph, projectId, areaCode, buildId, floorId }) => {
  const { useEmapDeviceApi } = useApi('ElectronicMap')
  const {
    bindedSet,
    setBindedSet,
    categoryMap,
    setCategoryMap,
    subCategoryMap,
    setSubCategoryMap,
    deviceTypeMap,
    setDeviceTypeMap,
    getEmapDeviceTree,
    deviceTree,
  } = useEmapDeviceApi()

  useEffect(() => {
    if (!projectId) {
      return
    }
    if (buildId && !floorId) {
      return
    }
    getEmapDeviceTree({ projectId, areaCode, buildId, floorId })
  }, [areaCode, buildId, floorId, getEmapDeviceTree, projectId])

  const dndRef = useRef<HTMLDivElement>(null)
  const dnd = useRef<Addon.Dnd>()

  useEffect(() => {
    // console.log(graph)
    if (!graph || !dndRef.current) {
      return
    }
    dnd.current = new Addon.Dnd({
      target: graph,
      scaled: false,
      animation: true,
      dndContainer: dndRef.current,
      validateNode: () => true,
      getDragNode: (node) => {
        const data = node.getData()
        return graph.createNode({
          data,
          width: 30,
          height: 30,
          shape: 'drag-node',
          attrs: {
            body: {
              strokeWidth: 0,
            },
          },
        })
      },
      getDropNode(node) {
        const data = node.getData()
        return graph.createNode({
          data,
          width: 30,
          height: 30,
          shape: 'custom-node',
          attrs: {
            body: {
              strokeWidth: 0,
            },
          },
        })
      },
    })
  }, [graph])

  const onDragStart = useCallback(
    (e: React.MouseEvent<HTMLSpanElement, MouseEvent>, data: INodeExtra) => {
      e.preventDefault()
      e.stopPropagation()
      if (!graph) return
      // const target = e.currentTarget
      // console.log(data, target)
      const node = graph.createNode({
        data,
        width: 30,
        height: 30,
        shape: 'custom-node',
        attrs: {
          body: {
            strokeWidth: 0,
          },
        },
      })

      dnd.current?.start(node, e.nativeEvent)
    },
    [graph],
  )

  const onNodeChange = useCallback((node: Node, opt: 'added' | 'removed') => {
    const nodeData = node.getData()
    if (nodeData?.binded && opt === 'added') {
      return
    }
    console.log('node added')
    setBindedSet((prev) => {
      if (opt === 'added') {
        prev.add(nodeData.key)
      } else {
        prev.delete(nodeData.key)
      }
      return new Set(prev)
    })
    const n = opt === 'added' ? 1 : -1

    setCategoryMap((map) => {
      const prev = map.get(nodeData.categoryId)
      map.set(nodeData.categoryId, {
        total: prev?.total ?? 0,
        binded: (prev?.binded ?? 0) + n,
      })
      return new Map(map)
    })
    setSubCategoryMap((map) => {
      const prev = map.get(nodeData.subCategoryId)
      map?.set(nodeData.subCategoryId, {
        total: prev?.total ?? 0,
        binded: (prev?.binded ?? 0) + n,
      })
      return new Map(map)
    })
    setDeviceTypeMap((map) => {
      const prev = map.get(nodeData.deviceTypeCode)
      map?.set(nodeData.deviceTypeCode, {
        total: prev?.total ?? 0,
        binded: (prev?.binded ?? 0) + n,
      })
      return new Map(map)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    graph?.on('node:added', ({ node }) => {
      const rootNode = graph.getCellById('drawing')
      // console.log(node, rootNode)
      if (node.id !== 'drawing') {
        rootNode.addChild(node)
        console.log('node_added')
        onNodeChange(node, 'added')
      }
    })
    return () => {
      graph?.off('node:added')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [graph])

  useEffect(() => {
    graph?.on('node:removed', ({ node }) => {
      // console.log(node)
      if (node.id !== 'drawing') {
        onNodeChange(node, 'removed')
      }
    })
    return () => {
      graph?.off('node:removed')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [graph])

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  const onSelect = useCallback((_ids: any, info: any) => {
    const { node } = info
    if (node.dataType !== 'device') {
      setExpandedKeys((keys) => {
        if (keys.includes(node.key)) {
          return keys.filter((k) => k !== node.key)
        }
        return [...keys, node.key]
      })
    }
  }, [])

  const renderTree = useCallback<any>(
    (data: typeof deviceTree) => {
      return data.map((item) => {
        let title: React.ReactNode = ''
        if (item.dataType === 'category') {
          const count = categoryMap.get(item.key)
          title = `${item.title}(${count?.binded ?? 0}/${count?.total ?? 0})`
        } else if (item.dataType === 'subCategory') {
          const count = subCategoryMap.get(item.key)
          title = `${item.title}(${count?.binded ?? 0}/${count?.total ?? 0})`
        } else if (item.dataType === 'deviceType') {
          const count = deviceTypeMap.get(item.key)
          title = `${item.title}(${count?.binded ?? 0}/${count?.total ?? 0})`
        } else {
          title = (
            <span
              className={cx(styles.item, { [styles.disabled]: bindedSet.has(item.key) })}
              onMouseDown={(e) => {
                if (bindedSet.has(item.key)) {
                  e.stopPropagation()
                  e.preventDefault()
                  return
                }
                onDragStart(e, {
                  name: item.title,
                  key: item.key,
                  categoryId: item.categoryId,
                  subCategoryId: item.subCategoryId,
                  deviceTypeCode: item.deviceTypeCode,
                  binded: false,
                })
              }}
            >
              {item.title}
            </span>
          )
        }
        return {
          ...item,
          title,
          children: renderTree(item.children),
        }
      })
    },
    [bindedSet, categoryMap, deviceTypeMap, onDragStart, subCategoryMap],
  )

  useEffect(() => {
    console.log(bindedSet)
  }, [bindedSet])

  return (
    <div className={styles.list} ref={dndRef}>
      <Tree
        className={styles.tree}
        treeData={renderTree(deviceTree)}
        onSelect={onSelect}
        expandedKeys={expandedKeys}
        onExpand={onExpand}
      />
    </div>
  )
}
export default AddonList
