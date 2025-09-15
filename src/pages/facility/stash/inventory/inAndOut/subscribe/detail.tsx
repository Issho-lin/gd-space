/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:56:41
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Modal, SubTitle, Table } from '@/components'
import styles from './detail.module.less'
import { detailColumns, detailColumns2 } from './const'
import Basic from './basic'
import { useCallback, useEffect, useMemo } from 'react'
import { useApi } from '@/hooks'

type PropsType = {
  visible: boolean
  onClose: () => void
  data?: any
  fetchList: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, data, fetchList }) => {
  const {
    StashSubscribe: { useStashSubscribeApi },
  } = useApi('Facility')
  const { postStashSubscribeAudit, getStashSubscribeById, stashSubscribeDetail } =
    useStashSubscribeApi()

  useEffect(() => {
    if (data.id) {
      getStashSubscribeById(data.id)
    }
  }, [data.id, getStashSubscribeById])

  const [modal, contextHolder] = Modal.useModal()

  const handlePass = useCallback(() => {
    modal.confirm({
      title: '是否确认审批通过？',
      centered: true,
      onOk: async () => {
        return await postStashSubscribeAudit.runAsync({ id: data?.id, status: 1 }, () => {
          onClose()
          fetchList()
        })
      },
    })
  }, [modal, postStashSubscribeAudit, data?.id, onClose, fetchList])

  const handelNoPass = useCallback(() => {
    modal.confirm({
      title: '您确定审批不通过吗？',
      centered: true,
      onOk: async () => {
        return await postStashSubscribeAudit.runAsync({ id: data?.id, status: 2 }, () => {
          onClose()
          fetchList()
        })
      },
    })
  }, [modal, postStashSubscribeAudit, data?.id, onClose, fetchList])

  const dataSource1 = useMemo(() => {
    return stashSubscribeDetail?.materialList?.filter((item: any) => item.type === 0) ?? []
  }, [stashSubscribeDetail?.materialList])

  const dataSource2 = useMemo(() => {
    return stashSubscribeDetail?.materialList?.filter((item: any) => item.type === 1) ?? []
  }, [stashSubscribeDetail?.materialList])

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

          <SubTitle style={{ marginBottom: 14, marginTop: 20 }}>标准物料</SubTitle>
          <Table
            columns={detailColumns}
            dataSource={dataSource1}
            rowKey="id"
            total={dataSource1.length}
            pagination={false}
            order
          />

          <SubTitle style={{ marginBottom: 14, marginTop: 20 }}>库外物料</SubTitle>
          <Table
            columns={detailColumns2}
            dataSource={dataSource2}
            rowKey="id"
            total={dataSource2.length}
            pagination={false}
            order
          />
        </div>
      </div>
      {stashSubscribeDetail?.isAuditor && stashSubscribeDetail?.status === 0 && (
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
