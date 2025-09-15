/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-29 18:41:16
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Modal, Table } from '@/components'
import { Input, TreeSelect } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useTable } from '@/hooks'
import { addColumns } from './const'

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
  selectedKeys,
  storehouseId,
}) => {
  const {
    StashClassify: { useStashClassifyApi },
    StashExpire: { useExpireMaterialAllList },
  } = useApi('Facility')
  const { stashClassifyTree, getStashClassifyTree } = useStashClassifyApi()

  useEffect(() => {
    getStashClassifyTree({})
  }, [getStashClassifyTree])

  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const { expireMaterialAllList, getExpireMaterialAllList, total, loading } = useExpireMaterialAllList()

  useEffect(() => {
    if (visible) {
      getExpireMaterialAllList({ ...filters, storehouseId, pageNum, pageSize })
    }
  }, [filters, getExpireMaterialAllList, pageNum, pageSize, storehouseId, visible])

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
  const [selectedRow, setSelectedRow] = useState<any[]>([])

  useEffect(() => {
    setSelectedRowKeys(selectedKeys || [])
    setSelectedRow((P) => P.filter((item: any) => selectedKeys?.includes(item.id)))
  }, [selectedKeys])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const handleReset = useCallback(() => {
    filterForm.resetFields()
    onSearch()
  }, [filterForm, onSearch])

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

  useEffect(() => {
    if (!visible) {
      handleReset()
    }
  }, [handleReset, visible])

  return (
    <Modal visible={visible} title={'选择物料'} width={800} onCancel={onClose} onOk={onAddFinish}>
      <div style={{ display: 'flex', marginBottom: '16px' }}>
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="searchValue">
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
              popupMatchSelectWidth={false}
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
        dataSource={expireMaterialAllList}
        rowKey="materialId"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        rowSelection={{
          type: 'checkbox',
          onSelect: onRowSelect,
          selectedRowKeys,
          onSelectAll: onStaffSelectAll,
          hideSelectAll: false,
        }}
        loading={loading}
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
