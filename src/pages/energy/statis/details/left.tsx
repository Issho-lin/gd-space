import { Select } from '@components'
import styles from './left.module.less'
import { Tree } from 'antd'
import { useApi } from '@hooks'
import { useEffect, useRef, useState } from 'react'

interface IProps {
  projectId?: number
  onChange?: (id: number, item: any, type: any) => void
}

const LeftTree: React.FC<IProps> = ({ projectId, onChange }) => {
  const { useEnergyTypeList, useEnergyModelApi } = useApi('EnergyQuota')
  const { energyTypeList } = useEnergyTypeList(projectId)
  const [treeData, setTreeData] = useState<any[]>([])

  const { getModelList, getModelSubItemTree } = useEnergyModelApi()

  const [energyTypeId, setEnergyTypeId] = useState<number>()

  const [expandKeys, setExpandKeys] = useState<React.Key[]>([])
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [loadedKeys, setLoadedKeys] = useState<React.Key[]>([])

  const subItem = useRef<any>()
  const energyType = useRef<any>()

  useEffect(() => {
    if (energyTypeList?.length) {
      setEnergyTypeId(energyTypeList[0].value)
      energyType.current = energyTypeList[0]
    }
  }, [energyTypeList])

  useEffect(() => {
    if (!projectId || !energyTypeId) {
      return
    }
    setExpandKeys([])
    setSelectedKeys([])
    setLoadedKeys([])
    subItem.current = undefined
    getModelList({ projectId, energyTypeId, modelStatus: 1 }).then((res) => {
      console.log(res)
      setTreeData(
        res.map((item) => ({
          key: item.value,
          title: item.label,
          isLeaf: false,
          isModel: true,
          children: null,
        })),
      )
    })
  }, [energyTypeId, getModelList, projectId])

  const onLoadData = ({ key, children }: any) => {
    return new Promise<void>((resolve) => {
      if (children) {
        resolve()
        return
      }
      getModelSubItemTree({ modelId: key }).then((res) => {
        setTreeData((pre) => {
          return pre.map((item) => {
            if (item.key === key) {
              return {
                ...item,
                children: res,
              }
            }
            return { ...item }
          })
        })
        resolve()
      })
    })
  }

  const onChangeEnergyType = (v, opt) => {
    setEnergyTypeId(v)
    energyType.current = opt
  }

  useEffect(() => {
    onChange?.(selectedKeys[0] as number, subItem.current, energyType.current)
  }, [onChange, selectedKeys])

  useEffect(() => {
    console.log(treeData)
  }, [treeData])

  return (
    <div className={styles['tree-container']}>
      <div className={styles.search}>
        {/* <h3 className={styles.title}>设备资产分类</h3> */}
        {/* <ProjectSelect onChange={onProjectChange} /> */}
        <Select
          value={energyTypeId}
          onChange={onChangeEnergyType}
          style={{ width: '100%' }}
          options={energyTypeList}
        />
      </div>
      <Tree
        className={styles.tree}
        treeData={treeData}
        loadData={onLoadData}
        onLoad={setLoadedKeys}
        loadedKeys={loadedKeys}
        expandedKeys={expandKeys}
        selectedKeys={selectedKeys}
        onExpand={setExpandKeys}
        onSelect={(_e, info) => {
          setExpandKeys((pre) => {
            if (pre.includes(info.node.key)) {
              return pre.filter((key) => key !== info.node.key)
            }
            return [...pre, info.node.key]
          })
          if (info.node.isModel) {
            return
          }
          subItem.current = info.node
          setSelectedKeys((pre) => {
            if (pre.includes(info.node.key)) {
              return pre
            }
            return [info.node.key]
          })
        }}
      />
    </div>
  )
}
export default LeftTree
