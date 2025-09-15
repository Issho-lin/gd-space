/*
 * @Author: linqibin
 * @Date: 2023-02-17 15:55:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:28:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, Table } from '@/components'
import { devColumns } from './const'
import styles from './bind.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Input, message } from 'antd'
import { useApi } from '@hooks'
import type { ResPassengerConfigDevice } from '@/api/integration/flow'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (data: ResPassengerConfigDevice[]) => void
  projectId?: number
  value?: ResPassengerConfigDevice[]
}

const BindModal: React.FC<IP> = ({ visible, onCancel, projectId, onOk, value }) => {
  const {
    Flow: { useParamsConfigApi },
  } = useApi('Integration')
  const { getPassengerConfigDevicePages, devLoading, devTotal, devicePages } = useParamsConfigApi()

  const [pageNum, setPageNum] = useState(1)
  const [searchKey, setSearchKey] = useState<string>()
  const [inputVal, setInputVal] = useState<string>()
  const [selectedRows, setSelectedRows] = useState<typeof devicePages>([])

  const fetchList = useCallback(() => {
    if (!projectId) return
    getPassengerConfigDevicePages({
      pageNum,
      pageSize: 10,
      searchKey,
      projectId,
    })
  }, [getPassengerConfigDevicePages, pageNum, projectId, searchKey])

  useEffect(() => {
    if (visible) {
      fetchList()
    }
  }, [fetchList, visible])

  const handleOk = useCallback(() => {
    if (!selectedRows.length) {
      message.info('请选择要关联的设备')
      return
    }
    onCancel?.()
    onOk?.(selectedRows)
  }, [onCancel, onOk, selectedRows])

  const onRowSelect = useCallback((row, selected) => {
    if (selected) {
      setSelectedRows((keys) => [...keys, row])
    } else {
      setSelectedRows((keys) => {
        return keys.filter((k) => k.deviceCode !== row.deviceCode)
      })
    }
  }, [])

  useEffect(() => {
    if (!visible) {
      setSearchKey(undefined)
      setInputVal(undefined)
      // setSelectedRows([])
      setPageNum(1)
    }
  }, [visible])

  const selectedRowKeys = useMemo(() => {
    return selectedRows.map((item) => item.deviceCode)
  }, [selectedRows])

  useEffect(() => {
    if (!value) return
    setSelectedRows(value)
  }, [value])

  return (
    <Modal width={860} title="关联设备" open={visible} centered onCancel={onCancel} onOk={handleOk}>
      <div className={styles.content}>
        <div className={styles.search}>
          <h3 className={styles.title}>选择要关联的设备</h3>
          <div className={styles['input-group']}>
            <Input
              style={{ width: 180 }}
              placeholder="请输入设备名称"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <Button type="primary" icon="search" onClick={() => setSearchKey(inputVal)}>
              搜索
            </Button>
          </div>
        </div>
        <Table
          rowKey="deviceCode"
          columns={devColumns}
          dataSource={devicePages}
          total={devTotal}
          current={pageNum}
          onChange={setPageNum as any}
          rowSelection={{
            type: 'checkbox',
            onSelect: onRowSelect,
            selectedRowKeys,
            hideSelectAll: true,
          }}
          scrollY={300}
          pageSize={10}
          loading={devLoading}
        />
        {devicePages.length > 0 && (
          <div className={styles.tip}>
            已选择 <span className={styles.num}>{selectedRowKeys.length}</span> 个设备
          </div>
        )}
      </div>
    </Modal>
  )
}
export default BindModal
