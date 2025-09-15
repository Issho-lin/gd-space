import Layout from '@/layouts/withFixedLeft'
import { useApi, useLocation } from '@hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { IRef } from './canvas'
import Canvas from './canvas'
import Tool from '../register/tool'
import type { Node } from '@antv/x6'
import DeviceDetail from '../register/detail'
import AlarmModal from './alarm'
import FloorTree from './floor'
import DoorModal from './door'
import AirConditionerModal from './airConditioner'
import LightingModal from './lighting'
import Statis from './statis'
import { useResize } from './hooks'

const AIR_CONTROL_TYPE_CODES = new Set([
  'air_air_conditioning',
  'air_combination_conditioning',
  'air_hoisting_conditioning',
])

const AllElectronicMap: React.FC = () => {
  const { query } = useLocation()
  const [keyMap, setKeyMap] = useState<Map<number, string>>(new Map())

  const [projectId, setProjectId] = useState<number>()
  const [areaCode, setAreaCode] = useState<string>()
  const [buildId, setBuildId] = useState<number>()
  const [floorId, setFloorId] = useState<number>()

  useEffect(() => {
    console.log(query)
  }, [query])

  useEffect(() => {
    if (query.projectId) {
      setProjectId(+query.projectId)
    }
    if (query.areaCode) {
      setAreaCode(query.areaCode)
    }
    if (query.buildId) {
      setBuildId(+query.buildId)
    }
    if (query.floorId) {
      setFloorId(+query.floorId)
    }
  }, [query.areaCode, query.buildId, query.floorId, query.projectId])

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
  const { useElectronicMapApi, useEmapPointsApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap, setEmap } = useElectronicMapApi()
  const { getEmapPointList, emapPoints } = useEmapPointsApi()
  const onChangeProject = useCallback((v: number) => {
    setProjectId(v)
    resetFields(['areaCode', 'buildId', 'floorId'])
    setEmap(undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onChangeAreaOrFloor = useCallback((node) => {
    console.log(node)
    if (node.dataType === 'area') {
      setAreaCode(node.dataId)
      resetFields(['buildId', 'floorId'])
    } else if (node.dataType === 'floor') {
      setAreaCode(node.areaCode)
      setBuildId(node.buildingId)
      setFloorId(node.floorId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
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
  const canvas = useRef<IRef>()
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
          isOnline: item.isOnline,
          binded: true,
        },
      })
    }) as Node[]
    setTimeout(() => {
      const rootNode = canvas.current?.graph?.getCellById('drawing')
      // console.log(rootNode)
      if (!rootNode) {
        return
      }
      // console.log(nodes)
      nodes.forEach((node) => {
        rootNode.addChild(node)
        setKeyMap((pre) => {
          const { key } = node.getData() ?? {}
          pre.set(key, node.id)
          // console.log(pre)
          return new Map(pre)
        })
      })
      // canvas.current?.graph?.resetCells([rootNode, ...nodes])
      canvas.current?.graph?.addNodes([...nodes])
    }, 500)
  }, [emapPoints])
  const [showDetail, setShowDetail] = useState(false)
  const [deviceId, setDeviceId] = useState<number>()
  const [showAlarm, setShowAlarm] = useState(false)
  const [showDoor, setShowDoor] = useState(false)
  const [showAirCtrl, setShowAirCtrl] = useState(false)
  const [showLighting, setShowLighting] = useState(false)
  const onNodeClick = useCallback((node: Node) => {
    const nodeData = node.getData()
    // node.updateData({ ...nodeData, isAlarm: true })
    console.log(nodeData)
    setDeviceId(nodeData.key)
    if (nodeData.isAlarm) {
      setShowAlarm(true)
      return
    }
    if (nodeData.subCategoryId === 'video_monitoring') {
      return
    }
    if (nodeData.subCategoryId === 'face_recognition') {
      setShowDoor(true)
      return
    }
    if (nodeData.subCategoryId === 'illuminating_equipment') {
      setShowLighting(true)
      return
    }
    if (AIR_CONTROL_TYPE_CODES.has(nodeData.deviceTypeCode)) {
      setShowAirCtrl(true)
      return
    }
    setShowDetail(true)
  }, [])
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
  const onSocketMessage = useCallback(
    (e) => {
      const { msg } = e
      console.log(e.type, msg)
      if (e.type !== 'intrusionAlarm' && e.type !== 'removeIntrusionAlarm') {
        return
      }
      // 1-未处理，2-已处理
      if (!msg.devId) {
        return
      }
      const nodeId = keyMap.get(msg.devId)
      console.log('nodeId----', nodeId)
      if (!nodeId) {
        return
      }
      const node = canvas.current?.graph?.getCellById(nodeId)
      if (!node) {
        return
      }
      const nodeData = node.getData()
      console.log('nodeData----', nodeData)
      if (e.type === 'intrusionAlarm') {
        node?.updateData({
          ...nodeData,
          isAlarm: true,
        })
      } else if (e.type === 'removeIntrusionAlarm') {
        node?.updateData({
          ...nodeData,
          isAlarm: false,
        })
      }
    },
    [keyMap],
  )
  useEffect(() => {
    window.emapEmitter.on('emap_device_alarm', onSocketMessage)
  }, [onSocketMessage])

  const imageUrl = useMemo(() => {
    if (!emap?.imgPath) {
      return ''
    }
    return emap.baseUrl + emap.imgPath
  }, [emap])

  const container = useRef<HTMLDivElement>(null)

  useResize(() => {
    if (!container.current || !imageUrl) {
      return
    }
    console.log('resize...')
    const { width, height } = container.current.getBoundingClientRect()
    setTimeout(() => {
      canvas.current?.graph?.resize(width, height)
      canvas.current?.graph?.centerContent()
      canvas.current?.graph?.zoomToFit({ padding: 0 })
    }, 500)
  })
  return (
    <Layout tree={<FloorTree onProject={onChangeProject} onChange={onChangeAreaOrFloor} />}>
      <div style={{ height: '100%' }}>
        <Statis eMapId={emap?.id} />
        <div ref={container} style={{ position: 'relative', height: 'calc(100% - 187px)' }}>
          <Canvas ref={canvas as any} imageUrl={imageUrl} onNodeClick={onNodeClick} />
          {!!emap?.imgPath && (
            <Tool onZoom={onZoom} zoom={zoom} onSelect={setActiveMap} showOpt={false} />
          )}
        </div>
      </div>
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
      <DoorModal
        visible={showDoor}
        onCancel={() => setShowDoor(false)}
        id={deviceId}
        eMapId={emap?.id}
      />
      <AirConditionerModal
        visible={showAirCtrl}
        onCancel={() => setShowAirCtrl(false)}
        id={deviceId}
        eMapId={emap?.id}
      />
      <LightingModal
        visible={showLighting}
        onCancel={() => setShowLighting(false)}
        id={deviceId}
        eMapId={emap?.id}
      />
    </Layout>
  )
}
export default AllElectronicMap
