/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 11:42:21
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Modal, SubTitle, Table } from '@/components'
import styles from './detail.module.less'
import { detailColumns } from './const'
import Basic from './basic'
import { useCallback, useEffect } from 'react'
import { useApi } from '@/hooks'

type PropsType = {
  visible: boolean
  onClose: () => void
  data?: any
  fetchList: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, data, fetchList }) => {
  const {
    StashInAndOut: { useInOutBoundApi },
  } = useApi('Facility')
  const { InOutBoundDetail, fetchInOutBoundDetailPages, approveInOutBound } = useInOutBoundApi()

  useEffect(() => {
    if (visible) {
      fetchInOutBoundDetailPages({ id: data?.id })
    }
  }, [data?.id, fetchInOutBoundDetailPages, visible])

  const [modal, contextHolder] = Modal.useModal()

  const handlePass = useCallback(() => {
    modal.confirm({
      title: '是否确认审批通过？',
      centered: true,
      onOk: async () => {
        return await approveInOutBound.runAsync({ id: data?.id, inOutBoundStatus: 3 }, () => {
          onClose()
          fetchList()
        })
      },
    })
  }, [approveInOutBound, data?.id, fetchList, modal, onClose])

  const handelNoPass = useCallback(() => {
    modal.confirm({
      title: '您确定需要不通过吗？',
      centered: true,
      onOk: async () => {
        return await approveInOutBound.runAsync({ id: data?.id, inOutBoundStatus: 4 }, () => {
          onClose()
          fetchList()
        })
      },
    })
  }, [approveInOutBound, data?.id, fetchList, modal, onClose])

  const handelCancel = useCallback(() => {
    modal.confirm({
      title: '您确定取消出库吗？',
      centered: true,
      onOk: async () => {
        return await approveInOutBound.runAsync({ id: data?.id, inOutBoundStatus: 9 }, () => {
          onClose()
          fetchList()
        })
      },
    })
  }, [approveInOutBound, data?.id, fetchList, modal, onClose])

  return (
    <Drawer
      title="详情"
      visible={visible}
      onClose={onClose}
      width={960}
      className={styles.checkDrawer}
    >
      <div className={styles.main}>
        <div className={styles.content}>
          <SubTitle style={{ marginBottom: 14 }}>基础信息</SubTitle>
          <Basic data={InOutBoundDetail} />

          <SubTitle style={{ marginBottom: 14, marginTop: 20 }}>物料信息</SubTitle>
          <Table
            columns={detailColumns}
            dataSource={InOutBoundDetail?.materialList || []}
            rowKey="id"
            total={InOutBoundDetail?.materialList?.length || 0}
            pagination={false}
            order
          />
        </div>
      </div>
      <div className={styles.operation}>
        {InOutBoundDetail?.inOutBoundStatus === 1 && InOutBoundDetail?.isStorekeeper && (
          <Button type="primary" onClick={handlePass}>
            通过
          </Button>
        )}
        {InOutBoundDetail?.inOutBoundStatus === 1 && InOutBoundDetail?.isStorekeeper && (
          <Button onClick={handelNoPass}>不通过</Button>
        )}
        {InOutBoundDetail?.inOutBoundStatus === 1 && InOutBoundDetail?.isRefuse && (
          <Button onClick={handelCancel}>取消</Button>
        )}
      </div>
      {contextHolder}
    </Drawer>
  )
}
export default Detail
