import { Modal, Search, Table } from '@/components'
import { devColumns } from './const'

import { useApi } from '@/hooks'
import styles from './bind.vw.module.less'
import type { AreaTreeType } from '@/hooks/useApi/integration/common'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { IR } from '@/pages/integration/common/tree'
import AreaTree from '@/pages/integration/common/tree'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: () => void
}

const BindModal: React.FC<IP> = ({ visible, onCancel, onOk }) => {
  const {
    Common: { useBuildDeviceApi },
  } = useApi('Integration')
  const {
    fetchBuildDeviceList,
    buildDevList,
    total,
    fetchBindedDevIds,
    bindedDevIds,
    dispatchAddBindedDevice,
  } = useBuildDeviceApi()

  const [projectId, setProjectId] = useState<number>()
  const [buildingId, setBuildingId] = useState<number>()
  const [buildingName, setBuildingName] = useState<string>()
  const [pageNum, setPageNum] = useState(1)
  const [searchKey, setSearchKey] = useState<string>()

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])

  const treeRef = useRef<IR>({})
  const scrollRef = useRef<HTMLDivElement>(null)

  const fetchList = useCallback(() => {
    if (!projectId || !buildingId) {
      return
    }
    fetchBuildDeviceList({
      categoryId: 'public_service',
      projectId,
      buildingId,
      pageNum,
      pageSize: 10,
      searchKey,
    })
  }, [buildingId, fetchBuildDeviceList, pageNum, projectId, searchKey])

  const fetchBindedKeys = useCallback(() => {
    if (!projectId || !buildingId) {
      return
    }
    fetchBindedDevIds({
      categoryId: 'public_service',
      projectId,
      buildingId,
    })
  }, [buildingId, fetchBindedDevIds, projectId])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchBindedKeys()
  }, [fetchBindedKeys])

  const onTreeSelect = useCallback((node: AreaTreeType) => {
    if (node.dataType === 'project') {
      return
    }
    console.log(node)
    setPageNum(1)
    setSearchKey(undefined)
    setProjectId(node.projectId)
    setBuildingId(node.dataId)
    setBuildingName(node.title)
  }, [])

  useEffect(() => {
    setSelectedRowKeys(bindedDevIds)
  }, [bindedDevIds])

  const handleOk = useCallback(() => {
    if (!projectId || !buildingId || !buildingName) {
      return
    }
    dispatchAddBindedDevice(
      {
        categoryId: 'public_service',
        projectId,
        buildingId,
        buildingName,
        devIds: selectedRowKeys,
      },
      onOk,
    )
  }, [buildingId, buildingName, dispatchAddBindedDevice, onOk, projectId, selectedRowKeys])

  const onRowSelect = useCallback((row, selected) => {
    if (selected) {
      setSelectedRowKeys((keys) => [...keys, row.id])
    } else {
      setSelectedRowKeys((keys) => {
        return keys.filter((k) => k !== row.id)
      })
    }
  }, [])

  useEffect(() => {
    if (!visible) {
      treeRef.current.init?.()
      scrollRef.current?.scrollTo({ top: 0 })
    }
  }, [visible])

  return (
    <Modal width={800} title="关联设备" open={visible} onCancel={onCancel} onOk={handleOk}>
      <div className={styles.content}>
        <div ref={scrollRef} className={styles.left}>
          <AreaTree onSelect={onTreeSelect} parentSelect={false} ref={treeRef} />
        </div>
        <div className={styles.right}>
          <div className={styles.search}>
            <h3 className={styles.title}>选择要关联的设备</h3>
            <Search placeholder="请输入设备名称" onSearch={setSearchKey} />
          </div>
          <Table
            rowKey="id"
            columns={devColumns}
            dataSource={buildDevList}
            total={total}
            current={pageNum}
            onChange={setPageNum}
            rowSelection={{
              type: 'checkbox',
              onSelect: onRowSelect,
              selectedRowKeys,
              hideSelectAll: true,
            }}
            pageSize={10}
          />
          {buildDevList.length > 0 && (
            <div className={styles.tip}>已选择{selectedRowKeys.length}个设备</div>
          )}
        </div>
      </div>
    </Modal>
  )
}
export default BindModal
