import { Modal, Search, Table } from '@/components'
import { addColumns } from './const'

import { useApi } from '@/hooks'
import styles from './bind.vw.module.less'
import type { AreaTreeType } from '@/hooks/useApi/integration/common'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { IR } from '@/pages/integration/common/tree'
import AreaTree from '@/pages/integration/common/tree'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (v: any) => void
  bindedDevIds: any[]
  // categoryId?: string
  subCategoryId?: string
  treeProjectId?: number
  devList: any[]
  confirmLoading?: boolean
}

const BindModal: React.FC<IP> = ({
  visible,
  onCancel,
  onOk,
  bindedDevIds,
  // categoryId,
  treeProjectId,
  subCategoryId,
  devList,
  confirmLoading,
}) => {
  const {
    Parameter: { useStatisticalIndexApi },
  } = useApi('Buildings')
  const { fetchBuildDeviceList, buildDevList, devTotal, devLoading } = useStatisticalIndexApi()

  const [projectId, setProjectId] = useState<number>()
  const [buildingId, setBuildingId] = useState<number>()
  // const [buildingName, setBuildingName] = useState<string>()
  const [pageNum, setPageNum] = useState(1)
  const [searchKey, setSearchKey] = useState<string>()

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])

  const treeRef = useRef<IR>({})
  const scrollRef = useRef<HTMLDivElement>(null)

  const fetchList = useCallback(() => {
    if (!projectId || !subCategoryId || !visible) {
      return
    }
    fetchBuildDeviceList({
      categoryId: 'smart_building_control',
      subCategoryId,
      projectId,
      buildingId,
      pageNum,
      pageSize: 10,
      searchKey,
    })
  }, [buildingId, fetchBuildDeviceList, pageNum, projectId, searchKey, subCategoryId, visible])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onTreeSelect = useCallback((node: AreaTreeType) => {
    console.log(node)
    setPageNum(1)
    setSearchKey(undefined)
    setProjectId(node.projectId)
    setBuildingId(undefined)

    if (node.dataType !== 'project') {
      setBuildingId(node.dataId)
    }
  }, [])

  const [selDevList, setSelDevList] = useState<any[]>([])

  useEffect(() => {
    setSelectedRowKeys(bindedDevIds)
  }, [bindedDevIds])

  useEffect(() => {
    setSelDevList(devList)
  }, [devList])

  const handleOk = useCallback(() => {
    if (!projectId) {
      return
    }

    onOk?.({ devIdList: selectedRowKeys, projectId: projectId, selDevList: selDevList })
  }, [onOk, projectId, selDevList, selectedRowKeys])

  const onRowSelect = useCallback((row, selected) => {
    if (selected) {
      setSelectedRowKeys((keys) => [...keys, row.id])
      setSelDevList((item) => [...item, row])
    } else {
      setSelectedRowKeys((keys) => {
        return keys.filter((k) => k !== row.id)
      })
      setSelDevList((keys) => {
        return keys.filter((k) => k.id !== row.id)
      })
    }
  }, [])

  useEffect(() => {
    if (!visible) {
      treeRef.current.init?.()
      scrollRef.current?.scrollTo({ top: 0 })
    }
  }, [visible])

  const onGetCheckboxProps = useCallback(
    (record) => ({
      disabled: bindedDevIds.includes(record.id), //设置已添加的禁用
    }),
    [bindedDevIds],
  )

  return (
    <Modal
      width={900}
      title="关联设备"
      open={visible}
      onCancel={onCancel}
      onOk={handleOk}
      confirmLoading={confirmLoading}
      centered
    >
      <div className={styles.content}>
        <div ref={scrollRef} className={styles.left}>
          <AreaTree
            onSelect={onTreeSelect}
            // parentSelect={false}
            ref={treeRef}
            projectId={treeProjectId}
          />
        </div>
        <div className={styles.right}>
          <div className={styles.search}>
            <h3 className={styles.title}>选择要关联的设备</h3>
            <Search placeholder="请输入设备名称" onSearch={setSearchKey} />
          </div>
          <Table
            rowKey="id"
            columns={addColumns}
            dataSource={buildDevList}
            total={devTotal}
            current={pageNum}
            onChange={setPageNum as any}
            rowSelection={{
              type: 'checkbox',
              onSelect: onRowSelect,
              selectedRowKeys,
              hideSelectAll: true,
              getCheckboxProps: onGetCheckboxProps,
            }}
            pageSize={10}
            loading={devLoading}
          />
          {buildDevList?.length > 0 && (
            <div className={styles.tip}>已选择{selectedRowKeys.length}个设备</div>
          )}
        </div>
      </div>
    </Modal>
  )
}
export default BindModal
