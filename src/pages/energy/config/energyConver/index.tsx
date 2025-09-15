import { useCallback, useContext, useEffect, useState } from 'react'
import { useApi, useColumn } from '@/hooks'
import { NewTitle, FuncButton, Table, Form } from '@/components'
import { _column } from './const'
import modal from 'antd/es/modal'
import type { FieldType } from './create'
import AddEnergyConver from './create'
import { DefaultValuesContext } from '..'

const EnergyConverCfg: React.FC = () => {
  const { useEnergyConverCfgApi } = useApi('EnergyCfg')
  const { total, pageData, queryEnergyApi, addEnergyApi, updateEnergyApi, deleteEnergyApi } =
    useEnergyConverCfgApi()
  const { projectId, updateList } = useContext(DefaultValuesContext)

  const [addForm] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const [editId, setEditId] = useState()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const fetchList = useCallback(() => {
    if (projectId) {
      queryEnergyApi.run({ projectId, ...page })
    }
  }, [page, projectId, queryEnergyApi.run])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onAdd = useCallback(() => {
    setVisible(true)
    setEditId(undefined)
  }, [])

  const onAction = (action: string, record: any) => {
    switch (action) {
      case 'edit':
        setVisible(true)
        addForm.setFieldsValue({ ...record })
        setEditId(record?.id)
        break
      case 'delete':
        const onSuccess = () => fetchList()
        deleteEnergyApi.run({ id: record.id }, onSuccess)
        break
      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns: _column,
    actions: ['edit', 'delete'],
    onClick: onAction,
    fixed: 'right',
    width: 120,
    disabled: (actionType: string, record: any) => {
      return !!(actionType === 'delete' && record.isInitialization === 1)
    },
  })

  const onCancel = useCallback(() => {
    setVisible(false)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])

  const onFinish = useCallback(
    (values: FieldType) => {
      if (!projectId) {
        return
      }
      const onSuccess = () => {
        onCancel()
        fetchList()
        updateList?.()
      }
      const params = { ...values, projectId }
      console.log(values)
      if (!!values?.id) {
        updateEnergyApi.run(params, onSuccess)
      } else {
        addEnergyApi.run(params, onSuccess)
      }
    },
    [addEnergyApi.run, fetchList, onCancel, projectId, updateEnergyApi.run, updateList],
  )

  return (
    <>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />} />
      <Table
        order
        rowKey="idx"
        dataSource={pageData}
        columns={columns}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
      />

      <AddEnergyConver
        form={addForm}
        visible={visible}
        onCancel={onCancel}
        onFinish={onFinish}
        id={editId}
      />
    </>
  )
}
export default EnergyConverCfg
