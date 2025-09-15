/*
 * @Author: linqibin
 * @Date: 2024-07-31 16:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-07 11:42:23
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Canvas, { type IRef } from '@/pages/setting/platform/electronicMap/check/canvas'
import { useApi } from '@hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Node } from '@antv/x6'
import DeviceDetail from '@/pages/setting/platform/electronicMap/register/detail'
import AlarmModal from '@/pages/setting/platform/electronicMap/check/alarm'

interface IProps {
  projectId?: number
  areaCode?: string
  buildId?: number
  floorId?: number
  strDeviceId?: string
}

const Emap: React.FC<IProps> = ({ projectId, areaCode, buildId, floorId, strDeviceId }) => {
  const canvas = useRef<IRef>()

  const { useElectronicMapApi, useEmapPointsApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap } = useElectronicMapApi()
  const { getEmapPointList, emapPoints: pointData } = useEmapPointsApi()

  const emapPoints = useMemo(() => {
    if (!pointData?.length) {
      return []
    }
    if (strDeviceId) {
      return pointData.filter((item) => item.strDeviceId === strDeviceId)
    }
    return pointData
  }, [strDeviceId, pointData])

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
    getElectronicMap({ projectId, areaCode, buildId, floorId, type })
  }, [areaCode, buildId, floorId, getElectronicMap, projectId, type])

  useEffect(() => {
    if (emap?.id) {
      getEmapPointList({ eMapId: emap.id })
    }
  }, [emap, getEmapPointList])

  useEffect(() => {
    console.log(emapPoints, canvas.current?.graph)
    if (!emapPoints?.length || !canvas.current?.graph) {
      return
    }
    const nodes = emapPoints.map((item) => {
      return canvas.current?.createNode?.({
        id: item.id,
        x: item.x,
        y: item.y,
        movable: false,
        data: {
          icon: item.icon,
          name: item.name,
          key: item.key,
          categoryId: item.categoryId,
          subCategoryId: item.subCategoryId,
          deviceTypeCode: item.deviceTypeCode,
          isAlarm: item.isAlarm,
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
      console.log(nodes)
      nodes.forEach((node) => {
        rootNode.addChild(node)
      })
      // canvas.current?.graph?.resetCells([rootNode, ...nodes])
      canvas.current?.graph?.addNodes([...nodes])
      canvas.current?.graph?.centerContent()
    }, 500)
  }, [emapPoints])

  const [showDetail, setShowDetail] = useState(false)
  const [deviceId, setDeviceId] = useState<number>()
  const [showAlarm, setShowAlarm] = useState(false)

  const onNodeClick = useCallback((node: Node) => {
    const nodeData = node.getData()
    // node.updateData({ ...nodeData, isAlarm: true })
    console.log(nodeData)
    setDeviceId(nodeData.key)
    if (nodeData.subCategoryId === 'video_monitoring' && !nodeData.isAlarm) {
      return
    }
    if (nodeData.isAlarm) {
      setShowAlarm(true)
    } else {
      setShowDetail(true)
    }
  }, [])

  return (
    <>
      <Canvas
        ref={canvas as any}
        imageUrl={emap?.imgPath ? emap.baseUrl + emap.imgPath : ''}
        onNodeClick={onNodeClick}
      />
      <DeviceDetail
        visible={showDetail}
        onCancel={() => setShowDetail(false)}
        id={deviceId}
        eMapId={emap?.id}
      />
      <AlarmModal
        visible={showAlarm}
        onCancel={() => setShowAlarm(false)}
        id={deviceId}
        eMapId={emap?.id}
      />
    </>
  )
}
export default Emap
