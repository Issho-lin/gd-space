/*
 * @Author: linqibin
 * @Date: 2024-01-12 16:08:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-03 11:32:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, SelectWithCache } from '@/components'
import { useApi, useLocation } from '@/hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import LayoutWithFixedLeft from '@/layouts/withFixedLeft'
import type { IRef } from '../register/canvas'
import Canvas from './canvas'
// import { useParams } from 'umi'
import AreaList from '../area'
import FloorTree from '../floor'
import DeviceDetail from '../register/detail'
import type { Node } from '@antv/x6'
import Tool from '../register/tool'
import styles from './index.module.less'
import Main from '@/layouts/main'

const Layout = (
  props: React.PropsWithChildren<{
    type: string
    onChange: (v: any) => void
    onProject: (v: number) => void
  }>,
) => {
  if (props.type === 'project') {
    return <Main>{props.children}</Main>
  }
  const tree =
    props.type === 'area' ? (
      <AreaList onChange={props.onChange} onProject={props.onProject} />
    ) : (
      <FloorTree onChange={props.onChange} onProject={props.onProject} />
    )

  return <LayoutWithFixedLeft tree={tree}>{props.children}</LayoutWithFixedLeft>
}

const ElectronicMapCheck: React.FC = () => {
  // const params = useParams<{ type: string }>()
  const { pathname } = useLocation()

  const params = useMemo(() => {
    const paths = pathname.split('/')
    return {
      type: paths[paths.length - 1],
    }
  }, [pathname])

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [projectId, setProjectId] = useState<number>()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { useElectronicMapApi, useEmapPointsApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap, setEmap } = useElectronicMapApi()
  const { getEmapPointList, emapPoints } = useEmapPointsApi()

  const [areaCode, setAreaCode] = useState<string>()
  const [buildId, setBuildId] = useState<number>()
  const [floorId, setFloorId] = useState<number>()

  useEffect(() => {
    if (!projectId) {
      return
    }
    if (params.type === 'project') {
      getElectronicMap({ projectId, type: 1 })
    } else if (params.type === 'area' && areaCode) {
      getElectronicMap({ projectId, type: 2, areaCode })
    } else if (params.type === 'floor' && floorId) {
      getElectronicMap({ projectId, type: 3, areaCode, buildId, floorId })
    }
  }, [areaCode, buildId, floorId, getElectronicMap, params.type, projectId])

  useEffect(() => {
    if (emap?.id) {
      getEmapPointList({ eMapId: emap.id })
    }
  }, [emap, getEmapPointList])

  const onChange = useCallback(
    (v: any) => {
      console.log(v)
      if (params.type === 'area') {
        setAreaCode(v)
      } else if (params.type === 'floor') {
        setAreaCode(v.areaCode)
        setBuildId(v.parentId)
        setFloorId(v.dataId)
      }
    },
    [params.type],
  )

  const onProject = useCallback((v) => {
    setProjectId(v)
    setAreaCode(undefined)
    setBuildId(undefined)
    setFloorId(undefined)
    setEmap(undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
          // icon: item.icon,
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
      console.log(nodes)
      nodes.forEach((node) => {
        rootNode.addChild(node)
      })
      canvas.current?.graph?.resetCells([rootNode, ...nodes])
    }, 500)
  }, [emapPoints])

  const [showDetail, setShowDetail] = useState(false)
  const [deviceId, setDeviceId] = useState<number>()

  const onNodeClick = useCallback((node: Node) => {
    const nodeData = node.getData()
    console.log(nodeData)
    setDeviceId(nodeData.key)
    if (nodeData.subCategoryId === 'video_monitoring') {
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

  return (
    <>
      <Layout type={params.type} onChange={onChange} onProject={onProject}>
        {params.type === 'project' && (
          <NewTitle
            renderOperate={
              <SelectWithCache
                options={projectOptions}
                initValue={true}
                allowClear={false}
                cacheKey="selectedCache_electronicMap"
                value={projectId}
                onChange={setProjectId}
              />
            }
          />
        )}
        <div
          className={styles.container}
          style={{ height: `calc(100% - ${params.type === 'project' ? 80 : 0}px)` }}
        >
          <Canvas
            ref={canvas as any}
            imageUrl={emap?.imgPath ? emap.baseUrl + emap.imgPath : ''}
            onNodeClick={onNodeClick}
          />
          {!!emap?.imgPath && (
            <Tool onZoom={onZoom} zoom={zoom} onSelect={setActiveMap} showOpt={false} />
          )}
        </div>
        <DeviceDetail
          visible={showDetail}
          onCancel={() => setShowDetail(false)}
          id={deviceId}
          eMapId={emap?.id}
        />
      </Layout>
    </>
  )
}
export default ElectronicMapCheck
