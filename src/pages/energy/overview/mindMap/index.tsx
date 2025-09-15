import { Button, Card, Col, Row } from 'antd'
import Canvas from './canvas'
import Tree from './tree'
import Info from './info'
import styles from './index.module.less'
import { useCallback, useMemo, useRef, useState } from 'react'
import type { ResEnergyLossView } from '@/api/energy/overview'
import { CloseOutlined } from '@ant-design/icons'

interface IProps {
  data: ResEnergyLossView
  projectId?: number
  queryDate: string
}

const MindMap: React.FC<IProps> = ({ data, projectId, queryDate }) => {
  const screenRef = useRef<HTMLDivElement>(null)
  const [collapse, setCollapse] = useState(false)
  const [isFull, setIsFull] = useState(false)

  const [filterId, setFilterId] = useState<React.Key>()

  // const [queryDate] = useState<Dayjs | null>(dayjs().subtract(1, 'day'))

  const onSelectTree = (v: React.Key[]) => {
    setFilterId(v[0])
  }

  const getNodeDataById = useCallback(
    (id?: number) => {
      let nodeData: any = null
      if (id === undefined || data === undefined) return null
      if (id === data.id) return data
      const fn = (tree) => {
        if (tree.hasChild) {
          for (let idx = 0; idx < tree.children.length; idx++) {
            if (tree.children[idx].id === id) {
              nodeData = tree.children[idx]
              break
            } else {
              fn(tree.children[idx])
            }
          }
        }
      }
      fn(data)
      return nodeData
    },
    [data],
  )

  const treeList = useMemo(() => {
    const list: ResEnergyLossView[] = []
    const iterateFn = (arr: ResEnergyLossView[]) => {
      arr.forEach((item) => {
        if (item.hasChild) {
          iterateFn(item.children)
        }
        list.push(item)
      })
    }
    iterateFn(data ? [data] : [])
    return list
  }, [data])

  const filterTreeData = useMemo(() => {
    if (!filterId) return data
    return getNodeDataById(filterId as number)
  }, [filterId, getNodeDataById, data])

  const [subitemId, setSubitemId] = useState<number>()
  const [isEdit, setIsEdit] = useState(false)

  const subitemName = useMemo(() => {
    return treeList.find((v) => v.id === subitemId)?.subItemName
  }, [subitemId, treeList])

  const onSelectNode = useCallback((nodeData: ResEnergyLossView) => {
    setSubitemId(nodeData.id)
    setIsEdit(true)
    setCollapse(true)
  }, [])

  return (
    <div className={styles.mind_map} ref={screenRef}>
      <Row style={{ height: '100%' }}>
        <Col span={collapse ? 18 : 24} style={{ width: '100%' }}>
          <Canvas
            data={filterTreeData}
            onCollapse={() => {
              setCollapse(true)
              setIsEdit(false)
            }}
            screenRef={screenRef}
            isFull={isFull}
            onSelectNode={onSelectNode}
            onChangeFull={(bool) => {
              setIsFull(bool)
            }}
          />
        </Col>
        {collapse && (
          <Col span={collapse ? 6 : 0} style={{ paddingLeft: '12px' }}>
            <Card
              title={isEdit ? subitemName : '大纲'}
              extra={
                <Button
                  shape="circle"
                  size="small"
                  type="text"
                  icon={<CloseOutlined />}
                  onClick={() => setCollapse(false)}
                />
              }
              size="small"
              style={{ height: '100%' }}
              className={styles.card}
            >
              {isEdit ? (
                <Info
                  queryDate={queryDate}
                  subitemId={`${subitemId}`}
                  treeList={treeList}
                  projectId={projectId}
                />
              ) : (
                <Tree treeData={data ? [data] : undefined} onSelect={onSelectTree} />
              )}
            </Card>
          </Col>
        )}
      </Row>
    </div>
  )
}
export default MindMap
