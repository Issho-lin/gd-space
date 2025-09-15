/*
 * @Author: linqibin
 * @Date: 2023-03-02 11:06:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 11:29:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import MainWithFixedLeft from '@/layouts/withFixedLeft'
// import SystemList from './list'
import AreaTree from './tree'
import type { IRef } from './canvas'
import Canvas from './canvas'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useApi } from '@/hooks'
import Edit from './edit'
import { Empty, Form, Loading, Modal, SubTitle } from '@/components'
import type { Node } from '@antv/x6'
import styles from './index.module.less'
import type { ResCanvasDevice } from '@/api/lighting/system'

export interface NodeData {
  id: string
  text: string
  data: ResCanvasDevice
  children: NodeData[]
}

function reconcile(data: ResCanvasDevice[]): NodeData[] {
  if (!data) {
    return []
  }
  return data.map((item) => ({
    id: item.id,
    text: item.deviceName,
    data: item,
    children: reconcile(item.children),
  }))
}

export interface ICellData {
  nodes: {
    id: string
    x: number
    y: number
  }[]
  edges: {
    source: string
    target: string
    vertices: {
      x: number
      y: number
    }[]
  }[]
}

export enum DIR {
  'LR',
  'RL',
  'TB',
  'BT',
}

const dir = 'TB' as keyof typeof DIR

const SystemMonitor: React.FC = () => {
  const {
    LightingSystem: { useLightingSystemCanvasApi },
  } = useApi('Lighting')
  const {
    fetchCanvasDevice,
    canvasDevice,
    loading,
    addCanvasDevice,
    editCanvasDevice,
    deleteCanvasDevice,
    saveCanvasDevice,
  } = useLightingSystemCanvasApi()

  const [visible, setVisible] = useState(false)
  const [areaId, setAreaId] = useState<number>()
  const [areaName, setAreaName] = useState<string>()
  const [curNode, setCurNode] = useState<Node>()
  const [operate, setOperate] = useState<'add' | 'edit'>('add')
  const [addNodeRelation, setAddNodeReleation] = useState<string>()
  const [cellsData, setCellsData] = useState<ICellData>()
  const [canEdit, setCanEdit] = useState(false)
  const [isEdit, setIsEdit] = useState(false)

  const graph = useRef<IRef>({})
  const list = useRef<any>({})

  const [form] = Form.useForm()

  const onAdd = (node: Node, type: string) => {
    setOperate('add')
    setVisible(true)
    setCurNode(node)
    setAddNodeReleation(type)
  }

  const onEdit = (node: Node) => {
    setOperate('edit')
    setVisible(true)
    setCurNode(node)
    const { deviceId, deviceName, effLightDeviceDataReals, productId } =
      node.getData() as ResCanvasDevice
    form.setFieldsValue({
      deviceId,
      deviceName,
      ids: effLightDeviceDataReals?.map((item) => `${productId}_${item.deviceId}_${item.property}`),
    })
  }

  const onDelete = (node: Node) => {
    const { deviceName } = node.getData() as ResCanvasDevice
    Modal.confirm({
      title: `确认删除${deviceName}？`,
      onOk: () => {
        deleteCanvasDevice(
          {
            id: node.id,
          },
          () => {
            if (!node.hasParent()) {
              graph.current.addNode?.({ id: '-1', width: 100, height: 100 })
              // setCanEdit(false)
            }
            graph.current.removeNode?.(node.id)
            graph.current.layout?.()
          },
        )
      },
    })
  }

  const onAddSubmit = async (values: any) => {
    console.log(values)

    if (!curNode || !areaId) {
      return
    }
    let parentId = curNode.id
    let parentNode = curNode

    if (addNodeRelation === 'addSibling') {
      parentNode = curNode.getParent() as typeof curNode
      parentId = parentNode.id
    }
    const res = (await addCanvasDevice.runAsync({
      ...values,
      areaId,
      parentId: curNode.id === '-1' ? null : parentId,
    })) as any
    console.log(res)

    if (!res || !graph.current) {
      return
    }
    setVisible(false)

    const { x, y, width, height } = parentNode.getBBox()
    const pos = { x, y }
    if (curNode.id !== '-1') {
      if (dir === 'LR' || dir === 'RL') {
        pos.x = x + width + 50
      } else {
        pos.y = y + height + 50
      }
    }
    const newNode = graph.current.addNode?.({
      id: res.id,
      ...pos,
      data: {
        ...res,
        isEdit: true,
      },
    })
    // 如果是通过虚拟节点添加了根节点，先删除虚拟节点，再自动把画布状态改为编辑中
    if (curNode.id === '-1') {
      graph.current.removeNode?.(curNode.id)
      graph.current.handleEdit?.()
      setCanEdit(true)
      return
    }
    if (!newNode) {
      return
    }
    parentNode.addChild(newNode)
    graph.current.addEdge?.(parentId, res.id)
    graph.current.layout?.()
  }

  const onEditSubmit = async (values: any) => {
    if (!curNode || !areaId) {
      return
    }
    const res = (await editCanvasDevice.runAsync({
      ...values,
      id: curNode.id,
      areaId,
    })) as any

    if (!res) {
      return
    }
    setVisible(false)
    curNode.setData(
      {
        ...res,
        isEdit: true,
      },
      { overwrite: true },
    )
    // curNode.setAttrs({ label: { text: res.deviceName } })
  }

  const onFinish = (values: any) => {
    console.log(values)
    if (operate === 'add') {
      onAddSubmit(values)
    } else {
      onEditSubmit(values)
    }
  }

  useEffect(() => {
    if (!areaId) {
      return
    }
    fetchCanvasDevice({ areaId })
  }, [areaId, fetchCanvasDevice])

  const nodeData = useMemo(() => {
    return reconcile(canvasDevice)
  }, [canvasDevice])

  const onSave = async (data: string) => {
    console.log(data)
    if (!areaId) {
      return
    }
    await saveCanvasDevice.runAsync(
      {
        id: areaId,
        position: data,
      },
      () => {
        list.current.refresh?.()
      },
    )
  }

  const onGroupChange = useCallback(({ key, title, position }) => {
    console.log(key, title)
    setAreaId(key)
    setAreaName(title)

    if (position) {
      setCellsData(JSON.parse(position))
    }
  }, [])

  useEffect(() => {
    setCanEdit(!!nodeData.length)
  }, [nodeData.length])

  return (
    <MainWithFixedLeft
      tree={<AreaTree onSelect={onGroupChange} isEdit={isEdit} ref={list} />}
      contentStyle={{ padding: 0 }}
      treeContainerStyle={{ paddingLeft: 20, paddingRight: 10, paddingTop: 20, width: 180 }}
    >
      <div className={styles.box}>
        <div className={styles.title}>
          <SubTitle>{areaName || '设备监测'}</SubTitle>
        </div>
        {!!areaId ? (
          <Canvas
            ref={graph}
            dir={dir}
            onAdd={onAdd}
            onEdit={onEdit}
            onDelete={onDelete}
            onSave={onSave}
            nodeData={nodeData}
            cellsData={cellsData}
            canEdit={canEdit}
            getCanvasStatus={setIsEdit}
            confirmLoading={saveCanvasDevice.loading}
          />
        ) : (
          <div className={styles.desc}>
            {/* <img src={requireImage('@/assets/img/common/empty.png')} alt="" />
            请先添加系统监测分组 */}
            <Empty description="请先添加系统监测分组" height={140} />
          </div>
        )}
        <Loading show={loading} />
      </div>
      <Edit
        operate={operate}
        visible={visible}
        onCancel={() => setVisible(false)}
        form={form}
        onFinish={onFinish}
        areaId={areaId}
        confirmLoading={addCanvasDevice.loading || editCanvasDevice.loading}
      />
    </MainWithFixedLeft>
  )
}
export default SystemMonitor
