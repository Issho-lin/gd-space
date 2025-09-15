/*
 * @Author: linqibin
 * @Date: 2021-12-06 18:12:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 10:33:13
 * @Description: 房屋数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Button, Form, Table, FuncButton, NewTitle } from '@/components'
import { _columns } from './const'
import { useApi, useColumn, useResize } from '@/hooks'
import { AddForm } from './addForm'
import { EditForm } from './editForm'
import FilterForm from './filterForm'
import { withImport } from '@/hoc'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
const Import = withImport(<Button type="primary">导入</Button>)
const House: React.FC = () => {
  const { t } = useTranslation('platform')
  const [size] = useResize()
  const { useHouseApi } = useApi('House')
  const { useFetchProjectOptionsApi } = useApi('Common')
  const {
    fetchHouseList,
    total,
    houseList,
    dispatchAddOrUpdateHouse,
    dispatchDeleteHouse,
    loading,
    confirmLoading,
  } = useHouseApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [showDrawer, setShowDrawer] = useState(false)
  const [houseId, setHouseId] = useState<number>()
  const [filterForm] = Form.useForm()
  const [addForm] = Form.useForm()
  const [houseForm] = Form.useForm()
  const [clientForm] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchHouseList({
      ...page,
      ...filters,
    })
  }, [fetchHouseList, page, filters])
  // 编辑
  const handleEdit = useCallback(
    (record) => {
      setHouseId(record.houseId)
      setShowDrawer(true)
      houseForm.setFieldsValue(record)
      clientForm.setFieldsValue({
        houseClientUpdateRequestList: record.clientPageVOList.map((item: any) => ({
          clientId: item.clientId,
          clientName: item.clientName,
          clientType: item.clientType,
          clientCertificateType: item.clientCertificateType,
          clientCertificateCode: item.clientCertificateCode,
          gender: item.gender,
          mobile: item.mobile,
        })),
      })
    },
    [clientForm, houseForm],
  )
  // 删除
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteHouse(
        {
          houseId: record.houseId,
        },
        {
          onSuccess: fetchList,
        },
      )
    },
    [dispatchDeleteHouse, fetchList],
  )
  // 表格操作
  const handleTableActions = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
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
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    width: size < 1800 ? 110 : 85,
    actions: ['edit', 'delete'],
    onClick: handleTableActions,
    fixed: 'right',
  })
  // 新增编辑提交
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateHouse(
        {
          ...values,
          houseId,
          isAddResident: undefined,
        },
        {
          onSuccess: () => {
            fetchList()
            setShowModal(false)
          },
        },
      )
    },
    [dispatchAddOrUpdateHouse, fetchList, houseId],
  )
  // 条件查询
  const onFilterFinish = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])
  // 新增
  const handleAdd = useCallback(() => {
    setShowModal(true)
    setHouseId(undefined)
  }, [])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'import']}
            render={{
              import: <Import module="house" icon="import" onSuccess={fetchList} />,
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  {t('$新增$')}
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} projectOptions={projectOptions} />
        <Button type="primary" onClick={onFilterFinish} icon="search">
          {t('$查询$')}
        </Button>
      </NewTitle>

      <Table
        columns={columns}
        dataSource={houseList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        scrollX={1300}
        loading={loading}
      />
      <AddForm
        form={addForm}
        showModal={showModal}
        projectOptions={projectOptions}
        onFinish={onFinish}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => addForm.submit()}
        confirmLoading={confirmLoading}
      />
      <EditForm
        houseForm={houseForm}
        clientForm={clientForm}
        projectOptions={projectOptions}
        onHouseEditFinish={onFinish}
        onClientEditFinish={onFinish}
        visible={showDrawer}
        onClose={() => setShowDrawer(false)}
      />
    </Main>
  )
}
export default House
