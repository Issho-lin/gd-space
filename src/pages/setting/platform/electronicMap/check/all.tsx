import LayoutWithCard from '@/layouts/withCard'
import styles from './all.module.less'
import { Form, NewTitle, Select } from '@components'
import { useApi, useLocation } from '@hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { IRef } from './canvas'
import Canvas from './canvas'
import Tool from '../register/tool'
import type { Node } from '@antv/x6'
import DeviceDetail from '../register/detail'
import AlarmModal from './alarm'
import { useTranslation } from 'react-i18next'
const AllElectronicMap: React.FC = () => {
  const { t } = useTranslation('platform')
  const { query } = useLocation()
  const [keyMap, setKeyMap] = useState<Map<number, string>>(new Map())
  const { useFetchProjectOptionsApi, useFetchFloorTreeApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const [projectId, setProjectId] = useState<number>()
  const [areaCode, setAreaCode] = useState<string>()
  const [buildId, setBuildId] = useState<number>()
  const [floorId, setFloorId] = useState<number>()
  const { useProjectAreaList } = useApi('ProjectArea')
  const { getProjectAreaList, projectAreaOptions } = useProjectAreaList()
  useEffect(() => {
    console.log(query)
  }, [query])
  useEffect(() => {
    if (projectOptions?.length && !query.projectId) {
      const pid = projectOptions[0].value
      setProjectId(pid)
    }
  }, [projectOptions, query.projectId])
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
  const { useElectronicMapApi, useEmapPointsApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap, setEmap } = useElectronicMapApi()
  const { getEmapPointList, emapPoints } = useEmapPointsApi()
  const onChangeProject = (v: number) => {
    setProjectId(v)
    resetFields(['areaCode', 'buildId', 'floorId'])
    setEmap(undefined)
    setBuildingOptions([])
  }
  const onChangeArea = (v: string) => {
    setAreaCode(v)
    resetFields(['buildId', 'floorId'])
  }
  const onChangeBuilding = (v: number) => {
    setBuildId(v)
    resetFields(['floorId'])
  }
  const onChangeFloor = (v: number) => {
    setFloorId(v)
  }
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
        setKeyMap((pre) => {
          const { key } = node.getData() ?? {}
          pre.set(key, node.id)
          console.log(pre)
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
              </Form>
            }
          />
        </div>
      }
    >
      <Canvas
        ref={canvas as any}
        imageUrl={emap?.imgPath ? emap.baseUrl + emap.imgPath : ''}
        onNodeClick={onNodeClick}
      />
      {!!emap?.imgPath && (
        <Tool onZoom={onZoom} zoom={zoom} onSelect={setActiveMap} showOpt={false} />
      )}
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
    </LayoutWithCard>
  )
}
export default AllElectronicMap
