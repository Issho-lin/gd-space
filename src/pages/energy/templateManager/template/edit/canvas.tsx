import dagre from 'dagre'
import '@antv/x6-react-shape'
import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import styles from './canvas.module.less'
import ContextMenuTool from './contextMenuTool'
import CustomNode from './custom-node'
import { toBlob } from 'html-to-image'
import { EnergyGraph } from '@/api/energy'
import { FloatButton, Button, Popover } from 'antd'
import { useMenu, MenuKey, DirKey } from './const'

import { FullscreenOutlined, MinusCircleOutlined, PlusCircleOutlined } from '@ant-design/icons'
import { Cell, Graph, Node } from '@antv/x6'
import { useLocation } from 'react-router-dom'
Graph.registerEdge(
  'custom-edge',
  {
    zIndex: -1,
    connector: { name: 'rounded' },
    attrs: {
      line: { strokeWidth: 2, stroke: '#80AAF0', sourceMarker: null, targetMarker: null },
    },
  },
  true,
)
interface IP {
  treeData?: EnergyGraph.ResGraphModelTreeData
  openCollapse: VoidFunction
  screenRef: any
  isFull: boolean
  onChangeFull: (b: boolean) => void
  onSelectNode: (data: EnergyGraph.ResEnergyGraphTreeData) => void
  onMenu: (key: MenuKey, id?: string) => void
}
export interface IRef {
  toPNG?: () => Promise<any>
}
const Canvas: React.ForwardRefRenderFunction<IRef, IP> = (
  { treeData, openCollapse, screenRef, isFull, onChangeFull, onSelectNode, onMenu },
  ref,
) => {
  const location = useLocation()

  const graph = useRef<Graph>()
  const currentId = useRef<string>()
  const sourceWidth = useRef<number>()
  const sourceHeight = useRef<number>()
  const containerRef = useRef<HTMLDivElement>(null)
  const containerWrapRef = useRef<HTMLDivElement>(null)

  const [dir, setDir] = useState<DirKey>(DirKey.LR)
  const [zoom, setZoom] = useState<number>(100)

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
    const zoom = graph.current?.zoom() ?? 0
    setZoom(100 * +zoom.toFixed(1))
  }
  const onZoomOut = () => {
    graph.current?.zoom(-0.2)
    const zoom = graph.current?.zoom() ?? 0
    setZoom(100 * +zoom.toFixed(1))
  }
  const onAction = ({ key }: { key: MenuKey }) => {
    if (key === MenuKey.CUT) {
      if (!currentId.current) return
      const curNode = graph.current?.getCellById(currentId.current)
      if (!curNode) return
      const rightNodes = graph.current?.getSuccessors(curNode) ?? []
      graph.current?.removeCells([curNode, ...rightNodes])
    }
    onMenu(key, currentId.current)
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

    g.nodes().forEach((id) => {
      const node = graph.current?.getCell(id) as Node
      if (node) {
        const pos = g.node(id)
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
    ({
      id,
      data,
      isRoot,
    }: {
      id?: number
      data: EnergyGraph.ResGraphModelTreeData
      isRoot: boolean
    }) => {
      return graph.current!.createNode({
        id: `${id}`,
        data: data,
        width: 200,
        height: 80,
        shape: 'react-shape',
        component: 'custom-node',
        tools: location.state.isPreview
          ? []
          : [
              {
                name: 'contextmenu',
                args: {
                  menu: useMenu(isRoot),
                  onMenu: onAction,
                  popupContainer: () =>
                    document.getElementById('containerWrapRef') || document.body,
                },
              },
            ],
      })
    },
    [onAction, location],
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
        data: EnergyGraph.ResGraphModelTreeData[],
        nodes?: Cell[],
        edges?: Cell[],
        isRoot?: boolean,
      ) => [Cell[], Cell[]] = (data, nodes = [], edges = [], isRoot = true) => {
        data.forEach((item, idx) => {
          const newNode = createNode({ id: item.id, data: item, isRoot: !item.parentId })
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
      if (treeData) {
        const [nodes, edges] = factory([treeData], [], [], false)
        graph.current?.resetCells([...nodes, ...edges])
        autoLayout()
        if (center) graph.current?.centerContent()
      }
    },
    [treeData, dir],
  )

  const [id, setId] = useState<string>()
  useEffect(() => {
    const { current: container } = containerRef
    if (!container) return
    graph.current = new Graph({
      container,
      autoResize: true,
      panning: { enabled: true },
      clipboard: { enabled: true, useLocalStorage: true },
      scaling: {
        min: 0.5,
        max: 1.5,
      },
      mousewheel: {
        enabled: true,
        guard: () => {
          const zoom = graph.current?.zoom() ?? 0
          setZoom(100 * +zoom.toFixed(1))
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
  }, [generatorCells])
  useEffect(() => {
    Graph.registerReactComponent('custom-node', (node: Node) => (
      <CustomNode node={node} graph={graph.current} id={id} />
    ))
    return () => {
      Graph.unregisterReactComponent('custom-node')
    }
  }, [id])
  useEffect(() => {
    Graph.registerNodeTool('contextmenu', ContextMenuTool, true)
    return () => {
      Graph.unregisterNodeTool('contextmenu')
    }
  }, [])
  useEffect(() => {
    generatorCells()
  }, [generatorCells])

  const toPNG = () => {
    return new Promise((resolve) => {
      const container = document.getElementsByClassName('x6-graph-svg')[0]
      toBlob(container as HTMLElement, {
        type: 'image/png',
      }).then(resolve)
      // graph.current?.toPNG(
      //   async (dataUri: string) => {
      //     resolve(dataUri)
      //   },
      //   {
      //     backgroundColor: '#fffbe6',
      //     padding: { top: 20, right: 20, bottom: 20, left: 20 },
      //   },
      // )
    })
  }

  useImperativeHandle(ref, () => ({
    toPNG,
  }))
  return (
    <>
      <div className={styles.containerRefWrap} ref={containerWrapRef} id="containerWrapRef">
        <div ref={containerRef} className={styles.containerRef} />
      </div>
      <FloatButton.Group shape="square" className={styles.floatButtonGroup}>
        <FloatButton icon={<i className="iconfont icon-mulu" />} onClick={openCollapse} />
        <Popover
          content={
            <div className={styles.layout}>
              <div>结构</div>
              <div className={styles.row}>
                <Button
                  style={{ color: dir === DirKey.TB ? '#f46143' : 'unset' }}
                  icon={<i className="iconfont icon-a-shangxia1" />}
                  type="text"
                  onClick={() => setDir(DirKey.TB)}
                ></Button>
                <Button
                  style={{ color: dir === DirKey.LR ? '#f46143' : 'unset' }}
                  icon={<i className="iconfont icon-a-zuoyou1" />}
                  type="text"
                  onClick={() => setDir(DirKey.LR)}
                ></Button>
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
export default React.forwardRef(Canvas)
