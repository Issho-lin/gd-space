/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:08:15
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Modal, SubTitle, Table } from '@/components'
import styles from './detail.module.less'
import { detailColumns, useApprovalColumns } from './const'
import Basic from './basic'
import { useCallback, useEffect } from 'react'
import { useApi } from '@/hooks'
import { message } from 'antd'

type PropsType = {
  visible: boolean
  onClose: () => void
  data?: any
  fetchList: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, data, fetchList }) => {
  const {
    StashAllot: { useStashAllotApi },
  } = useApi('Facility')
  const {
    allotDetail,
    getAllotDetail,
    allotApproval,
    setApprovalMaterialList,
    approvalMaterialList,
  } = useStashAllotApi()

  useEffect(() => {
    if (visible) {
      getAllotDetail({ id: data?.id })
    }
  }, [data?.id, getAllotDetail, visible])

  const [modal, contextHolder] = Modal.useModal()

  const handlePass = useCallback(
    (status: number) => {
      if (approvalMaterialList.some((item) => item.allocationQty < 1)) {
        return message.error('调拨数量不能为0')
      }
      modal.confirm({
        title: `是否确认审批${status === 2 ? '不' : ''}通过？`,
        centered: true,
        onOk: async () => {
          return await allotApproval(
            {
              id: data?.id,
              allocationStatus: status,
              materialList: approvalMaterialList?.map((item) => ({
                allocationAmount: item.allocationAmount,
                allocationQty: item.allocationQty,
                applyAllocationQty: item.applyAllocationQty,
                materialCode: item.materialCode,
                materialId: item.materialId,
                id: item.allocationManageId,
                tenantId: item.tenantId,
                allocationManageId: item.allocationManageId,
              })),
            },
            () => {
              onClose()
              fetchList()
            },
          )
        },
      })
    },
    [allotApproval, approvalMaterialList, data?.id, fetchList, modal, onClose],
  )

  const allocationQtyChange = useCallback(
    (e: any, record: any, key) => {
      setApprovalMaterialList((p: any) => {
        return p.map((item: any) => {
          if (item.materialId === record.materialId) {
            return {
              ...item,
              [key]: e,
            }
          }
          return item
        })
      })
    },
    [setApprovalMaterialList],
  )

  const approvalColumns = useApprovalColumns(allocationQtyChange)

  return (
    <Drawer
      title="详情"
      open={visible}
      onClose={onClose}
      width={1000}
      className={styles.checkDrawer}
    >
      <div className={styles.main}>
        <div className={styles.content}>
          <SubTitle style={{ marginBottom: 14 }}>基础信息</SubTitle>
          <Basic data={allotDetail} />

          <SubTitle style={{ marginBottom: 14, marginTop: 20 }}>物料信息</SubTitle>
          <Table
            columns={
              allotDetail?.isStorekeeper && data?.allocationStatus === 0
                ? approvalColumns
                : detailColumns
            }
            // columns={approvalColumns}
            dataSource={approvalMaterialList || []}
            rowKey="id"
            total={approvalMaterialList?.length || 0}
            pagination={false}
            order
          />
        </div>
      </div>
      {allotDetail?.isStorekeeper && data?.allocationStatus === 0 && (
        <div className={styles.operation}>
          <Button type="primary" onClick={() => handlePass(1)}>
            通过
          </Button>
          <Button onClick={() => handlePass(2)}>不通过</Button>
        </div>
      )}
      {contextHolder}
    </Drawer>
  )
}
export default Detail
