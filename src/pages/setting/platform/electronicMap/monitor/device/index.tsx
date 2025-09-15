/*
 * @Author: linqibin
 * @Date: 2024-12-10 15:04:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 14:21:42
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/main'
import Tree from './tree'
import Statis from './statis'
import Canvas from '../../check/canvas'
import Tool from '../../spaceSign/tool'
import { useApi, useLocation, useResize } from '@hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { IRef } from '../project/canvas'
import type { Node } from '@antv/x6'
import { Icon } from '@components'
import { Tooltip } from 'antd'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { withFullScreen } from '@/hoc'

const FullScreen = withFullScreen(
  <Tooltip title="全屏" trigger={['hover']} placement="left">
    <span>
      <Icon name="fullPage" color="#ffffff" size={16} />
    </span>
  </Tooltip>,
)

const DeviceMonitor: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useElectronicMapApi, useEmapPointsApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap, setEmap } = useElectronicMapApi()
  const { getEmapPointList, emapPoints } = useEmapPointsApi()

  const [projectId, setProjectId] = useState<number>()

  useEffect(() => {
    if (!projectId) {
      return
    }
    getElectronicMap({
      projectId,
      type: 1,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  useEffect(() => {
    if (emap?.id) {
      getEmapPointList({
        eMapId: emap.id,
      })
    }
  }, [emap, getEmapPointList])

  const imageUrl = useMemo(() => {
    if (!emap?.imgPath) {
      return ''
    }
    return emap.baseUrl + emap.imgPath
  }, [emap])

  const onChangeProject = (node) => {
    setProjectId(node.orgId)
    setEmap(undefined)
  }

  const container = useRef<HTMLDivElement>(null)
  const canvas = useRef<IRef>()

  const [keyMap, setKeyMap] = useState<Map<number, string>>(new Map())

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

  const onNodeClick = useCallback((node: Node) => {
    const nodeData = node.getData()
    // node.updateData({ ...nodeData, isAlarm: true })
    console.log(nodeData)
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

  const navigate = useNavigate()
  const { query } = useLocation<{ orgId: number }>()

  const onBack = () => {
    navigate(location.pathname.replace('device', 'project') + `?orgId=${query.orgId}`)
  }

  const onSplit = () => {
    navigate(
      location.pathname.replace('device', 'screen') +
        `?orgId=${query.orgId}&projectId=${projectId}`,
    )
  }

  const width = useRef<number>()
  const height = useRef<number>()
  const isFull = useRef(false)
  const onFullScreen = useCallback((v: boolean) => {
    isFull.current = v
    if (v) {
      canvas.current?.graph?.resize(screen.width, screen.height)
      canvas.current?.graph?.zoomToFit({
        padding: 0,
      })
      setTimeout(() => {
        if (screen.width !== innerWidth || screen.height !== innerHeight) {
          canvas.current?.graph?.resize(innerWidth, innerHeight)
          canvas.current?.graph?.zoomToFit({
            padding: 0,
          })
        }
      }, 100)
    } else {
      canvas.current?.graph?.resize(width.current, height.current)
    }
    canvas.current?.graph?.centerContent()
  }, [])

  useEffect(() => {
    if (emap?.imgPath) {
      if (!width.current) {
        const box = document.getElementById('canvas') as HTMLDivElement
        width.current = box.offsetWidth
        height.current = box.offsetHeight
        console.log(box, width.current, height.current)
      }
    }
  }, [emap?.imgPath])

  useResize(() => {
    if (!container.current || !imageUrl || isFull.current) {
      return
    }
    console.log('resize...')
    const { width: w, height: h } = container.current.getBoundingClientRect()
    setTimeout(() => {
      canvas.current?.graph?.resize(w, h)
      canvas.current?.graph?.centerContent()
      // canvas.current?.graph?.zoomToFit({ padding: 0 })
    }, 100)
  }, true)

  return (
    <Layout style={{ padding: 0 }}>
      <div id="container" ref={container} style={{ position: 'relative', height: '100%' }}>
        <Tree onChange={onChangeProject} />
        <Statis eMapId={emap?.id} />
        <Canvas ref={canvas as any} imageUrl={imageUrl} onNodeClick={onNodeClick} />
        {!!emap?.imgPath && (
          <Tool onZoom={onZoom} zoom={zoom} showOpt={false}>
            <FullScreen el={document.getElementById('container')} onCheck={onFullScreen} />
            <Tooltip title={t('$分屏监控$')} trigger={['hover']} placement="left">
              <span>
                <Icon name="splitScreen" color="#ffffff" size={16} onClick={onSplit} />
              </span>
            </Tooltip>
            <Tooltip title={t('$返回$')} trigger={['hover']} placement="left">
              <span>
                <Icon name="withdraw" color="#ffffff" size={16} onClick={onBack} />
              </span>
            </Tooltip>
          </Tool>
        )}
      </div>
    </Layout>
  )
}
export default DeviceMonitor
