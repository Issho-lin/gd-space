/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-21 14:50:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, SubTitle, Table } from '@/components'
import styles from './detail.module.less'
import { useCheckColumns } from './const'
import Basic from './basic'
import { useCallback, useEffect } from 'react'
import { useApi, useTable } from '@/hooks'
import { message } from 'antd'

type PropsType = {
  visible: boolean
  onClose: () => void
  data?: any
  fetchList: () => void
}

const CheckForm: React.FC<PropsType> = ({ visible, onClose, data, fetchList }) => {
  const {
    StashCheck: { useInventoryPlanApi },
  } = useApi('Facility')
  const {
    exportInventoryMaterielExcel,
    checkMaterial,
    setCheckMaterial,
    fetchInventoryMaterialList,
    stagingInventoryCheck,
    submitInventoryCheck,
  } = useInventoryPlanApi()

  const { pageNum, pageSize, setPage } = useTable()

  const inventoryNumChange = useCallback(
    (e: any, record: any) => {
      console.log(e.target.value, record)

      if (e.target.value === '') {
        message.error('请输入盘点数量')
        return
      }

      setCheckMaterial((p: any) => {
        return p.map((item: any) => {
          if (item.materialId === record.materialId) {
            return {
              ...item,
              inventoryQty: parseInt(e.target.value?.slice(0, 6), 10),
            }
          }
          return item
        })
      })
    },
    [setCheckMaterial],
  )

  const addColumns = useCheckColumns(inventoryNumChange)

  useEffect(() => {
    if (!data?.id) return
    fetchInventoryMaterialList({ inventoryPlanId: data?.id })
  }, [data?.id, fetchInventoryMaterialList])

  const onStagingInventoryCheck = useCallback(() => {
    stagingInventoryCheck({ id: data?.id, inventoryMaterials: checkMaterial }, () => {
      onClose()
      fetchList()
    })
  }, [checkMaterial, data?.id, fetchList, onClose, stagingInventoryCheck])

  const onSubmitInventoryCheck = useCallback(() => {
    submitInventoryCheck({ id: data?.id, inventoryMaterials: checkMaterial }, () => {
      onClose()
      fetchList()
    })
  }, [checkMaterial, data?.id, fetchList, onClose, submitInventoryCheck])

  const onExport = useCallback(() => {
    exportInventoryMaterielExcel({ inventoryPlanId: data?.id })
  }, [data?.id, exportInventoryMaterielExcel])

  return (
    <Drawer
      title="盘点"
      visible={visible}
      onClose={onClose}
      width={960}
      className={styles.checkDrawer}
    >
      <div className={styles.main}>
        <div className={styles.content}>
          <SubTitle style={{ marginBottom: 14 }}>基础信息</SubTitle>
          <Basic data={data} />
          <SubTitle style={{ marginBottom: 14, marginTop: 20 }}>
            物料信息
            <Button type="primary" style={{ position: 'absolute', right: 0 }} onClick={onExport}>
              导出
            </Button>
          </SubTitle>
          <Table
            columns={addColumns}
            dataSource={checkMaterial}
            rowKey="id"
            total={checkMaterial?.length || 0}
            current={pageNum}
            pageSize={pageSize}
            onPageChange={setPage}
          />
        </div>

        <div className={styles.operation}>
          <Button type="primary" onClick={onSubmitInventoryCheck}>
            提交
          </Button>
          <Button type="primary" onClick={onStagingInventoryCheck}>
            暂存
          </Button>
          <Button onClick={onClose}>取消</Button>
        </div>
      </div>
    </Drawer>
  )
}
export default CheckForm
