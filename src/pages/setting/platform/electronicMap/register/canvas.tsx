/*
 * @Author: linqibin
 * @Date: 2024-01-05 08:50:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 17:29:32
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { useCallback } from 'react'
import { useEffect, useImperativeHandle, useRef } from 'react'
import { Graph } from '@antv/x6'
import '@antv/x6-react-shape'
import type { Node } from '@antv/x6'
import CustomNode, { DragNode } from './node'
import { Empty } from '@/components'
import styles from './canvas.module.less'
import { useTranslation } from 'react-i18next'
export interface INodeExtra {
  name: React.ReactNode
  key: string
  categoryId?: string
  subCategoryId?: string
  deviceTypeCode?: string
  binded: boolean
}
interface INodeData {
  x?: number
  y?: number
  width?: number
  height?: number
  id: string
  data?: INodeExtra
  movable?: boolean
}
interface IProps {
  imageUrl: string
  onView?: (data: INodeExtra) => void
  onDelete?: (id: string) => void
  onHistory?: (v: { canRedo: boolean; canUndo: boolean; nodes: any }) => void
}
export interface IRef {
  graph?: Graph
  createNode?: ({ id, x, y, data }: INodeData) => Node<Node.Properties> | undefined
}
const Canvas: React.ForwardRefRenderFunction<IRef, IProps> = (
  { imageUrl, onHistory, onView, onDelete },
  ref,
) => {
  const { t } = useTranslation('platform')
  const containerRef = useRef<HTMLDivElement>(null)
  const graph = useRef<Graph>()
  const parentNode = useRef<Node>()
  const onContextMenu = useCallback(
    (key, node: Node) => {
      if (!graph.current) {
        return
      }
      if (key === 'delete') {
        onDelete?.(node.id)
      } else if (key === 'view') {
        onView?.(node.getData())
      }
    },
    [onDelete, onView],
  )
  useEffect(() => {
    Graph.registerNode('custom-node', {
      inherit: 'react-shape',
      component: (node: Node) => (
        <CustomNode node={node} graph={graph.current} onContextMenu={onContextMenu} />
      ),
    })
    return () => {
      Graph.unregisterNode('custom-node')
    }
  }, [onContextMenu])

  useEffect(() => {
    Graph.registerNode('drag-node', {
      inherit: 'react-shape',
      component: (node: Node) => <DragNode node={node} />,
    })
    return () => {
      Graph.unregisterNode('drag-node')
    }
  }, [])

  useEffect(() => {
    Graph.registerNode('custom-empty', {
      inherit: 'react-shape',
      component: () => {
        return (
          <Empty
            style={{
              width: 184,
            }}
            description={
              <div className={styles.empty_description}>
                <p>{t('$暂无地图信息$')}</p>
              </div>
            }
          />
        )
      },
    })
    return () => {
      Graph.unregisterNode('custom-empty')
    }
  }, [t])
  useEffect(() => {
    const { current: container } = containerRef
    if (!container) {
      return
    }
    graph.current = new Graph({
      container,
      autoResize: true,
      grid: false,
      snapline: true,
      history: {
        enabled: true,
        beforeAddCommand(event, args: any) {
          // console.log(event, args)
          if (args.key === 'movable' || args.key === 'parent' || args.key === 'children') {
            return false
          }
          if (event === 'cell:added' && args.cell?.getData()?.binded === true) {
            return false
          }
          if (args.key === 'visible') {
            return false
          }
          return true
        },
      },
      interacting: {
        nodeMovable: (view) => {
          return view.cell.prop('movable')
        },
      },
      panning: false,
      mousewheel: {
        enabled: true,
        modifiers: ['ctrl'],
        factor: 1.05,
      },
      background: {
        color: '#ffffff',
      },
      scaling: {
        min: 0.5,
        max: 2,
      },
    })
  }, [])
  const getImageSize = useCallback(
    (
      url,
    ): Promise<{
      width: number
      height: number
    }> => {
      return new Promise((resolve) => {
        const img = new Image()
        img.src = url
        img.onload = () => {
          console.log(img.width, img.height)
          let width = img.width,
            height = img.height
          if (width > 1920) {
            height = (1920 / width) * height
            width = 1920
          }
          resolve({
            width,
            height,
          })
        }
      })
    },
    [],
  )
  const createDrawing = useCallback(async () => {
    if (!graph.current) {
      return
    }
    if (!imageUrl) {
      const emptyNode = graph.current.createNode({
        id: 'empty',
        shape: 'custom-empty',
        x: 0,
        y: 0,
        movable: false,
        attrs: {
          body: {
            strokeWidth: 0,
          },
        },
      })
      graph.current.resetCells([emptyNode])
      graph.current.centerContent()
      return
    }
    const { width, height } = await getImageSize(imageUrl)
    parentNode.current = graph.current.createNode({
      id: 'drawing',
      shape: 'image',
      x: 0,
      y: 0,
      width,
      height,
      imageUrl,
      movable: false,
    })
    graph.current.resetCells([parentNode.current])
    graph.current.zoomToFit({
      padding: 0,
    })
    graph.current.centerContent()
  }, [getImageSize, imageUrl])
  useEffect(() => {
    createDrawing()
  }, [createDrawing])
  const createNode = ({
    id,
    x = 0,
    y = 0,
    width = 30,
    height = 30,
    data,
    movable = true,
  }: INodeData) => {
    if (!graph.current) {
      return
    }
    return graph.current.createNode({
      id,
      width,
      height,
      x,
      y,
      data,
      movable,
      shape: 'custom-node',
      attrs: {
        body: {
          strokeWidth: 0,
        },
      },
    })
  }
  useEffect(() => {
    const graphHistory = graph.current?.history
    graphHistory?.on('change', (e) => {
      console.log('history', e)
      const nodes = graph.current
        ?.getNodes()
        .filter((node) => node.id !== 'drawing')
        .map((node) => ({
          id: node.id,
          ...node.getPosition(),
          ...node.getSize(),
        }))
      onHistory?.({
        nodes,
        canRedo: graphHistory.canRedo(),
        canUndo: graphHistory.canUndo(),
      })
    })
  }, [onHistory])
  useImperativeHandle(ref, () => ({
    graph: graph.current,
    createNode,
  }))
  return (
    <div className={styles.canvas} id="canvas">
      <div
        ref={containerRef}
        style={{
          flex: 1,
        }}
      />
    </div>
  )
}
export default React.forwardRef(Canvas)
