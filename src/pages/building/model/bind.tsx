/*
 * @Author: linqibin
 * @Date: 2023-02-17 15:55:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 15:04:17
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, Select, Table } from '@/components'
import { devColumns } from './const'
import styles from './bind.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Input, message } from 'antd'
import { useApi } from '@hooks'
import type { ResMonitorList } from '@/api/building/model'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (data: ResMonitorList[]) => void
  value?: ResMonitorList[]
  isEdit?: boolean
  code?: string
}

const BindModal: React.FC<IP> = ({ visible, onCancel, onOk, value, code }) => {
  const {
    Device: { useDeviceApi },
  } = useApi('Buildings')
  const { productOp, fetchProductOp } = useDeviceApi()

  const [productCode, setProductCode] = useState<string>()

  useEffect(() => {
    if (code) {
      setProductCode(code)
    } else if (productOp?.length) {
      setProductCode(productOp[0].code)
    }
  }, [code, productOp])

  //产品
  useEffect(() => {
    fetchProductOp({
      categoryId: 'machine_room_dynamic',
      subCategoryId: 'machine_dynamic_system',
      status: 1,
    })
  }, [fetchProductOp])

  const {
    ThingModel: { useThingModelApi },
  } = useApi('Buildings')
  const { getMonitorListByProductCode, subLoading, subMonitorList, subTotal } = useThingModelApi()

  const [pageNum, setPageNum] = useState(1)
  const [searchKey, setSearchKey] = useState<string>()
  const [inputVal, setInputVal] = useState<string>()
  const [selectedRows, setSelectedRows] = useState<typeof subMonitorList>([])

  const fetchList = useCallback(() => {
    if (!productCode) return
    getMonitorListByProductCode({
      pageNum,
      pageSize: 10,
      dataItemName: searchKey,
      productCode,
    })
  }, [getMonitorListByProductCode, pageNum, productCode, searchKey])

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
        return keys.filter((k) => k.dataItemCode !== row.dataItemCode)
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
    return selectedRows.map((item) => item.dataItemCode)
  }, [selectedRows])

  useEffect(() => {
    if (!value) return
    setSelectedRows(value)
  }, [value])

  return (
    <Modal
      width={860}
      title="关联物模型"
      centered
      open={visible}
      onCancel={onCancel}
      onOk={handleOk}
    >
      <div className={styles.content}>
        <div className={styles.search}>
          <h3 className={styles.title}>
            <Select
              placeholder="选择产品"
              value={productCode}
              disabled={!!code}
              onChange={(v) => {
                setProductCode(v)
                setSelectedRows([])
              }}
              style={{ width: 180 }}
            >
              {productOp?.map((item) => (
                <Select.Option key={item.code} value={item.code}>
                  {item.label}
                </Select.Option>
              ))}
            </Select>
          </h3>
          <div className={styles['input-group']}>
            <Input
              style={{ width: 180 }}
              placeholder="请输入物模型名称"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <Button type="primary" icon="search" onClick={() => setSearchKey(inputVal)}>
              搜索
            </Button>
          </div>
        </div>
        <Table
          rowKey="dataItemCode"
          columns={devColumns}
          dataSource={subMonitorList}
          total={subTotal}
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
          loading={subLoading}
        />
        {subMonitorList.length > 0 && (
          <div className={styles.tip}>
            已选择 <span className={styles.num}>{selectedRowKeys.length}</span> 个设备
          </div>
        )}
      </div>
    </Modal>
  )
}
export default BindModal
