/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 09:09:51
 * @Description: 设备巡检标准
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useReducer, useState } from 'react'
import { Form, FuncButton, Button, Table, NewTitle } from '@/components'
import { useColumns } from '../../const'
import { AddForm } from './form'
import { useApi, useColumn, useResize } from '@/hooks'
import SearchForm from './search'
interface IProps {
  loadData: (options: any) => void
  options: any[]
  projectOptions: OptionsType[]
}
const InspectionDeviceStd: React.FC<IProps> = ({ loadData, options, projectOptions }) => {
  const [size] = useResize()
  const {
    InspectionStd: { useInspectionItemApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    inspectionItemPages,
    fetchInspectionItemPages,
    deleteInspectionItem,
    createOrUpdateInspectionItem,
  } = useInspectionItemApi()
  const [filterForm] = Form.useForm()
  const [addForm] = Form.useForm()
  const [title, setTitle] = useState<string>('')
  const [categoryId, setCategoryId] = useState<number[]>()
  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<number>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})

  // 获取列表
  const fetchList = useCallback(async () => {
    return await fetchInspectionItemPages({
      ...page,
      ...filters,
      inspectionItemsType: 2, // 空间
      inspectionObjectId: filters.inspectionObjectId?.[filters.inspectionObjectId.length - 1],
    })
  }, [fetchInspectionItemPages, filters, page])
  // 新增
  const handleAdd = () => {
    setShowModal(true)
    setId(undefined)
    setTitle('新增空间检查项')
  }
  // 编辑
  const handleEdit = useCallback(
    (record) => {
      function getclassId(target: any, cache: number[] = []) {
        cache.push(target.id)
        if (target.hasChild) {
          getclassId(target.children[0], cache)
        }
      }
      setShowModal(true)
      setId(record.id)
      const res: number[] = []
      if (record.classificationList) {
        getclassId(record.classificationList?.[0], res)
      }
      setCategoryId([...res])
      addForm.setFieldsValue({
        ...record,
        rangeVal: record.inputType === 2 ? `${record?.valueMin},${record?.valueMax}` : undefined,
        judgeOption: record.inputType === 1 ? record.params : undefined,
        inspectionTypeId: { value: record.inspectionTypeId, label: record.inspectionTypeName },
        inspectionObjectId: res,
      })
    },
    [addForm],
  )

  // 删除
  const handleDelete = useCallback(
    (record) => {
      deleteInspectionItem(
        {
          id: record.id,
        },
        () => {
          if (inspectionItemPages.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            updateFilters()
          }
        },
      )
    },
    [inspectionItemPages.length, deleteInspectionItem, page.pageNum],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          setTitle('编辑空间检查项')
          break
        case 'overview':
          handleEdit(record)
          setTitle('查看空间检查项')
          break
        case 'delete':
          handleDelete(record)
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit],
  )

  // 配置表格操作项
  const [columns] = useColumn({
    _columns: useColumns(),
    width: size < 1800 ? 110 : 85,
    actions: ['overview', 'edit', 'delete'],
    onClick: handleTableAction,
    fixed: 'right',
  })

  // 条件查询
  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  // 新增编辑表单提交
  const onFinish = useCallback(
    (values) => {
      console.log('编辑OR新增-空间检查项', values)
      createOrUpdateInspectionItem.run(
        {
          ...values,
          id,
          inspectionItemsType: 2,
        },
        () => {
          if (inspectionItemPages.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            updateFilters()
          }
          setShowModal(false)
          addForm.resetFields()
        },
      )
    },
    [createOrUpdateInspectionItem, id, addForm, inspectionItemPages, page.pageNum],
  )

  useEffect(() => {
    fetchList()
  }, [fetchList])

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  新增空间检查项
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={filterForm} onSearch={onSearch} loadData={loadData} options={options} />
      </NewTitle>
      <Table
        rowKey={'id'}
        columns={columns}
        dataSource={inspectionItemPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <AddForm
        form={addForm}
        visible={showModal}
        title={title}
        onFinish={onFinish}
        projectList={options}
        projectOptions={projectOptions}
        categoryId={categoryId}
        onCancel={() => {
          setTitle('')
          setShowModal(false)
        }}
        onOk={() => {
          addForm.submit()
        }}
        confirmLoading={createOrUpdateInspectionItem.loading}
      />
    </>
  )
}
export default InspectionDeviceStd
