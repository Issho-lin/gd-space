/*
 * @Author: linqibin
 * @Date: 2023-03-02 11:06:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-04 14:38:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import SystemList from './list'
import type { IRef } from './canvas'
import Canvas from './canvas'
// import type { IRouteComponentProps } from 'umi'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useApi } from '@/hooks'
import Edit from './edit'
import { Empty, Form, Loading, Modal, SubTitle } from '@/components'
import type { Node } from '@antv/x6'
import type { SystemTreeType } from '@/api/building/monitor'
import styles from './index.module.less'
import { useParams } from 'react-router-dom'

export interface NodeData {
  id: string
  text: string
  data: SystemTreeType
  children: NodeData[]
}

function reconcile(data: SystemTreeType[]): NodeData[] {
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
  const params = useParams<{ subCategoryId: string }>()

  const {
    Monitor: { useSystemDeviceTreeApi, useSystemCanvasApi },
  } = useApi('Buildings')
  const {
    fetchSystemTree,
    sysDevTree,
    loading,
    dispatchEditSysDevice,
    dispatchAddSysDevice,
    dispatchDelSysDevice,
  } = useSystemDeviceTreeApi()

  const { dispatchSaveDot, loading: confirmLoading } = useSystemCanvasApi()

  const [projectId, setProjectId] = useState<number>()
  const [visible, setVisible] = useState(false)
  const [groupId, setGroupId] = useState<number>()
  const [groupName, setGroupName] = useState<string>()
  const [curNode, setCurNode] = useState<Node>()
  const [operate, setOperate] = useState<'add' | 'edit'>('add')
  const [addNodeRelation, setAddNodeReleation] = useState<string>()
  const [cellsData, setCellsData] = useState<ICellData>()
  const [isEdit, setIsEdit] = useState(false)
  const [canEdit, setCanEdit] = useState(false)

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
    const { devId, devName, deviceCode, deviceName, ibmsDeviceDataReals, showProductImage } =
      node.getData() as SystemTreeType
    form.setFieldsValue({
      devId,
      devName,
      deviceCode,
      deviceName,
      showProductImage,
      ids: ibmsDeviceDataReals?.map((item) => item.id),
    })
  }

  const [modal, contextHolder] = Modal.useModal()

  const onDelete = (node: Node) => {
    const { deviceName } = node.getData() as SystemTreeType
    modal.confirm({
      title: `确认删除${deviceName}？`,
      centered: true,
      onOk: async () => {
        return await dispatchDelSysDevice(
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
    if (!curNode || !groupId) {
      return
    }
    let parentId = curNode.id
    let parentNode = curNode

    if (addNodeRelation === 'addSibling') {
      parentNode = curNode.getParent() as typeof curNode
      parentId = parentNode.id
    }

    const res = await dispatchAddSysDevice.runAsync({
      ...values,
      parentId: curNode.id === '-1' ? null : parentId,
      groupId,
      ids: values.ids.join(','),
    })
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
    if (!curNode || !groupId) {
      return
    }
    const res = await dispatchEditSysDevice.runAsync({
      ...values,
      id: curNode.id,
      groupId,
      ids: values.ids.join(','),
    })
    if (!res) {
      return
    }
    setVisible(false)
    const { showProductImage } = curNode.getData() as SystemTreeType
    curNode.setData(
      {
        ...res,
        isEdit: true,
        showProductImage,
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
    if (!groupId) {
      return
    }
    fetchSystemTree({ groupId })
  }, [fetchSystemTree, groupId])

  const nodeData = useMemo(() => {
    return reconcile(sysDevTree)
  }, [sysDevTree])

  const onSave = async (data: string) => {
    console.log(data)
    if (!groupId) {
      return
    }
    await dispatchSaveDot(
      {
        id: groupId,
        position: data,
      },
      () => {
        list.current.refresh?.()
      },
    )
  }

  const onGroupChange = useCallback((id?: number, name?: string, data?: string) => {
    setGroupId(id)
    setGroupName(name)
    console.log(name, id)

    if (data) {
      setCellsData(JSON.parse(data))
    }
  }, [])

  useEffect(() => {
    setCanEdit(!!nodeData.length)
  }, [nodeData.length])

  return (
    <MainWithFixedLeft
      tree={
        <SystemList
          subCategoryId={params.subCategoryId as string}
          onProject={setProjectId}
          onChange={onGroupChange}
          ref={list}
          isEdit={isEdit}
        />
      }
      contentStyle={{ padding: 0 }}
      treeContainerStyle={{ paddingLeft: 10, paddingRight: 10, paddingTop: 20, width: 220 }}
    >
      <div className={styles.box}>
        <div className={styles.title}>
          <SubTitle>{groupName || '设备监测'}</SubTitle>
        </div>
        {!!groupId ? (
          <Canvas
            ref={graph}
            dir={dir}
            onAdd={onAdd}
            onEdit={onEdit}
            onDelete={onDelete}
            onSave={onSave}
            nodeData={nodeData}
            cellsData={cellsData}
            getCanvasStatus={setIsEdit}
            canEdit={canEdit}
            confirmLoading={confirmLoading}
          />
        ) : (
          <div className={styles.desc}>
            {/* <img src={requireImage('@/assets/img/common/empty.png')} alt="" />
            请先添加系统监测分组 */}
            <Empty description="请先添加系统监测分组" height={140} />
          </div>
        )}
      </div>
      <Loading show={loading} />
      <Edit
        operate={operate}
        visible={visible}
        onCancel={() => setVisible(false)}
        form={form}
        projectId={projectId}
        subCategoryId={params.subCategoryId as string}
        onFinish={onFinish}
        confirmLoading={dispatchAddSysDevice.loading || dispatchEditSysDevice.loading}
      />
      {contextHolder}
    </MainWithFixedLeft>
  )
}
export default SystemMonitor
