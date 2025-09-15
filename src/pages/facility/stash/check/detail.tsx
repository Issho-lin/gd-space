/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:18:39
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Modal, SubTitle, Table } from '@/components'
import styles from './detail.module.less'
import { checkColumns, useColumns } from './const'
import Basic from './basic'
import { useCallback, useEffect } from 'react'
import { useApi, useTable } from '@/hooks'
import { Row } from 'antd'

type PropsType = {
  visible: boolean
  onClose: () => void
  data?: any
  fetchList: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, data, fetchList }) => {
  const { page, pageNum, pageSize, setPage } = useTable()
  const addColumns = useColumns(data)

  const {
    StashCheck: { useInventoryPlanApi },
  } = useApi('Facility')
  const {
    materialTotal,
    inventoryMaterial,
    inventoryLoading,
    fetchInventoryMaterial,
    exportInventoryMaterielExcel,
    dispathApprovalInventoryPlan,
  } = useInventoryPlanApi()

  useEffect(() => {
    fetchInventoryMaterial({ ...page, inventoryPlanId: data?.id })
  }, [data?.id, fetchInventoryMaterial, page])

  const onExport = useCallback(() => {
    exportInventoryMaterielExcel.run({ inventoryPlanId: data?.id })
  }, [data?.id, exportInventoryMaterielExcel])

  const [modal, contextHolder] = Modal.useModal()

  const handlePass = useCallback(() => {
    modal.confirm({
      title: '审批通过后系统将自动调整盘点差异项，是否确认审批通过？',
      centered: true,
      onOk: async () => {
        return await dispathApprovalInventoryPlan.runAsync({ id: data?.id, planApproveStatus: 1 }, () => {
          fetchList()
          onClose()
        })
      },
    })
  }, [data?.id, dispathApprovalInventoryPlan, fetchList, modal, onClose])

  const handelNoPass = useCallback(() => {
    modal.confirm({
      title: '您确定需要不通过吗？',
      centered: true,
      onOk: async () => {
        return await dispathApprovalInventoryPlan.runAsync({ id: data?.id, planApproveStatus: 2 }, () => {
          fetchList()
          onClose()
        })
      },
    })
  }, [data?.id, dispathApprovalInventoryPlan, fetchList, modal, onClose])

  return (
    <Drawer
      title="详情"
      open={visible}
      onClose={onClose}
      width={960}
      className={styles.checkDrawer}
    >
      <div className={styles.main}>
        <div className={styles.content}>
          <SubTitle style={{ marginBottom: 14 }}>基础信息</SubTitle>
          <Basic data={data} />
          {data?.inventoryResults && data?.inventoryResults?.length > 0 && (
            <>
              <SubTitle style={{ marginBottom: 14 }}>盘点结果</SubTitle>
              <Table
                columns={checkColumns}
                dataSource={data?.inventoryResults}
                rowKey="id"
                total={0}
                pagination={false}
              />
            </>
          )}
          <Row justify="space-between" style={{ marginBottom: 14, marginTop: 20 }}>
            <SubTitle>物料信息</SubTitle>
            <Button type="primary" onClick={onExport} loading={exportInventoryMaterielExcel.loading}>
              导出
            </Button>
          </Row>
          <Table
            columns={addColumns}
            dataSource={inventoryMaterial}
            rowKey="id"
            current={pageNum}
            pageSize={pageSize}
            onPageChange={setPage}
            total={materialTotal}
            order
            loading={inventoryLoading}
          />
        </div>
      </div>
      {data?.planApproveStatus === 0 && data?.isApprover === 1 && (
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
