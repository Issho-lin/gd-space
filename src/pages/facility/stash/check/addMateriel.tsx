/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-21 15:38:53
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Modal, Table } from '@/components'
import { Input, TreeSelect } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useTable } from '@/hooks'
import { useColumns } from './const'

type PropsType = {
  visible: boolean
  onClose: () => void
  onFinish: (v: any, r: any) => void
  storehouseId?: number
  selectedKeys?: number[]
}

const AddMateriel: React.FC<PropsType> = ({
  visible,
  onClose,
  onFinish,
  storehouseId,
  selectedKeys,
}) => {
  const addColumns = useColumns({})

  const {
    StashClassify: { useStashClassifyApi },
  } = useApi('Facility')
  const { stashClassifyTree, getStashClassifyTree } = useStashClassifyApi()

  useEffect(() => {
    getStashClassifyTree({})
  }, [getStashClassifyTree])

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const {
    StashMaterielInventory: { useMaterielInventoryApi },
  } = useApi('Facility')
  const { total, materielPages, fetchMaterielPages, loading } = useMaterielInventoryApi()

  useEffect(() => {
    if (!storehouseId) return
    if (visible) {
      fetchMaterielPages({ ...page, ...filters, storehouseId })
    }
  }, [fetchMaterielPages, filters, page, storehouseId, visible])

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
  const [selectedRow, setSelectedRow] = useState<any[]>([])

  useEffect(() => {
    setSelectedRowKeys(selectedKeys || [])
    setSelectedRow((P) => P.filter((item: any) => selectedKeys?.includes(item.materialId)))
  }, [selectedKeys])

  useEffect(() => {
    console.log(page, filters)
  }, [filters, page])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const handleReset = () => {
    filterForm.resetFields()
    onSearch()
  }

  const onRowSelect = useCallback((row, selected) => {
    if (selected) {
      setSelectedRowKeys((keys) => [...keys, row.materialId])

      setSelectedRow((rows) => [...rows, row])
    } else {
      setSelectedRowKeys((keys) => {
        return keys.filter((k) => k !== row.materialId)
      })

      setSelectedRow((rows) => {
        return rows.filter((r) => r.materialId !== row.materialId)
      })
    }
  }, [])

  const onStaffSelectAll = useCallback((selected, selectedRows, changeRows) => {
    console.log(selected, selectedRows, changeRows)

    if (selected) {
      setSelectedRowKeys(selectedRows.map((item: any) => item.materialId))
      setSelectedRow(selectedRows)
    } else {
      setSelectedRowKeys([])
      setSelectedRow([])
    }
  }, [])

  const onAddFinish = useCallback(() => {
    onFinish(selectedRowKeys, selectedRow)
  }, [onFinish, selectedRow, selectedRowKeys])

  return (
    <Modal visible={visible} title={'选择物料'} width={800} onCancel={onClose} onOk={onAddFinish}>
      <div style={{ display: 'flex', marginBottom: '16px' }}>
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="searchKey">
            <Input placeholder="物料名称/编码" style={{ width: 190 }} />
          </Form.Item>
          <Form.Item name="classificationId">
            <TreeSelect
              showSearch
              style={{ width: 180 }}
              placeholder="请选择物料分类"
              dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
              allowClear
              treeDefaultExpandAll
              treeData={stashClassifyTree as any[]}
              fieldNames={{ label: 'classificationName', value: 'id' }}
            />
          </Form.Item>
        </Form>

        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </ButtonSeries>
      </div>

      <Table
        columns={addColumns}
        dataSource={materielPages}
        rowKey="materialId"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
        rowSelection={{
          type: 'checkbox',
          onSelect: onRowSelect,
          selectedRowKeys,
          onSelectAll: onStaffSelectAll,
          hideSelectAll: false,
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          padding: '10px 0',
          fontSize: '14px',
        }}
      >
        <span>已选({selectedRowKeys.length})</span>
        <span
          onClick={() => {
            setSelectedRowKeys([])
            setSelectedRow([])
          }}
          style={{
            color: '#1890ff',
            cursor: 'pointer',
            marginLeft: '6px',
          }}
        >
          清除全部
        </span>
      </div>
    </Modal>
  )
}
export default AddMateriel
