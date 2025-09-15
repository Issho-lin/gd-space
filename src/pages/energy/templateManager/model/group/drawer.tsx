import { Row } from 'antd'
import { Drawer, Table } from '@components'
import { EnergyGroup } from '@/api/energy'
import { useApi } from '@hooks'
import { useCallback, useEffect, useMemo } from 'react'

interface IP {
  visible: boolean
  onClose: VoidFunction
  groupName?: string
  list?: EnergyGroup.ResModelGroupPageData['modelList']
  projectId?: number
}
const ModelDrawer: React.FC<IP> = ({ visible, onClose, groupName, list, projectId }) => {
  const { useEnergyTypeCfgApi } = useApi('EnergyCfg')
  const { pageData, queryEnergyApi } = useEnergyTypeCfgApi()

  const energyTypeMap = useMemo(() => {
    const map: Map<number, string> = new Map()
    for (let i = 0; i < pageData.length; i++) {
      map.set(pageData[i].id, pageData[i].typeName)
    }
    return map
  }, [pageData])
  const fetchList = useCallback(() => {
    if (projectId) {
      queryEnergyApi.run({ projectId })
    }
  }, [queryEnergyApi.run, projectId])
  useEffect(() => {
    fetchList()
  }, [fetchList])

  const columns = [
    { key: 'modelName', title: '模型' },
    { key: 'energyTypeId', title: '能源类型', render: (v: number) => energyTypeMap.get(v) },
  ]
  return (
    <Drawer title="关联模型" open={visible} onClose={onClose} width={800}>
      <Row justify="start" style={{ marginBottom: 20 }}>
        当前分组名称：{groupName}
      </Row>
      <Table rowKey="id" order dataSource={list ?? []} pagination={false} columns={columns} />
    </Drawer>
  )
}
export default ModelDrawer
