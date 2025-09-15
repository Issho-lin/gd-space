/*
 * @Author: linqibin
 * @Date: 2024-01-08 15:03:55
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-16 08:59:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, NewTitle, Prompt } from '@/components'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useRef, useState } from 'react'
import LayoutWithCard from '@/layouts/withCard'
import { Row, TreeSelect, message } from 'antd'
import Addon from './addon'
import type { INodeExtra, IRef } from './canvas'
import Canvas from './canvas'
import Tool from './tool'
import type { Node } from '@antv/x6'
import styles from './index.module.less'
import { compareArrays } from '@/utils/array'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { OrgTreeType } from '@/hooks/useApi/setting/platform/electronicMap'
import Detail from './detail'

const RegisterSpace: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useFetchOrgTreeApi } = useApi('Common')
  const { fetchOrgTree, orgTree } = useFetchOrgTreeApi()

  useEffect(() => {
    fetchOrgTree()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const navigate = useNavigate()
  const [orgId, setOrgId] = useState<number>()
  // const [orgType, setOrgType] = useState<string>()

  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)
  // const [finished, setFinished] = useState(true)
  const bindedPoints = useRef<typeof spacePoints>([])
  const [allOrgProj, setAllOrgProj] = useState<OrgTreeType[]>([])

  useEffect(() => {
    if (orgTree.length) {
      setOrgId(orgTree[0].value)
      // setOrgType(orgTree[0].orgType)
    }
  }, [orgTree])

  const onChangeOrg = (v: number) => {
    // console.log(v, extra)
    setOrgId(v)
    // setOrgType(extra.triggerNode.props.orgType)
  }

  const { useElectronicMapApi, useSpaceSignApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap } = useElectronicMapApi()
  const { getRegisterSpcePoints, spacePoints, registerOrgProjSpace, confirmLoading } =
    useSpaceSignApi()

  useEffect(() => {
    if (!orgId) {
      return
    }
    getElectronicMap({
      projectId: orgId,
      type: 4,
    })
  }, [getElectronicMap, orgId])

  useEffect(() => {
    if (emap?.id) {
      getRegisterSpcePoints({
        eMapId: emap.id,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emap])

  const canvas = useRef<IRef>()
  const onSave = useCallback(async () => {
    if (!canvas.current?.graph || !emap || !orgId) {
      return
    }
    const nodes = canvas.current.graph.getNodes()
    const rootNode = nodes.find((node) => node.id === 'drawing') as Node
    const { x: rx, y: ry } = rootNode.getPosition()
    const nodeData = nodes
      .filter((node) => node.id !== 'drawing')
      .map((node) => {
        const { x, y } = node.getPosition()
        const data = node.getData() as INodeExtra
        console.log(data)
        return {
          parentId: data.parentId,
          dataId: data.dataId,
          dataName: data.dataName,
          dataType: data.dataType,
          dataPoint: JSON.stringify({
            id: node.id,
            x: x - rx,
            y: y - ry,
            ...data,
          }),
        }
      })
    console.log(nodeData)
    if (!nodeData.length) {
      return
    }
    const code = await registerOrgProjSpace({
      emapId: emap.id,
      saveOrgProj: nodeData,
      allOrgProj: allOrgProj.map((item) => ({
        parentId: item.parentId,
        dataId: item.dataId,
        dataType: item.dataType,
      })),
    })
    if (code === 200) {
      message.success(t('$已保存$'))
      bindedPoints.current = nodeData.map((item) => JSON.parse(item.dataPoint))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allOrgProj, emap, orgId, t])

  const getFinishedStatus = useCallback(() => {
    if (!canvas.current?.graph) {
      return true
    }
    const allNodes = canvas.current.graph.getNodes()
    const nodes = allNodes.filter((node) => node.id !== 'drawing')
    const rootNode = allNodes.find((node) => node.id === 'drawing')
    if (!nodes.length || !rootNode) {
      return true
    }
    const { x: rx, y: ry } = rootNode.getPosition()
    const curPoints = nodes.map((node) => {
      const { key } = node.getData()
      const { x, y } = node.getPosition()
      return {
        key,
        x: x - rx,
        y: y - ry,
      }
    })
    const prevPoints = bindedPoints.current?.map((item) => {
      return {
        key: item.key,
        x: item.x,
        y: item.y,
      }
    })
    console.log(curPoints, prevPoints)
    return !compareArrays(curPoints, prevPoints)
  }, [])
  const [modal, contextHolder] = Modal.useModal()
  const handleConfirm = useCallback(() => {
    return new Promise((resolve) => {
      if (getFinishedStatus()) {
        resolve(true)
        return
      }
      modal.confirm({
        title: t('$您有新的操作未保存，请先保存！$'),
        centered: true,
        okText: t('$保存$'),
        cancelText: '不保存',
        onOk: async () => {
          // 保存
          await onSave()
          resolve(true)
        },
        onCancel: () => {
          // resolve(false)
          resolve(true)
        },
      })
    })
  }, [getFinishedStatus, modal, onSave, t])

  const [zoom, setZoom] = useState<number>(1)
  const onZoom = useCallback((zoomType: number) => {
    console.log(canvas.current)
    if (!canvas.current?.graph) {
      return
    }
    if (zoomType === 1) {
      canvas.current.graph.zoom(0.05)
    } else {
      canvas.current.graph.zoom(-0.05)
    }
    setZoom(canvas.current.graph.zoom())
  }, [])
  const onCanMove = () => {
    const nodes = canvas.current?.graph?.getNodes()
    const rootNode = nodes?.find((item) => item.id === 'drawing')
    const canMove = rootNode?.prop('movable')
    rootNode?.prop('movable', !canMove)
  }
  const onHistory = useCallback((v: { canRedo: boolean; canUndo: boolean; nodes: any }) => {
    setCanUndo(v.canUndo)
    setCanRedo(v.canRedo)
    // setFinished(!v.canUndo)
  }, [])
  const onUndo = () => {
    if (!canUndo) {
      return
    }
    canvas.current?.graph?.history.undo()
  }
  const onRedo = () => {
    if (!canRedo) {
      return
    }
    canvas.current?.graph?.history.redo()
  }
  const [isPrompt, setIsPrompt] = useState(true)
  const routerLeaveHook = useCallback(
    (location: Location) => {
      if (getFinishedStatus()) {
        return true
      }
      handleConfirm().then(() => {
        setIsPrompt(false)
        // 关闭并放行
        setTimeout(() => {
          navigate(location.pathname)
        }, 500)
      })
      return false
    },
    [getFinishedStatus, handleConfirm, navigate],
  )
  useEffect(() => {
    bindedPoints.current = spacePoints
    if (!spacePoints?.length || !canvas.current?.graph) {
      return
    }
    const nodes = spacePoints.map((item) => {
      return canvas.current?.createNode?.({
        id: item.id,
        x: item.x,
        y: item.y,
        data: {
          dataName: item.dataName,
          dataId: item.dataId,
          parentId: item.parentId,
          dataType: item.dataType,
          binded: true,
        },
      })
    }) as Node[]
    setTimeout(() => {
      const rootNode = canvas.current?.graph?.getCellById('drawing')
      console.log(rootNode)
      if (!rootNode) {
        return
      }
      nodes.forEach((node) => {
        // console.log(rootNode, node)
        rootNode.addChild(node)
      })
      // canvas.current?.graph?.resetCells([rootNode, ...nodes])
      canvas.current?.graph?.addNodes([...nodes])
    }, 500)
  }, [spacePoints])

  const [showDetail, setShowDetail] = useState(false)
  const [dataId, setDataId] = useState<string>()
  const [dataType, setDataType] = useState<string>()
  // const [deviceId, setDeviceId] = useState<number>()
  const onView = useCallback((data: INodeExtra) => {
    console.log(data)
    setShowDetail(true)
    setDataId(data.dataId)
    setDataType(data.dataType)
  }, [])
  const onDelete = useCallback(
    (nid: string) => {
      modal.confirm({
        title: t('$确认删除点位？$'),
        centered: true,
        onOk: () => {
          canvas.current?.graph?.removeNode(nid)
        },
      })
    },
    [modal, t],
  )

  return (
    <LayoutWithCard
      content={<div className={styles.content} />}
      card={
        <div className={styles.top}>
          <NewTitle
            renderOperate={
              <TreeSelect
                treeData={orgTree}
                allowClear={false}
                value={orgId}
                onChange={onChangeOrg}
                style={{
                  width: 280,
                }}
                placeholder={t('$选择机构$')}
                treeDefaultExpandAll={orgTree.length > 0}
              />
            }
          >
            <Row>
              <Button type="primary" onClick={onSave} loading={confirmLoading}>
                {t('$保存$')}
              </Button>
            </Row>
          </NewTitle>
        </div>
      }
    >
      <div className={styles.left}>
        <Addon graph={canvas.current?.graph as any} orgId={orgId} getOrgProjList={setAllOrgProj} />
      </div>
      <div className={styles.right}>
        <Canvas
          ref={canvas as any}
          imageUrl={emap?.imgPath ? emap.baseUrl + emap.imgPath : ''}
          onHistory={onHistory}
          onView={onView}
          onDelete={onDelete}
        />
        {!!emap?.imgPath && (
          <Tool
            onZoom={onZoom}
            zoom={zoom}
            canUndo={canUndo}
            onUndo={onUndo}
            canRedo={canRedo}
            onRedo={onRedo}
            onCanMove={onCanMove}
            showOpt={true}
          />
        )}
      </div>
      <Detail
        visible={showDetail}
        onCancel={() => setShowDetail(false)}
        dataId={dataId}
        dataType={dataType}
      />
      {/* @ts-ignore */}
      <Prompt when={isPrompt} message={routerLeaveHook} />
      {contextHolder}
    </LayoutWithCard>
  )
}
export default RegisterSpace
