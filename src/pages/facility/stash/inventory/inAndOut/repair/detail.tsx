/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:29:12
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Loading, Modal, SubTitle, Table } from '@/components'
import styles from './detail.module.less'
import { useMaterielColumns } from './const'
import Basic from './basic'
import { useCallback, useEffect } from 'react'
import { useApi } from '@/hooks'

type PropsType = {
  visible: boolean
  onClose: () => void
  id?: number
  fetchList: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, id, fetchList }) => {
  const {
    StashRepair: { useRepairApi },
  } = useApi('Facility')
  const { onProcessRepair, repairDetail, fetchRepairDetail, detLoading } = useRepairApi()

  useEffect(() => {
    if (!id) return
    fetchRepairDetail({ id })
  }, [fetchRepairDetail, id])

  const [modal, contextHolder] = Modal.useModal()

  const handlePass = useCallback(() => {
    if (!id) return
    modal.confirm({
      title: '是否确认审批通过？',
      centered: true,
      onOk: async () => {
        //2-审核通过
        return await onProcessRepair.runAsync({ id, status: 2 }, () => {
          fetchRepairDetail({ id })
          fetchList()
        })
      },
    })
  }, [fetchList, fetchRepairDetail, id, modal, onProcessRepair])

  const handelNoPass = useCallback(() => {
    if (!id) return
    modal.confirm({
      title: '您确定需要不通过吗？',
      centered: true,
      onOk: async () => {
        //3-审核不通过
        return await onProcessRepair.runAsync({ id, status: 3 }, () => {
          fetchRepairDetail({ id })
          fetchList()
        })
      },
    })
  }, [fetchList, fetchRepairDetail, id, modal, onProcessRepair])

  const materielColumns = useMaterielColumns({
    processStatus: repairDetail?.processStatus,
  })

  return (
    <Drawer
      title="详情"
      open={visible}
      onClose={onClose}
      width={960}
      className={styles.checkDrawer}
    >
      <Loading show={detLoading}/>
      <div className={styles.main}>
        <div className={styles.content}>
          <SubTitle style={{ marginBottom: 14 }}>基础信息</SubTitle>
          <Basic data={repairDetail} />
          <SubTitle style={{ marginBottom: 14, marginTop: 20 }}> 物料信息</SubTitle>
          <Table
            columns={materielColumns}
            dataSource={repairDetail?.materialList || []}
            rowKey="id"
            pagination={false}
          />
        </div>
      </div>
      {
        //待审核
        repairDetail?.processStatus === 1 && repairDetail?.isStorekeeper && (
          <div className={styles.operation}>
            <Button type="primary" onClick={handlePass}>
              通过
            </Button>
            <Button onClick={handelNoPass}>不通过</Button>
          </div>
        )
      }
      {contextHolder}
    </Drawer>
  )
}
export default Detail
