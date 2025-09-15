/*
 * @Author: linqibin
 * @Date: 2021-12-21 16:47:48
 * @LastEditors: linqibin
 * @LastEditTime: 2022-03-01 15:05:03
 * @Description: 接口管理-异常
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo, useState } from 'react'
import { Search, Table, Modal } from '@/components'
import { exceptionColumns } from './const'
import { useApi } from '@/hooks'

const Exception: React.FC<{
  visible: boolean
  onCancel: () => void
  serviceName: string
}> = ({ visible, onCancel, serviceName }) => {
  const { useInterfaceExceptionApi } = useApi('Interface')
  const { total, exceptionList, fetchInterfaceExceptionLog, loading } = useInterfaceExceptionApi()

  const [pageIdx, setPageIdx] = useState(1)
  const [searchKey, setSearchKey] = useState<string>()

  const columns = useMemo(() => {
    return [...exceptionColumns]
  }, [])

  useEffect(() => {
    if (!serviceName) {
      return
    }
    setSearchKey(serviceName)
    setPageIdx(1)
    fetchInterfaceExceptionLog({
      pageNum: 1,
      pageSize: 10,
      searchKey: serviceName,
    })
  }, [fetchInterfaceExceptionLog, serviceName])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      width={1190}
      title="异常日志监控"
      footer={null}
      maskClosable={false}
    >
      <Search
        placeholder="请输入关键字查询"
        value={searchKey}
        onChange={(e) => setSearchKey(e.target.value)}
        onSearch={(v) => {
          setPageIdx(1)
          fetchInterfaceExceptionLog({
            pageNum: 1,
            pageSize: 10,
            searchKey: v,
          })
        }}
        style={{
          marginBottom: 10,
        }}
      />
      <Table
        columns={columns}
        dataSource={exceptionList}
        total={total}
        current={pageIdx}
        loading={loading}
        onChange={(idx) => {
          setPageIdx(idx)
          fetchInterfaceExceptionLog({
            pageNum: idx,
            pageSize: 10,
            searchKey,
          })
        }}
      />
    </Modal>
  )
}
export default Exception
