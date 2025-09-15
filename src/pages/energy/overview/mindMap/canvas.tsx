/*
 * @Author: linqibin
 * @Date: 2024-06-19 16:49:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-27 09:37:57
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './canvas.module.less'
import { Button, FloatButton, Popover } from 'antd'
import { FullscreenOutlined, MinusCircleOutlined, PlusCircleOutlined } from '@ant-design/icons'
import { DirKey } from './const'
import type { Cell, Node } from '@antv/x6'
import { Graph } from '@antv/x6'
import dagre from 'dagre'
import '@antv/x6-react-shape'
import CustomNode from './custom-node'
import type { ResEnergyLossView } from '@/api/energy/overview'

interface IProps {
  isFull: boolean
  onChangeFull: (b: boolean) => void
  screenRef: any
  onCollapse: VoidFunction
  onSelectNode: (data: any) => void
  data: ResEnergyLossView
}

Graph.registerEdge(
  'custom-edge',
  {
    zIndex: -1,
    connector: { name: 'rounded' },
    attrs: { line: { strokeWidth: 2, stroke: '#B9D5FF', sourceMarker: null, targetMarker: null } },
  },
  true,
)

const Canvas: React.FC<IProps> = ({
  data,
  isFull,
  onChangeFull,
  screenRef,
  onCollapse,
  onSelectNode,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const containerWrapRef = useRef<HTMLDivElement>(null)
  const graph = useRef<Graph>()
  const sourceWidth = useRef<number>()
  const sourceHeight = useRef<number>()
  const currentId = useRef<string>()

  const [dir, setDir] = useState<DirKey>(DirKey.LR)
  const [zoom, setZoom] = useState<number>(100)
  const [id, setId] = useState<string>()

  const onFullscreen = () => {
    if (isFull) {
      document.exitFullscreen()
      onChangeFull(false)
      setTimeout(() => {
        graph.current?.resize(sourceWidth.current, sourceHeight.current)
        graph.current?.centerContent()
      }, 500)
    } else {
      sourceWidth.current = containerWrapRef.current?.scrollWidth
      sourceHeight.current = containerWrapRef.current?.scrollHeight
      screenRef.current?.requestFullscreen()
      onChangeFull(true)
      setTimeout(() => {
        const scrollHeight = containerWrapRef.current?.scrollHeight
        const scrollWidth = containerWrapRef.current?.scrollWidth
        graph.current?.resize(scrollWidth, scrollHeight)
        graph.current?.centerContent()
      }, 500)
    }
  }
  const onZoomIn = () => {
    graph.current?.zoom(0.2)
    const _zoom = graph.current?.zoom() ?? 0
    setZoom(100 * +_zoom.toFixed(1))
  }
  const onZoomOut = () => {
    graph.current?.zoom(-0.2)
    const _zoom = graph.current?.zoom() ?? 0
    setZoom(100 * +_zoom.toFixed(1))
  }

  const autoLayout = useCallback(() => {
    const nodes = graph.current?.getNodes()
    const edges = graph.current?.getEdges()
    if (!nodes || !edges) return
    const g = new dagre.graphlib.Graph()
    g.setGraph({ rankdir: dir, nodesep: 16, ranksep: 16 })
    g.setDefaultEdgeLabel(() => ({}))

    const width = 300
    const height = 100
    nodes.forEach((node) => {
      g.setNode(node.id, { width, height })
    })

    edges.forEach((edge) => {
      const source = edge.getSource()
      const target = edge.getTarget()
      // @ts-ignore
      g.setEdge(source.cell, target.cell)
    })

    dagre.layout(g)

    graph.current?.freeze()

    g.nodes().forEach((nodeId) => {
      const node = graph.current?.getCellById(nodeId) as Node
      if (node) {
        const pos = g.node(nodeId)
        node.position(pos.x, pos.y)
      }
    })

    edges.forEach((edge) => {
      const source = edge.getSourceNode()!
      const target = edge.getTargetNode()!
      const sourceBBox = source.getBBox()
      const targetBBox = target.getBBox()
      if (dir === 'LR' && sourceBBox.y !== targetBBox.y) {
        const gap =
          dir === 'LR'
            ? targetBBox.x - sourceBBox.x - sourceBBox.width
            : -sourceBBox.x + targetBBox.x + targetBBox.width
        const fix = dir === 'LR' ? sourceBBox.width : 0
        const x = sourceBBox.x + fix + gap / 2
        edge.setVertices([
          { x, y: sourceBBox.center.y },
          { x, y: targetBBox.center.y },
        ])
      } else if (dir === 'TB' && sourceBBox.x !== targetBBox.x) {
        const gap =
          dir === 'TB'
            ? targetBBox.y - sourceBBox.y - sourceBBox.height
            : -sourceBBox.y + targetBBox.y + targetBBox.height
        const fix = dir === 'TB' ? sourceBBox.height : 0
        const y = sourceBBox.y + fix + gap / 2
        edge.setVertices([
          { x: sourceBBox.center.x, y },
          { x: targetBBox.center.x, y },
        ])
      } else {
        edge.setVertices([])
      }
    })

    graph.current?.unfreeze()
  }, [dir, graph])

  const createNode = useCallback(
    ({ nodeId, nodeData }: { nodeId?: number; nodeData: ResEnergyLossView }) => {
      return graph.current!.createNode({
        id: `${nodeId}`,
        data: nodeData,
        width: 140,
        height: 88,
        shape: 'react-shape',
        component: 'custom-node',
        tools: [],
      })
    },
    [],
  )
  const createEdge = ({ sourceId, targetId }: { sourceId: number; targetId: number }) => {
    return graph.current!.createEdge({
      shape: 'custom-edge',
      source: { cell: `${sourceId}` },
      target: { cell: `${targetId}` },
    })
  }

  const generatorCells = useCallback(
    (center = true) => {
      const factory: (
        nodeDatas: ResEnergyLossView[],
        nodes?: Cell[],
        edges?: Cell[],
        isRoot?: boolean,
      ) => [Cell[], Cell[]] = (nodeDatas, nodes = [], edges = [], isRoot = true) => {
        nodeDatas.forEach((item) => {
          const newNode = createNode({ nodeId: item.id, nodeData: item })
          nodes.push(newNode)
          if (item.parentId !== null && isRoot) {
            const newEdge = createEdge({ sourceId: item.parentId, targetId: item.id })
            edges.push(newEdge)
          }
          if (item.hasChild) {
            factory(item.children, nodes, edges)
          }
        })
        return [nodes, edges]
      }
      if (data) {
        const [nodes, edges] = factory([data], [], [], false)
        graph.current?.resetCells([...nodes, ...edges])
        autoLayout()
        if (center) graph.current?.centerContent()
      }
    },
    [autoLayout, createNode, data],
  )

  useEffect(() => {
    const { current: container } = containerRef
    if (!container) return
    graph.current = new Graph({
      container,
      grid: false,
      autoResize: true,
      background: { color: '#ffffff' },
      panning: { enabled: true },
      clipboard: { enabled: true, useLocalStorage: true },
      scaling: {
        min: 0.5,
        max: 1.5,
      },
      mousewheel: {
        enabled: true,
        guard: () => {
          const _zoom = graph.current?.zoom() ?? 0
          setZoom(100 * +_zoom.toFixed(1))
          return true
        },
      },
      interacting: { nodeMovable: false, edgeMovable: false },
    })
    graph.current.on('node:contextmenu', (v) => {
      currentId.current = v.node.id
    })
    graph.current.on('node:click', (v) => {
      onSelectNode(v.node.data)
      setId(v.node.id)
      generatorCells(false)
    })
    return () => {
      graph.current?.dispose()
    }
  }, [generatorCells, onSelectNode])

  useEffect(() => {
    generatorCells()
  }, [generatorCells])

  useEffect(() => {
    Graph.registerReactComponent('custom-node', (node: Node) => (
      <CustomNode node={node} graph={graph.current} id={id} />
    ))
    return () => {
      Graph.unregisterReactComponent('custom-node')
    }
  }, [id])
  return (
    <>
      <div className={styles.containerRefWrap} ref={containerWrapRef} id="containerWrapRef">
        <div ref={containerRef} className={styles.containerRef} />
      </div>
      <FloatButton.Group shape="square" className={styles.floatButtonGroup}>
        <FloatButton icon={<i className="iconfont icon-mulu" />} onClick={onCollapse} />
        <Popover
          content={
            <div className={styles.layout}>
              <div>结构</div>
              <div className={styles.row}>
                <Button
                  size="small"
                  icon={<i className="iconfont icon-a-shangxia1" />}
                  type="text"
                  onClick={() => setDir(DirKey.TB)}
                />
                <Button
                  size="small"
                  icon={<i className="iconfont icon-a-zuoyou1" />}
                  type="text"
                  onClick={() => setDir(DirKey.LR)}
                />
              </div>
            </div>
          }
          placement="left"
        >
          <FloatButton icon={<i className="iconfont icon-icon_jiegou" />} />
        </Popover>
      </FloatButton.Group>
      <FloatButton.Group shape="square" className={styles.floatButtonbtmGroup}>
        <FloatButton icon={<FullscreenOutlined />} onClick={onFullscreen} />
        <FloatButton icon={<PlusCircleOutlined />} onClick={onZoomIn} />
        <FloatButton description={`${zoom.toFixed()}%`} />
        <FloatButton icon={<MinusCircleOutlined />} onClick={onZoomOut} />
      </FloatButton.Group>
    </>
  )
}
export default Canvas
