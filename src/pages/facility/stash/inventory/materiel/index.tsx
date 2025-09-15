/*
 * @Author: liuyue
 * @Date:  2023-06-29 10:48:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:23:05
 * @Description:库存物料
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, Table, Form, FuncButton, Button } from '@/components'
import { _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import FilterForm from './filter'
import styles from './index.module.less'
import EditModel from './edit'
import LockModel from './lockNum'
import Main from '@/layouts/main'

const Materiel: React.FC = () => {
  const {
    StashMaterielInventory: { useMaterielInventoryApi },
  } = useApi('Facility')
  const {
    total,
    materielPages,
    loading,
    fetchMaterielPages,
    dispatchUpdataMateriel,
    exportMateriel,
    materielStatistics,
    fetchMaterielStatisticsApi,
  } = useMaterielInventoryApi()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    fetchMaterielPages({ ...page, ...filters })
  }, [fetchMaterielPages, filters, page])

  const onExport = useCallback(() => {
    exportMateriel.run({ ...filters })
  }, [exportMateriel, filters])

  useEffect(() => {
    fetchMaterielStatisticsApi({ ...filters })
  }, [fetchMaterielStatisticsApi, filters])

  //编辑
  const [editVisible, setEditVisible] = useState(false)
  const [editForm] = Form.useForm()
  const [editData, setEditData] = useState<any>({})

  const onEditCancel = useCallback(() => {
    editForm.resetFields()
    setEditVisible(false)
  }, [editForm])

  const onEditFinsin = useCallback(
    (v) => {
      dispatchUpdataMateriel.run(v, () => {
        editForm.resetFields()
        setEditVisible(false)
        setPage((p) => ({ ...p }))
      })
    },
    [dispatchUpdataMateriel, editForm, setPage],
  )

  //查看锁定数量
  const [lockVisible, setLockVisible] = useState(false)
  const [lockData, setLockData] = useState<any>({})

  const onLockCancel = useCallback(() => {
    setLockVisible(false)
  }, [])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'edit') {
        console.log(record)
        setEditVisible(true)
        setEditData(record)
        editForm.setFieldsValue(record)
        return
      }

      if (type === 'lockNum') {
        setLockVisible(true)
        setLockData(record)
        return
      }
    },
    [editForm],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'lockNum'],
    fixed: 'right',
    onClick: handleAction,
    width: 170,
  })

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportMateriel.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <div className={styles.MaterielStatic}>
        <div className={styles.item}>库存总数：{materielStatistics}</div>
      </div>
      <Table
        columns={columns}
        dataSource={materielPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />

      <EditModel
        visible={editVisible}
        onCancel={onEditCancel}
        onEditFinsin={onEditFinsin}
        editData={editData}
        form={editForm}
        confirmLoading={dispatchUpdataMateriel.loading}
      />

      <LockModel visible={lockVisible} onCancel={onLockCancel} data={lockData} />
    </Main>
  )
}
export default Materiel
