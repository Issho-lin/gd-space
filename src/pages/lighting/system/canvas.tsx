import { Graph } from '@antv/x6'
import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import '@antv/x6-react-shape'
import dagre from 'dagre'
import styles from './canvas.module.less'
import type { Node, Edge } from '@antv/x6'
import type { NodeData, DIR, ICellData } from './index'
import { Button, FuncButton, Modal, Prompt } from '@/components'
import CustomNode from './node'
import { useNavigate } from 'react-router-dom'
// import { Prompt, history } from 'umi'

Graph.registerEdge(
  'custom-edge',
  {
    zIndex: -1,
    attrs: {
      line: {
        strokeWidth: 1,
        stroke: '#B9D5FF',
        sourceMarker: null,
        targetMarker: null,
      },
    },
  },
  true,
)
interface INodeData {
  x?: number
  y?: number
  width?: number
  height?: number
  id: string
  data?: any
}
interface IP {
  // projectId: number
  onEdit?: (node: Node) => void
  onAdd?: (node: Node, key: string) => void
  onDelete?: (node: Node) => void
  nodeData: NodeData[]
  cellsData?: ICellData
  dir: keyof typeof DIR
  onSave?: (data: string) => Promise<void>
  getCanvasStatus?: (status: boolean) => void
  canEdit: boolean
  confirmLoading?: boolean
}

export interface IRef {
  layout?: () => void
  addNode?: ({ id, x, y, data }: INodeData) => Node<Node.Properties> | undefined
  addEdge?: (source: string, target: string) => void
  removeNode?: (id: string) => void
  handleEdit?: () => void
}

