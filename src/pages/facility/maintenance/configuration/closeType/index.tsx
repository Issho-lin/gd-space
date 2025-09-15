import { NewTitle, FuncButton, Table } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { Form } from '@/components'
import AddForm from './addForm'
import { useCallback, useEffect, useState } from 'react'
import { QUERY_BASE } from './const'
const CloseType: React.FC = () => {
  const [form] = Form.useForm()
  const { page, pageNum, pageSize, setPage } = useTable()
  const [visible, setVisible] = useState<boolean>(false)
  const [editId, setEditId] = useState<number>()
  const {
    MaintenanceType: { useMaintenanceTypeApi },
  } = useApi('Facility')
  const { total, loading, typePages, fetchMaintenanceTypePages, createOrUpdateTypeApi, deleteTypeApi } =
    useMaintenanceTypeApi()
  useEffect(() => {
    fetchMaintenanceTypePages({ ...page, ...QUERY_BASE })
  }, [fetchMaintenanceTypePages, page])
  const onFuncClick = () => setVisible(true)
  const onDetail = useCallback(
    (id: number, record: any) => {
      setEditId(id)
      form.setFieldsValue(record)
      setVisible(true)
    },
    [form],
  )
  const onCancel = useCallback(() => {
    setVisible(false)
    setEditId(undefined)
    form.resetFields()
  }, [form])
  const onDelete = useCallback(
    (id: number) => {
      const params = { id }
      console.log('删除保养管理 关闭类型', params)
      deleteTypeApi(params, () => {
        onCancel()
        fetchMaintenanceTypePages({ ...page, ...QUERY_BASE })
      })
    },
    [fetchMaintenanceTypePages, deleteTypeApi, onCancel, page],
  )
  const onFinish = useCallback(
    (values: any) => {
      const params = { ...values, id: editId, ...QUERY_BASE }
      console.log('添加关闭类型(保养管理)', params)
      createOrUpdateTypeApi.run(params, () => {
        onCancel()
        fetchMaintenanceTypePages({ ...page, ...QUERY_BASE })
      })
    },
    [editId, fetchMaintenanceTypePages, page, onCancel, createOrUpdateTypeApi],
  )
  const [columns] = useColumn({
    _columns: [
      {
        key: 'typeName',
        title: '关闭类型',
        ellipsis: true,
      },
    ],
    actions: ['edit', 'delete'],
    onClick: (actionType: string, record: any) => {
      if (actionType === 'edit') onDetail(record.id, record)
      if (actionType === 'delete') onDelete(record.id)
    },
    width: 180,
    fixed: 'right',
  })
  return (
    <>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onFuncClick} />} />
      <AddForm
        form={form}
        visible={visible}
        onClose={onCancel}
        onFinish={onFinish}
        editId={editId}
        confirmLoading={createOrUpdateTypeApi.loading}
      />
      <Table
        columns={columns}
        dataSource={typePages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />
    </>
  )
}
export default CloseType
