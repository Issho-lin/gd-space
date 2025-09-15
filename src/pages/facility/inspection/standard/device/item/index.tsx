/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 09:04:59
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
import type { AssetClassify } from '@/api/facility'
import type { ResAssetLedgerBaseInfo } from '@/api/facility/asset/ledger'
function reconcileClassify(
  classificationList: ResAssetLedgerBaseInfo['classificationList'],
  ids: number[] = [],
) {
  for (const item of classificationList) {
    ids.push(item.id)
    if (item.children) {
      reconcileClassify(item.children, ids)
    }
  }
}
interface IProps {
  assetClassifyTree: AssetClassify.ResAssetClassifyTree[]
  projectOptions: OptionsType[]
}
const InspectionDeviceStd: React.FC<IProps> = ({ assetClassifyTree, projectOptions }) => {
  const [filterForm] = Form.useForm()
  const [editForm] = Form.useForm()
  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<number>()
  const [title, setTitle] = useState<string>('')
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
      inspectionItemsType: 1, // 设备
      inspectionObjectId: filters.inspectionObjectId?.[filters.inspectionObjectId.length - 1],
    })
  }, [fetchInspectionItemPages, filters, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  // 添加新的
  const handleAdd = useCallback(() => {
    setShowModal(true)
    setId(undefined)
    setTitle('新增设备检查项')
  }, [])
  // 编辑OR详情
  const handleEdit = useCallback(
    (record) => {
      setShowModal(true)
      setId(record.id)
      const inspectionObjectId: number[] = []
      reconcileClassify(record.classificationList ?? [], inspectionObjectId)
      editForm.setFieldsValue({
        ...record,
        inspectionObjectId,
        rangeVal: record.inputType === 2 ? `${record?.valueMin},${record?.valueMax}` : undefined,
        judgeOption: record.inputType === 1 ? record.params : undefined,
      })
    },
    [editForm],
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
          setTitle('编辑设备检查项')
          break
        case 'delete':
          handleDelete(record)
          break
        case 'overview':
          handleEdit(record)
          setTitle('查看设备检查项')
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
    deleteTip: (record: any) => `确认删除【${record.stdName}】吗？`,
  })
  // 条件查询
  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 新增编辑表单提交
  const onFinish = useCallback(
    (values) => {
      const params = {
        ...values,
        id,
        inspectionItemsType: 1,
      }
      createOrUpdateInspectionItem.run(params, () => {
        if (inspectionItemPages.length === 1 && page.pageNum > 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          updateFilters()
        }
        setShowModal(false)
        editForm.resetFields()
      })
    },
    [createOrUpdateInspectionItem, id, editForm, inspectionItemPages, page],
  )

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  新增设备检查项
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={filterForm} onSearch={onSearch} assetClassifyTree={assetClassifyTree} />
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
        title={title}
        form={editForm}
        visible={showModal}
        onFinish={onFinish}
        projectOptions={projectOptions}
        assetClassifyTree={assetClassifyTree}
        onCancel={() => {
          setTitle('')
          setShowModal(false)
          editForm.resetFields()
        }}
        onOk={() => {
          editForm.submit()
        }}
        confirmLoading={createOrUpdateInspectionItem.loading}
      />
    </>
  )
}
export default InspectionDeviceStd