const Canvas: React.ForwardRefRenderFunction<IRef, IP> = (
  {
    onAdd,
    onEdit,
    onDelete,
    nodeData,
    cellsData,
    dir,
    onSave,
    getCanvasStatus,
    canEdit,
    confirmLoading,
  },
  ref,
) => {
  const navigate = useNavigate()

  const containerRef = useRef<HTMLDivElement>(null)
  const miniMapRef = useRef<HTMLDivElement>(null)
  const graph = useRef<Graph>()

  const [isEdit, setIsEdit] = useState(false)

  const layout = useCallback(() => {
    if (!graph.current) {
      return
    }
    const nodes = graph.current.getNodes()
    const edges = graph.current.getEdges()
    // console.log(nodes, edges)
    const g = new dagre.graphlib.Graph()
    g.setGraph({ rankdir: dir, nodesep: 50, ranksep: 100 })
    // @ts-ignore
    g.setDefaultEdgeLabel(() => ({}))
    nodes.forEach((node) => {
      const { width, height } = node.getBBox()
      g.setNode(node.id, { width, height })
    })
    edges.forEach((edge) => {
      const source = edge.getSource()
      const target = edge.getTarget()
      // @ts-ignore
      g.setEdge(source.cell, target.cell)
    })
    dagre.layout(g)
    graph.current.freeze()
    g.nodes().forEach((id) => {
      const node = graph.current?.getCellById(id) as Node
      if (node) {
        const { x: gx, y: gy } = g.node(id)
        const { x: bx, y: by } = node.getBBox()
        if (dir === 'LR' || dir === 'RL') {
          node.position(bx, gy)
        } else {
          node.position(gx, by)
        }
      }
    })
    edges.forEach((edge) => {
      const source = edge.getSourceNode()
      const target = edge.getTargetNode()
      if (!source || !target) {
        return
      }
      const sourceBBox = source.getBBox()
      const targetBBox = target.getBBox()

      if ((dir === 'LR' || dir === 'RL') && sourceBBox.y !== targetBBox.y) {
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
      } else if ((dir === 'TB' || dir === 'BT') && sourceBBox.x !== targetBBox.x) {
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
    graph.current.unfreeze()
    // graph.current.centerContent()
  }, [dir])

  const createNode = ({ id, x = 0, y = 0, width = 100, height = 130, data }: INodeData) => {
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
      shape: 'custom-node',
      attrs: {
        body: {
          strokeWidth: 0,
        },
      },
    })
  }

  const addNode = (data: INodeData) => {
    if (!graph.current) {
      return
    }
    if (graph.current.isFrozen()) {
      graph.current.unfreeze()
    }
    const node = createNode(data) as Node
    graph.current.addNode(node)
    return node
  }

  const removeNode = (id: string) => {
    if (!graph.current) {
      return
    }
    if (graph.current.isFrozen()) {
      graph.current.unfreeze()
    }
    graph.current.removeNode(id)
  }

  const createEdge = (
    sourceId: string,
    targetId: string,
    vertices: { x: number; y: number }[] = [],
  ) => {
    if (!graph.current) {
      return
    }
    return graph.current.createEdge({
      shape: 'custom-edge',
      source: { cell: sourceId },
      target: { cell: targetId },
      vertices,
    })
  }

  const addEdge = (source: string, target: string) => {
    if (!graph.current) {
      return
    }
    graph.current.addEdge(createEdge(source, target) as Edge)
  }

  const onContextMenu = useCallback(
    (key, node: Node) => {
      if (!graph.current) {
        return
      }
      switch (key) {
        case 'addChild':
        case 'addSibling':
          onAdd?.(node, key)
          break
        case 'edit':
          onEdit?.(node)
          break
        case 'delete':
          onDelete?.(node)
          // graph.current.removeNode(node.id)
          break
        default:
          break
      }
    },
    [onAdd, onDelete, onEdit],
  )

  useEffect(() => {
    const { current: container } = containerRef
    const { current: miniMap } = miniMapRef
    if (!container || !miniMap) {
      return
    }
    graph.current = new Graph({
      container,
      autoResize: true,
      grid: false,
      snapline: true,
      interacting: true,
      mousewheel: {
        enabled: true,
        modifiers: ['ctrl'],
      },
      minimap: {
        enabled: true,
        container: miniMap,
        width: 200,
        height: 160,
        padding: 10,
      },
      scroller: {
        enabled: true,
        pageVisible: false,
        pageBreak: false,
        pannable: true,
      },
      background: {
        color: '#ffffff',
      },
    })
  }, [])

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

  const connectParent = useCallback((edges: Edge[]) => {
    edges.forEach((edge) => {
      const source = edge.getSourceNode() as Node
      const target = edge.getTargetNode() as Node
      source.addChild(target)
    })
  }, [])

  const reconcileNodeData = useCallback(
    (data: NodeData[], nodes: Node[], edges: Edge[], parentNode?: Node) => {
      if (!data.length) {
        return
      }
      data.forEach((item) => {
        const { x = 0, y = 0, width = 0, height = 0 } = parentNode?.getBBox() || {}
        const pos = { x, y }
        if (dir === 'LR' || dir === 'RL') {
          pos.x = !width ? 0 : x + width + 100
        } else {
          pos.y = !height ? 0 : y + height + 100
        }
        const node = createNode({
          ...item,
          ...pos,
        }) as Node
        nodes.push(node)
        if (item.children.length) {
          item.children.forEach((child) => {
            const edge = createEdge(item.id, child.id) as Edge
            edges.push(edge)
          })
          reconcileNodeData(item.children, nodes, edges, node)
        }
      })
    },
    [dir],
  )

  useEffect(() => {
    if (!graph.current) {
      return
    }
    console.log(cellsData, nodeData)
    graph.current.unfreeze()
    if (!nodeData.length) {
      const node = createNode({ id: '-1', width: 100, height: 100 }) as Node
      graph.current.resetCells([node])
    } else {
      const nodes: Node[] = []
      let edges: Edge[] = []
      reconcileNodeData(nodeData, nodes, edges)
      if (cellsData?.nodes?.length) {
        nodes.forEach((node) => {
          const { x, y } = cellsData.nodes.find((item) => item.id === node.id) || node.getPosition()
          node.setPosition(x, y)
        })
      }
      if (cellsData?.edges?.length) {
        edges = cellsData.edges
          .map((edge) => createEdge(edge.source, edge.target, edge.vertices) as Edge)
          .filter((edge) => {
            return (
              nodes.find(({ id }) => id === edge.getSourceCellId()) &&
              nodes.find(({ id }) => id === edge.getTargetCellId())
            )
          })
      }
      graph.current.resetCells([...nodes, ...edges])
      connectParent(edges)
      // layout()
    }
    graph.current.centerContent()
    graph.current.freeze()
  }, [cellsData, connectParent, layout, nodeData, reconcileNodeData])

  useEffect(() => {
    if (!graph.current) {
      return
    }
    graph.current.on('cell:mouseenter', ({ cell }) => {
      if (cell.isEdge()) {
        cell.addTools(['vertices', 'segments'])
      }
    })

    graph.current.on('cell:mouseleave', ({ cell }) => {
      cell.removeTools()
    })

    return () => {
      graph.current?.off()
    }
  }, [])

  const handleSave = useCallback(async () => {
    if (!graph.current) {
      return
    }
    const nodes: { id: string; x: number; y: number }[] = []
    const edges: { source: string; target: string; vertices: { x: number; y: number }[] }[] = []
    graph.current.getCells().forEach((item) => {
      if (item.isNode()) {
        nodes.push({
          id: item.id,
          ...item.getPosition(),
        })
      } else if (item.isEdge()) {
        edges.push({
          source: item.getSourceCellId(),
          target: item.getTargetCellId(),
          vertices: item.getVertices(),
        })
      }
    })
    await onSave?.(JSON.stringify({ nodes, edges }))
    setIsEdit(false)
    graph.current.getNodes().forEach((node) => {
      node.setData({
        ...node.getData(),
        isEdit: false,
      })
    })
  }, [onSave])

  const handleEdit = () => {
    if (!graph.current) {
      return
    }
    setIsEdit(true)
    graph.current.getNodes().forEach((node) => {
      node.setData({
        ...node.getData(),
        isEdit: true,
      })
    })
  }

  useEffect(() => {
    if (isEdit) {
      graph.current?.unfreeze()
    } else {
      graph.current?.freeze()
    }
    getCanvasStatus?.(isEdit)
  }, [isEdit, getCanvasStatus])

  const [isPrompt, setIsPrompt] = useState(true)
  const routerLeaveHook = useCallback(
    (location: Location) => {
      if (!isEdit) {
        return true
      }
      Modal.confirm({
        title: '您当前有画布操作未保存，请先保存！',
        okText: '好的',
        onOk: async () => {
          // 保存
          await handleSave()
          setIsPrompt(false)
          // 关闭并放行
          setTimeout(() => {
            navigate(location.pathname)
          }, 500)
        },
        onCancel: () => {
          // 恢复
        },
      })
      return false
    },
    [handleSave, isEdit, navigate],
  )

  useImperativeHandle(ref, () => ({
    layout,
    addNode,
    addEdge,
    removeNode,
    handleEdit,
  }))

  return (
    <div className={styles.canvas} id="canvas">
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <div ref={miniMapRef} className={styles['mini-map']} />
      {canEdit && (
        <FuncButton
          code={['edit']}
          render={{
            edit: (
              <div className={styles.save}>
                {!isEdit ? (
                  <Button type="primary" icon="edit" onClick={handleEdit}>
                    编辑
                  </Button>
                ) : (
                  <Button
                    type="primary"
                    icon="submit"
                    onClick={handleSave}
                    loading={confirmLoading}
                  >
                    保存
                  </Button>
                )}
              </div>
            ),
          }}
        />
      )}
      {/* @ts-ignore */}
      <Prompt when={isPrompt} message={routerLeaveHook} />
    </div>
  )
}
export default React.forwardRef(Canvas)
