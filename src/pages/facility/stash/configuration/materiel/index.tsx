/*
 * @Author: liuyue
 * @Date: 2023-07-07 18:15:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:46:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import Tree from './tree'
import SearchForm from './search'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import { withImport } from '@/hoc'
import AddMateriel from './add'
import styles from './index.module.less'

const Import = withImport(
  <Button type="primary" icon="import">
    导入
  </Button>,
)

const Materiel: React.FC = () => {
  const {
    StashMateriel: { useMaterialApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    materialPages,
    fetchMaterialPages,
    dispatchAddOrUpdataMaterial,
    dispathcDeleteMaterial,
    exportStashMaterielExcel,
  } = useMaterialApi()

  // 新增
  const [showAdd, setShowAdd] = useState(false)
  // 新增表单对象
  const [addForm] = Form.useForm()
  // 编辑id
  const [id, setId] = useState<number>()

  // 列表-分页
  const [searchForm] = Form.useForm()
  // 查询参数
  const [params, getParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  // 分类id
  const [classificationId, setClassificationId] = useState<string>()
  // 是否易耗品
  const [isConsumables, setIsConsumables] = useState(-1)
  useEffect(() => {
    fetchMaterialPages({
      ...params,
      ...page,
      classificationIds: classificationId,
      isConsumables: isConsumables === -1 ? undefined : isConsumables,
    })
  }, [page, params, classificationId, fetchMaterialPages, isConsumables])

  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'isConsumables',
        title: '易耗品',
        filters: [
          {
            label: '是',
            value: 1,
          },
          {
            label: '否',
            value: 0,
          },
        ],
        filterVal: isConsumables,
        onFilter: (v: any) => {
          setIsConsumables(v)
        },
        render: (v: number) => (v === 1 ? '是' : '否'),
      },
    ],
  })

  const onFinish = (values: any) => {
    dispatchAddOrUpdataMaterial.run(
      {
        ...values,
        id: id,
      },
      () => {
        setShowAdd(false)
        if (id) {
          setId(undefined)
          setPage((p) => ({ ...p }))
        } else {
          setPage((p) => ({ ...p, pageNum: 1 }))
        }
      },
    )
  }

  // 删除
  const onDelete = (record: any) => {
    dispathcDeleteMaterial(
      {
        id: record.id,
      },
      () => {
        if (page.pageNum > 1 && materialPages.length === 1) {
          setPage((p) => ({
            ...p,
            pageNum: p.pageNum - 1,
          }))
        } else {
          setPage((p) => ({ ...p }))
        }
      },
    )
  }

  const onAction = (type: string, record: any) => {
    switch (type) {
      case 'edit':
        setId(record.id)
        setShowAdd(true)
        addForm.setFieldsValue({ ...record, unitOfMeas: parseInt(record.unitOfMeas, 10) })
        break
      case 'delete':
        onDelete(record)
        break
      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 160,
    onClick: onAction,
    deleteTip: (record) => {
      return `确认删除${record.materialClassificationName}吗?`
    },
  })

  // 功能按钮点击事件
  const onFuncClick = (key: string) => {
    switch (key) {
      case 'add':
        if (classificationId && !classificationId.includes(',')) {
          addForm.setFieldsValue({
            materialClassification: classificationId,
          })
        }
        setShowAdd(true)
        break
      case 'export':
        exportStashMaterielExcel({
          ...params,
        })
        break

      default:
        break
    }
  }

  // 查询
  const onSearch = () => {
    getParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }
  // 重置
  const onReset = () => {
    searchForm.resetFields()
    getParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  return (
    <div className={styles.stashMateriel}>
      <div className={styles.tree}>
        <Tree onCheck={(v) => setClassificationId(v.join(','))} />
      </div>

      <div className={styles.content}>
        <NewTitle
          renderOperate={
            <FuncButton
              onClick={onFuncClick}
              code={['add', 'import', 'export']}
              render={{
                import: (
                  <Import
                    module="facilityStashMaterial"
                    onSuccess={() =>
                      setPage((p) => ({
                        ...p,
                        pageNum: 1,
                      }))
                    }
                  />
                ),
              }}
            />
          }
        >
          <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
        </NewTitle>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={materialPages}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          total={total}
          order
          loading={loading}
        />

        <AddMateriel
          visible={showAdd}
          onCancel={() => setShowAdd(false)}
          form={addForm}
          id={id}
          onFinish={onFinish}
          confirmLoading={dispatchAddOrUpdataMaterial.loading}
        />
      </div>
    </div>
  )
}

export default Materiel
