/*
 * @Author: linqibin
 * @Date: 2024-01-11 10:34:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-19 17:27:08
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
import type { OrgTreeType } from '@/hooks/useApi/setting/platform/electronicMap'
// import { useModel } from 'umi'

interface IProps {
  graph?: Graph
  orgId?: number
  getOrgProjList?: (data: OrgTreeType[]) => void
}

const AddonList: React.FC<IProps> = ({ graph, orgId, getOrgProjList }) => {
  const { useOrgSpaceTreeApi } = useApi('ElectronicMap')
  const { getOrgSpaceTree, orgSpaceTree, bindedSet, setBindedSet, allOrgProj } =
    useOrgSpaceTreeApi()

  useEffect(() => {
    if (!orgId) {
      return
    }
    getOrgSpaceTree({ orgId, orgType: 1 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orgId])

  useEffect(() => {
    getOrgProjList?.(allOrgProj)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allOrgProj])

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
          width: 28,
          height: 28,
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
          width: 28,
          height: 28,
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
        width: 28,
        height: 28,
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

  const onNodeChange = useCallback(
    (node: Node, opt: 'added' | 'removed') => {
      const nodeData = node.getData() as INodeExtra
      console.log(nodeData)
      if (nodeData?.binded && opt === 'added') {
        return
      }
      setBindedSet((prev) => {
        if (opt === 'added') {
          prev.add(nodeData.dataId)
        } else {
          prev.delete(nodeData.dataId)
        }
        return new Set(prev)
      })
    },
    [setBindedSet],
  )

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

  useEffect(() => {
    console.log(orgSpaceTree)
  }, [orgSpaceTree])

  const renderTree = useCallback<any>(
    (data: typeof orgSpaceTree) => {
      if (!data) {
        return null
      }
      return data.map((item) => {
        let title: React.ReactNode = ''
        if (item.level === 1) {
          title = `${item.dataName}(${bindedSet.size ?? 0}/${item.totalNum ?? 0})`
        } else {
          title = (
            <span
              className={cx(styles.item, { [styles.disabled]: bindedSet.has(item.dataId) })}
              onMouseDown={(e) => {
                if (bindedSet.has(item.dataId)) {
                  e.stopPropagation()
                  e.preventDefault()
                  return
                }
                onDragStart(e, {
                  dataName: item.dataName,
                  dataId: item.dataId,
                  dataType: item.dataType,
                  parentId: item.parentId,
                  binded: false,
                })
              }}
            >
              {item.dataName}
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
    [bindedSet, onDragStart],
  )

  return (
    <div className={styles.list} ref={dndRef}>
      <Tree
        className={styles.tree}
        treeData={renderTree(orgSpaceTree)}
        onSelect={onSelect}
        expandedKeys={expandedKeys}
        onExpand={onExpand}
      />
    </div>
  )
}
export default AddonList
