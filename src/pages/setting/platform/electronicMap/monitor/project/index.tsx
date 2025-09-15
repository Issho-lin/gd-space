/*
 * @Author: linqibin
 * @Date: 2024-12-10 15:04:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 14:39:17
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { useApi, useLocation, useResize } from '@hooks'
import { Row, Tooltip, TreeSelect } from 'antd'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Node } from '@antv/x6'
import Canvas, { type IRef } from './canvas'
import Tool from '../../spaceSign/tool'
import type { INodeExtra } from '../../spaceSign/canvas'
import { Icon } from '@components'
import { useNavigate } from 'react-router-dom'
import { withFullScreen } from '@/hoc'

const FullScreen = withFullScreen(
  <Tooltip title="全屏" trigger={['hover']} placement="left">
    <span>
      <Icon name="fullPage" color="#ffffff" size={16} />
    </span>
  </Tooltip>,
)

const ProjectMonitor: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useFetchOrgTreeApi } = useApi('Common')
  const { fetchOrgTree, orgTree } = useFetchOrgTreeApi()

  const { query } = useLocation<{ orgId: number }>()

  useEffect(() => {
    fetchOrgTree()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [orgId, setOrgId] = useState<number>()
  const [historyIds, setHistoryIds] = useState<number[]>([])

  useEffect(() => {
    if (!orgTree.length) {
      return
    }
    if (!query.orgId) {
      setOrgId(orgTree[0].value)
      setHistoryIds([orgTree[0].value])
    } else if (query.orgId) {
      setOrgId(+query.orgId)
      setHistoryIds([orgTree[0].value, +query.orgId])
    }
  }, [orgTree, query.orgId])

  const onChangeOrg = (v: number) => {
    setOrgId(v)
    setHistoryIds([orgTree[0].value])
  }

  const { useElectronicMapApi, useSpaceSignApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap } = useElectronicMapApi()
  const { getRegisterSpcePoints, spacePoints } = useSpaceSignApi()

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

  const imageUrl = useMemo(() => {
    if (!emap?.imgPath) {
      return ''
    }
    return emap.baseUrl + emap.imgPath
  }, [emap])

  const container = useRef<HTMLDivElement>(null)
  const canvas = useRef<IRef>()

  const navigate = useNavigate()

  const onNodeClick = useCallback(
    (node: Node) => {
      const nodeData = node.getData() as INodeExtra
      // node.updateData({ ...nodeData, isAlarm: true })
      console.log(nodeData)
      if (nodeData.dataType === 'project') {
        // 项目
        navigate(
          location.pathname.replace('project', 'device') +
            `?orgId=${orgId}&projectId=${nodeData.dataId}`,
        )
      } else {
        // 机构
        setHistoryIds((pre) => {
          pre.push(+nodeData.dataId)
          return [...pre]
        })
        setOrgId(+nodeData.dataId)
      }
    },
    [navigate, orgId],
  )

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

  useEffect(() => {
    if (!spacePoints?.length || !canvas.current?.graph) {
      return
    }
    const nodes = spacePoints.map((item) => {
      return canvas.current?.createNode?.({
        id: item.id,
        x: item.x,
        y: item.y,
        movable: false,
        data: {
          icon: item.icon,
          dataName: item.dataName,
          dataId: item.dataId,
          parentId: item.parentId,
          dataType: item.dataType,
          binded: true,
          hasChild: !!item.children?.length,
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

  const onBack = () => {
    if (historyIds.length < 2) {
      return
    }
    const ids = [...historyIds]
    ids.pop()
    setOrgId(ids[ids.length - 1])
    setHistoryIds(ids)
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

  const onAdapt = () => {
    if (!canvas.current?.graph) {
      return
    }
    canvas.current.graph.centerContent()
    canvas.current.graph.zoomToFit({ padding: 0 })
    setZoom(canvas.current.graph.zoom())
  }

  return (
    <Main>
      <Row style={{ marginBottom: 16 }}>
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
      </Row>
      <div
        id="container"
        ref={container}
        style={{ position: 'relative', height: 'calc(100% - 48px)' }}
      >
        <Canvas ref={canvas as any} imageUrl={imageUrl} onNodeClick={onNodeClick} />
        {!!emap?.imgPath && (
          <Tool onZoom={onZoom} zoom={zoom} showOpt={false}>
            <FullScreen el={document.getElementById('container')} onCheck={onFullScreen} />
            <Tooltip title={t('$自适应$')} trigger={['hover']} placement="left">
              <span>
                <Icon name="adaptive" color="#ffffff" size={18} onClick={onAdapt} />
              </span>
            </Tooltip>
            <Tooltip title={t('$返回上一级$')} trigger={['hover']} placement="left">
              <span>
                <Icon
                  name="withdraw"
                  color="#ffffff"
                  size={16}
                  disabled={historyIds.length < 2}
                  onClick={onBack}
                />
              </span>
            </Tooltip>
          </Tool>
        )}
      </div>
    </Main>
  )
}
export default ProjectMonitor
