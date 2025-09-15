/*
 * @Author: linqibin
 * @Date: 2023-07-10 16:19:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:29:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResPickUpMaterialsRecord } from '@/api/facility/workOrder/repair'
import { Empty, Modal, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { message } from 'antd'
import { useState } from 'react'
import { pickMaterialColumns } from './const'

interface IP {
  record: ResPickUpMaterialsRecord['materialsRecordVOList']
  onRefresh?: () => void
}

const LockStatusMap = new Map([
  [0, '待锁库'],
  [1, '锁库成功'],
  [2, '已取消'],
  [3, '已退回'],
  [4, '待退回'],
  [5, '拒绝退回'],
])

const disabledStyle: React.CSSProperties = { pointerEvents: 'none', color: '#BBCBE5' }

const PickMaterialRecord: React.FC<IP> = ({ record, onRefresh }) => {
  const {
    WorkOrderRepair: { useRepairMaterialsApi },
  } = useApi('Facility')
  const { dispatchCancelPickUpMaterials } = useRepairMaterialsApi()

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[][]>([])

  const [modal, contextHolder] = Modal.useModal()

  const [columns] = useColumn({
    _columns: pickMaterialColumns,
    actions: ['delete'],
    admin: true,
    width: 100,
    fixed: 'right',
    renderCustom: {
      delete: (row: any) => {
        console.log(row)
        if (row.lockFlag === 0) {
          return (
            <a
              style={row.status === 1 ? disabledStyle : {}}
              onClick={() => {
                modal.confirm({
                  title: `确定取消领用编号为【${row.materialCode}】的物料吗？`,
                  centered: true,
                  onOk: async () => {
                    return await dispatchCancelPickUpMaterials(
                      {
                        recordIds: [row.id],
                        id: row.recordId,
                        cancelAndReturnFlag: 1,
                      },
                      onRefresh,
                    )
                  },
                })
              }}
            >
              取消
            </a>
          )
        } else if (row.lockFlag === 1) {
          return (
            <a
              style={row.status === 2 ? disabledStyle : {}}
              onClick={() => {
                modal.confirm({
                  title: `确定退回编号为【${row.materialCode}】的物料吗？`,
                  centered: true,
                  onOk: async () => {
                    return await dispatchCancelPickUpMaterials(
                      {
                        recordIds: [row.id],
                        id: row.recordId,
                        cancelAndReturnFlag: 2,
                      },
                      onRefresh,
                    )
                  },
                })
              }}
            >
              退回
            </a>
          )
        } else if (row.lockFlag === 2) {
          return <a style={disabledStyle}>取消</a>
        } else if (row.lockFlag === 3) {
          return <a style={disabledStyle}>退回</a>
        }
        return null
      },
    },
  })

  const batchCancel = (cancelAndReturnFlag: number, index: number, id: number) => {
    let recordIds: number[] = []
    if (cancelAndReturnFlag === 1) {
      recordIds = selectedRowKeys[index]
      if (!recordIds?.length) {
        message.info('请选择要取消的物料')
        return
      }
    } else if (cancelAndReturnFlag === 2) {
      recordIds = record[index].materialsVOList.map((item) => item.id)
    }

    modal.confirm({
      title: `确定${cancelAndReturnFlag === 1 ? '批量取消' : '全部退回'}物料吗？`,
      centered: true,
      onOk: async () => {
        return await dispatchCancelPickUpMaterials(
          {
            recordIds,
            id,
            cancelAndReturnFlag,
          },
          () => {
            onRefresh?.()
            setSelectedRowKeys((prev) => {
              const _prev = [...prev]
              _prev[index] = []
              return _prev
            })
          },
        )
      },
    })
  }

  return (
    <div>
      {record?.length > 0 ? (
        record.map((item, index) => (
          <div key={item.id} style={{ marginBottom: 40 }}>
            <div
              style={{
                margin: '16px 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingRight: 40,
              }}
            >
              <div>
                <span style={{ marginRight: 20 }}>申请时间：{item.submissionTime}</span>
                <span style={{ marginRight: 20 }}>申请人：{item.applicantName}</span>
                <span>
                  {/* 状态：{item.lockFlag === 0 ? '待锁库' : item.lockFlag === 1 ? '锁库成功' : '--'} */}
                  状态：{LockStatusMap.get(item.lockFlag) ?? '--'}
                </span>
              </div>
              {item.lockFlag === 0 ? (
                <a onClick={() => batchCancel(1, index, item.id)}>批量取消</a>
              ) : item.lockFlag === 1 && item.isBackFlag === 1 ? (
                <a onClick={() => batchCancel(2, index, item.id)}>全部退回</a>
              ) : null}
            </div>
            <Table
              rowKey="id"
              columns={item.lockFlag === 0 ? columns : pickMaterialColumns}
              dataSource={item.materialsVOList ?? []}
              pagination={false}
              rowSelection={
                item.lockFlag > 0
                  ? undefined
                  : {
                      type: 'checkbox',
                      selectedRowKeys: selectedRowKeys[index] ?? [],
                      onChange: (keys: any[]) => {
                        console.log(keys)
                        setSelectedRowKeys((prev) => {
                          const _prev = [...prev]
                          _prev[index] = keys
                          return _prev
                        })
                      },
                      getCheckboxProps: (row: typeof item.materialsVOList[0]) => {
                        return {
                          disabled: row.status === 1 || row.status === 2,
                        }
                      },
                    }
              }
            />
          </div>
        ))
      ) : (
        <Empty style={{ marginTop: 40 }} />
      )}
      {contextHolder}
    </div>
  )
}
export default PickMaterialRecord
