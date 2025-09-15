/*
 * @Author: linqibin
 * @Date: 2024-01-08 15:03:55
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-11 18:18:34
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Modal, NewTitle, Select, Prompt } from '@/components'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import LayoutWithCard from '@/layouts/withCard'
import { Row, message } from 'antd'
import Addon from './addon'
import type { INodeExtra, IRef } from './canvas'
import Canvas from './canvas'
import DeviceDetail from './detail'
import Tool from './tool'
import type { Node } from '@antv/x6'
import styles from './index.module.less'
import { compareArrays } from '@/utils/array'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
const RegisterPT: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useFetchProjectOptionsApi, useFetchFloorTreeApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const navigate = useNavigate()
  const [projectId, setProjectId] = useState<number>()
  const [areaCode, setAreaCode] = useState<string>()
  const [buildId, setBuildId] = useState<number>()
  const [floorId, setFloorId] = useState<number>()
  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)
  // const [finished, setFinished] = useState(true)
  const bindedPoints = useRef<typeof emapPoints>([])
  const { useProjectAreaList } = useApi('ProjectArea')
  const { getProjectAreaList, projectAreaOptions } = useProjectAreaList()
  useEffect(() => {
    if (projectOptions?.length) {
      const pid = projectOptions[0].value
      setProjectId(pid)
    }
  }, [projectOptions])
  useEffect(() => {
    if (projectId) {
      getProjectAreaList({
        projectId,
      })
    }
  }, [getProjectAreaList, projectId])
  const { buildingTree, buildingOptions, fetchFloorTreeOptions, setBuildingOptions } =
    useFetchFloorTreeApi()
  useEffect(() => {
    if (projectId && areaCode) {
      fetchFloorTreeOptions({
        projectId,
        areaCode,
      })
    }
  }, [areaCode, fetchFloorTreeOptions, projectId])
  const { useElectronicMapApi, useEmapPointsApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap } = useElectronicMapApi()
  const { emapPointRegistration, getEmapPointList, emapPoints, confirmLoading } = useEmapPointsApi()
  const type = useMemo(() => {
    if (projectId && areaCode && buildId && floorId) {
      return 3
    } else if (projectId && areaCode) {
      return 2
    } else if (projectId) {
      return 1
    }
  }, [areaCode, buildId, floorId, projectId])
  useEffect(() => {
    if (!projectId || !type) {
      return
    }
    if (buildId && !floorId) {
      return
    }
    getElectronicMap({
      projectId,
      areaCode,
      buildId,
      floorId,
      type,
    })
  }, [areaCode, buildId, floorId, getElectronicMap, projectId, type])
  useEffect(() => {
    if (emap?.id) {
      getEmapPointList({
        eMapId: emap.id,
      })
    }
  }, [emap, getEmapPointList])
  const floorOptions = useMemo(() => {
    const ary: any = []
    const buildValue: any = buildingTree.find((item: any) => item?.buildingId === buildId)
    console.log(buildValue)
    if (buildValue?.children) {
      buildValue?.children?.map((item: { floorName: any; floorId: any }) => {
        ary.push({
          label: item.floorName,
          value: item.floorId,
        })
      })
    }
    return ary
  }, [buildingTree, buildId])
  const resetFields = (fields: string[]) => {
    fields.forEach((key) => {
      if (key === 'areaCode') {
        setAreaCode(undefined)
      } else if (key === 'buildId') {
        setBuildId(undefined)
      } else if (key === 'floorId') {
        setFloorId(undefined)
      }
    })
  }
  const canvas = useRef<IRef>()
  const onSave = useCallback(async () => {
    if (!canvas.current?.graph || !emap || !projectId) {
      return
    }
    const nodes = canvas.current.graph.getNodes()
    const rootNode = nodes.find((node) => node.id === 'drawing') as Node
    const { x: rx, y: ry } = rootNode.getPosition()
    const nodeData = nodes
      .filter((node) => node.id !== 'drawing')
      .map((node) => {
        const { x, y } = node.getPosition()
        const data = node.getData()
        return {
          emapId: emap.id,
          deviceId: data.key as number,
          projectId,
          areaCode,
          buildingId: buildId,
          floorId,
          point: JSON.stringify({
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
    await emapPointRegistration(nodeData, () => {
      message.success(t('$已保存$'))
      bindedPoints.current = nodeData.map((item) => JSON.parse(item.point))
      // setFinished(true)
    })
  }, [areaCode, buildId, emap, emapPointRegistration, floorId, projectId, t])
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
        okText: t('$好的$'),
        onOk: async () => {
          // 保存
          await onSave()
          resolve(true)
        },
        onCancel: () => {
          // resolve(false)
        },
      })
    })
  }, [getFinishedStatus, modal, onSave, t])
  const onChangeProject = (v: number) => {
    handleConfirm().then(() => {
      setProjectId(v)
      resetFields(['areaCode', 'buildId', 'floorId'])
      setBuildingOptions([])
    })
  }
  const onChangeArea = (v: string) => {
    handleConfirm().then(() => {
      setAreaCode(v)
      resetFields(['buildId', 'floorId'])
    })
  }
  const onChangeBuilding = (v: number) => {
    setBuildId(v)
    resetFields(['floorId'])
  }
  const onChangeFloor = (v: number) => {
    handleConfirm().then(() => {
      setFloorId(v)
    })
  }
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
    bindedPoints.current = emapPoints
    if (!emapPoints?.length || !canvas.current?.graph) {
      return
    }
    const nodes = emapPoints.map((item) => {
      return canvas.current?.createNode?.({
        id: item.id,
        x: item.x,
        y: item.y,
        data: {
          name: item.name,
          key: item.key,
          categoryId: item.categoryId,
          subCategoryId: item.subCategoryId,
          deviceTypeCode: item.deviceTypeCode,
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
  }, [emapPoints])
  const [showDetail, setShowDetail] = useState(false)
  const [deviceId, setDeviceId] = useState<number>()
  const onView = useCallback((data: INodeExtra) => {
    console.log(data)
    setShowDetail(true)
    setDeviceId(+data.key)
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
  const [activeMap, setActiveMap] = useState<Set<string>>(new Set())
  useEffect(() => {
    // console.log(activeMap)
    const nodes = canvas.current?.graph?.getNodes().filter((node) => node.id !== 'drawing')
    // console.log(nodes)
    if (!nodes?.length) {
      return
    }
    nodes.forEach((node) => {
      const nodeData = node.getData()
      if (!nodeData) {
        return
      }
      if (activeMap.has(nodeData.subCategoryId)) {
        node.show()
      } else {
        node.hide()
      }
    })
  }, [activeMap])
  return (
    <LayoutWithCard
      content={<div className={styles.content} />}
      card={
        <div className={styles.top}>
          <NewTitle
            renderOperate={
              <Form layoutMode="inline">
                <Form.Item>
                  <Select
                    options={projectOptions}
                    allowClear={false}
                    value={projectId}
                    onChange={onChangeProject}
                    style={{
                      width: 200,
                    }}
                    placeholder={t('$选择项目$')}
                  />
                </Form.Item>
                <Form.Item>
                  <Select
                    value={areaCode}
                    onChange={onChangeArea}
                    options={projectAreaOptions}
                    allowClear
                    style={{
                      width: 200,
                    }}
                    placeholder={t('$选择区域$')}
                  />
                </Form.Item>
                <Form.Item>
                  <Select
                    value={buildId}
                    onChange={onChangeBuilding}
                    options={buildingOptions}
                    allowClear
                    style={{
                      width: 200,
                    }}
                    placeholder={t('$选择楼栋$')}
                  />
                </Form.Item>
                <Form.Item>
                  <Select
                    value={floorId}
                    onChange={onChangeFloor}
                    options={floorOptions}
                    allowClear
                    style={{
                      width: 200,
                    }}
                    placeholder={t('$选择楼层$')}
                  />
                </Form.Item>
                {/* <Form.Item>
                  <ButtonSeries>
                    <Button type="primary" onClick={onSearch}>
                      查询
                    </Button>
                    <Button onClick={onReset}>重置</Button>
                  </ButtonSeries>
                 </Form.Item> */}
              </Form>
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
        <Addon
          graph={canvas.current?.graph as any}
          projectId={projectId}
          areaCode={areaCode}
          buildId={buildId}
          floorId={floorId}
        />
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
            onSelect={setActiveMap}
            showOpt={true}
          />
        )}
      </div>
      <DeviceDetail
        id={deviceId}
        eMapId={emap?.id}
        visible={showDetail}
        onCancel={() => setShowDetail(false)}
      />
      {/* @ts-ignore */}
      <Prompt when={isPrompt} message={routerLeaveHook} />
      {contextHolder}
    </LayoutWithCard>
  )
}
export default RegisterPT
