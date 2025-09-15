/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:48:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Modal, SubTitle, Table } from '@/components'
import styles from './detail.module.less'
import { detailColumns } from './const'
import Basic from './basic'
import { useCallback } from 'react'
import { useApi } from '@/hooks'

type PropsType = {
  visible: boolean
  onClose: () => void
  data?: any
  fetchList: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, data, fetchList }) => {
  const {
    StashBorrow: { useMaterialBorrowApi },
  } = useApi('Facility')
  const { approveMaterialBorrowRecord } = useMaterialBorrowApi()

  const [modal, contextHolder] = Modal.useModal()

  const handlePass = useCallback(() => {
    modal.confirm({
      title: '是否确认审批通过？',
      centered: true,
      onOk: async () => {
        return await approveMaterialBorrowRecord.runAsync(
          { id: data?.id, recordStatus: 2, borrowType: data?.borrowType },
          () => {
            onClose()
            fetchList()
          },
        )
      },
    })
  }, [approveMaterialBorrowRecord, data?.borrowType, data?.id, fetchList, modal, onClose])

  const handelNoPass = useCallback(() => {
    modal.confirm({
      title: '您确定不通过审批吗？',
      centered: true,
      onOk: async () => {
        return await approveMaterialBorrowRecord.runAsync(
          { id: data?.id, recordStatus: 3, borrowType: data?.borrowType },
          () => {
            onClose()
            fetchList()
          },
        )
      },
    })
  }, [approveMaterialBorrowRecord, data?.borrowType, data?.id, fetchList, modal, onClose])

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
          <Basic data={data} />

          <SubTitle style={{ marginBottom: 14, marginTop: 20 }}>物料信息</SubTitle>
          <Table
            columns={detailColumns}
            dataSource={data?.borrowMaterialList || []}
            rowKey="id"
            total={data?.borrowMaterialList?.length || 0}
            pagination={false}
            order
          />
        </div>
      </div>
      {data?.isApprover === 1 && data.recordStatus === 1 && (
        <div className={styles.operation}>
          <Button type="primary" onClick={handlePass}>
            通过
          </Button>
          <Button onClick={handelNoPass}>不通过</Button>
        </div>
      )}
      {contextHolder}
    </Drawer>
  )
}
export default Detail
