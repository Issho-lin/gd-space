/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:18:05
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Modal, SubTitle, Table } from '@/components'
import styles from './detail.module.less'
import { detailColumns } from './const'
import Basic from './basic'
import { useCallback } from 'react'
import type { ResScrapPages } from '@/api/facility/stash/scrap'
import { useApi } from '@/hooks'

type PropsType = {
  visible: boolean
  onClose: () => void
  data?: ResScrapPages
  fetchList: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, data, fetchList }) => {
  const {
    StashScrap: { useStashScrapApi },
  } = useApi('Facility')
  const { postScrapApproval } = useStashScrapApi()

  const [modal, contextHolder] = Modal.useModal()

  const handlePass = useCallback(() => {
    modal.confirm({
      title: '是否确认审批通过？',
      centered: true,
      onOk: async () => {
        if (!data) {
          return
        }
        return await postScrapApproval(
          {
            id: data.id,
            recordStatus: 2,
          },
          () => {
            onClose()
            fetchList()
          },
        )
      },
    })
  }, [data, fetchList, modal, onClose, postScrapApproval])

  const handelNoPass = useCallback(() => {
    modal.confirm({
      title: '是否确认审批不通过？',
      centered: true,
      onOk: async () => {
        if (!data) {
          return
        }
        return await postScrapApproval(
          {
            id: data.id,
            recordStatus: 3,
          },
          () => {
            onClose()
            fetchList()
          },
        )
      },
    })
  }, [data, fetchList, modal, onClose, postScrapApproval])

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
            dataSource={data?.scrapMaterialList || []}
            rowKey="id"
            total={data?.scrapMaterialList?.length || 0}
            pagination={false}
            order
          />
        </div>
      </div>
      {data?.recordStatus === 1 && data?.isApprover === 1 && (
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
