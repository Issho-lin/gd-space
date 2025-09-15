/*
 * @Author: linqibin
 * @Date: 2023-02-08 10:12:21
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-26 16:58:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, Table } from '@/components'
import { devColumns } from './const'
import type { IR } from '../common/tree'
import AreaTree from '../common/tree'
import { useApi } from '@/hooks'
import styles from './bind.module.less'
import type { AreaTreeType } from '@/hooks/useApi/integration/common'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Input } from 'antd'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: () => void
  categoryIds?: string
}

const BindModal: React.FC<IP> = ({ visible, onCancel, onOk, categoryIds }) => {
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
  const [inputVal, setInputVal] = useState<string>()

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])

  const treeRef = useRef<IR>({})
  const scrollRef = useRef<HTMLDivElement>(null)

  const categoryId = useMemo(() => {
    return categoryIds || 'public_service'
  }, [categoryIds])

  const fetchList = useCallback(() => {
    if (!projectId || !buildingId) {
      return
    }
    fetchBuildDeviceList({
      categoryId,
      projectId,
      buildingId,
      pageNum,
      pageSize: 10,
      searchKey,
    })
  }, [buildingId, categoryId, fetchBuildDeviceList, pageNum, projectId, searchKey])

  const fetchBindedKeys = useCallback(() => {
    if (!projectId || !buildingId) {
      return
    }
    fetchBindedDevIds({
      categoryId,
      projectId,
      buildingId,
    })
  }, [buildingId, categoryId, fetchBindedDevIds, projectId])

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
    setPageNum(1)
    setSearchKey(undefined)
    setInputVal('')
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
        categoryId,
        projectId,
        buildingId,
        buildingName,
        devIds: selectedRowKeys,
      },
      onOk,
    )
  }, [
    buildingId,
    buildingName,
    categoryId,
    dispatchAddBindedDevice,
    onOk,
    projectId,
    selectedRowKeys,
  ])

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
    <Modal width={960} title="关联设备" visible={visible} onCancel={onCancel} onOk={handleOk}>
      <div className={styles.content}>
        <div ref={scrollRef} className={styles.left}>
          <AreaTree onSelect={onTreeSelect} parentSelect={false} ref={treeRef} />
        </div>
        <div className={styles.right}>
          <div className={styles.search}>
            <h3 className={styles.title}>选择要关联的设备</h3>
            {/* <Input.Search
              placeholder="请输入设备名称"
              onSearch={setSearchKey}
              enterButton
              style={{ width: 240 }}
            /> */}
            <div className={styles['input-group']}>
              <Input
                style={{ width: 180 }}
                placeholder="请输入设备名称"
                onChange={(e) => setInputVal(e.target.value)}
              />
              <Button type="primary" icon="search" onClick={() => setSearchKey(inputVal)}>
                搜索
              </Button>
            </div>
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
            scrollY={300}
            pageSize={10}
          />
          {buildDevList?.length > 0 && (
            <div className={styles.tip}>
              已选择 <span className={styles.num}>{selectedRowKeys.length}</span> 个设备
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}
export default BindModal
