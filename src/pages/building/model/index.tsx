/*
 * @Author: linqibin
 * @Date: 2024-03-11 17:54:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 15:00:38
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { FuncButton, NewTitle, SelectWithCache, Table } from '@components'
import SearchForm from './search'
import { Divider, Form, Row } from 'antd'
import { useApi, useColumn } from '@hooks'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import CreateForm from './create'

const ThingModel: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    Device: { useDeviceApi },
  } = useApi('Buildings')
  const { productOp, fetchProductOp } = useDeviceApi()

  //产品
  useEffect(() => {
    fetchProductOp({
      categoryId: 'machine_room_dynamic',
      subCategoryId: 'machine_dynamic_system',
      status: 1,
    })
  }, [fetchProductOp])

  const {
    ThingModel: { useThingModelApi },
  } = useApi('Buildings')
  const {
    getMonitorGroupPages,
    groupPages,
    total,
    loading,
    addMonitorGroup,
    updateMonitorGroup,
    deleteMonitorGroup,
    getGroupMonitorList,
  } = useThingModelApi()

  const [projectId, setProjectId] = useState()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [productCode, setProductCode] = useState<string>()

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => searchForm.getFieldsValue(), {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    if (!projectId) return
    getMonitorGroupPages({
      ...page,
      ...queryParams,
      projectId,
    })
  }, [getMonitorGroupPages, page, projectId, queryParams])

  const [showCreate, setShowCreate] = useState(false)
  const [form] = Form.useForm()
  const [isEdit, setIsEdit] = useState(false)
  const [id, setId] = useState<number>()
  const [childId, setChildId] = useState<number>()

  const onCreate = () => {
    setShowCreate(true)
    setIsEdit(false)
    setProductCode(undefined)
  }

  const onEdit = async (record: (typeof groupPages)[0]) => {
    setIsEdit(true)
    setShowCreate(true)
    setId(record.id)
    setChildId(record.childId)
    setProductCode(record.productCode)
    console.log(record)
    const res = await getGroupMonitorList({ id: record.childId ?? record.id })
    form.setFieldsValue({
      groupName: record.groupName,
      childName: record.childName,
      relatedList: res,
    })
  }

  const onDelete = (record: (typeof groupPages)[0]) => {
    console.log(record)
    deleteMonitorGroup.run({ id: record.childId ?? record.id }, () => {
      if (page.pageNum > 1 && groupPages.length === 1) {
        setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
    })
  }

  const onActions = (type: string, record: (typeof groupPages)[0]) => {
    if (type === 'edit') {
      onEdit(record)
    } else if (type === 'delete') {
      onDelete(record)
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 160,
    onClick: onActions,
  })

  const onFinish = (values: any) => {
    if (isEdit) {
      updateMonitorGroup.run(
        {
          ...values,
          projectId,
          id,
          childId,
          relatedList: values.relatedList.map((item) => ({
            dataItemCode: item.dataItemCode,
            productCode: item.productCode,
            sort: item.sort,
            isHide: item.isHide,
          })),
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowCreate(false)
        },
      )
    } else {
      addMonitorGroup.run(
        {
          ...values,
          projectId,
          relatedList: values.relatedList.map((item) => ({
            dataItemCode: item.dataItemCode,
            productCode: item.productCode,
          })),
        },
        () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
          setShowCreate(false)
        },
      )
    }
  }

  return (
    <Main>
      <Row>
        <SelectWithCache
          options={projectOptions}
          initValue={true}
          value={projectId}
          onChange={setProjectId}
          cacheKey="selectedCache_building_project"
        />
      </Row>
      <Divider style={{ marginBottom: 0 }} />
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onCreate} />}>
        <SearchForm form={searchForm} productOp={productOp} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={groupPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <CreateForm
        form={form}
        visible={showCreate}
        onCancel={() => setShowCreate(false)}
        onFinish={onFinish}
        projectId={projectId}
        productCode={productCode}
        childId={childId}
        isEdit={isEdit}
        confirmLoading={addMonitorGroup.loading || updateMonitorGroup.loading}
      />
    </Main>
  )
}
export default ThingModel
