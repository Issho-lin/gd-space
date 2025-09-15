import { useCallback, useContext, useEffect, useState } from 'react'
import { useApi, useColumn } from '@/hooks'
import { NewTitle, FuncButton, Table, Form } from '@/components'
import { useEnergyTypeFliterColumns as useFilters } from './const'
import AddEnergyType from './create'
import type { EnergyCfg } from '@/api/energy'
import type { FieldType } from './create'
import { DefaultValuesContext } from '../index'
const EnergyTypeCfg: React.FC = () => {
  const { useEnergyTypeCfgApi } = useApi('EnergyCfg')
  const { pageData, queryEnergyApi, updateEnergyApi, deleteEnergyApi } = useEnergyTypeCfgApi()
  const { projectId, updateList } = useContext(DefaultValuesContext)
  const [metric, setMetric] = useState<number>(-1)
  const fetchList = useCallback(() => {
    if (projectId) {
      queryEnergyApi.run({ projectId, measureType: metric === -1 ? undefined : metric })
    }
  }, [queryEnergyApi.run, projectId, metric])
  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [editId, setEditId] = useState<number>()
  const onAction = (action: string, record: EnergyCfg.ResEnergyType) => {
    switch (action) {
      case 'edit':
        setEditId(record.id)
        setVisible(true)
        addForm.setFieldsValue({ ...record })
        break
      case 'delete':
        const onSuccess = () => fetchList()
        deleteEnergyApi.run({ id: record.id }, onSuccess)
        break
      default:
        break
    }
  }
  const onFilter = (v: number) => {
    setMetric(v)
  }
  const [columns] = useColumn({
    _columns: useFilters({ onFilter }),
    actions: ['edit', 'delete'],
    onClick: onAction,
    fixed: 'right',
    disabled: (actionType: string, record: EnergyCfg.ResEnergyType) => {
      if (actionType === 'delete' && record.isDefault) {
        return true
      } else {
        return false
      }
    },
  })

  const [addForm] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const onCancel = useCallback(() => {
    setVisible(false)
    setEditId(undefined)
    addForm.resetFields()
  }, [addForm])
  const onFinish = useCallback(
    (values: FieldType) => {
      const onSuccess = () => {
        onCancel()
        fetchList()
        updateList?.()
      }
      if (projectId !== undefined) {
        const params = { ...values, projectId, id: editId }
        updateEnergyApi.run(params, onSuccess)
      }
    },
    [updateEnergyApi.run, projectId, editId],
  )
  return (
    <>
      <NewTitle
        renderOperate={<FuncButton code={['add']} onClick={() => setVisible(true)} />}
      ></NewTitle>
      <Table
        order
        rowKey="id"
        loading={queryEnergyApi.loading || deleteEnergyApi.loading}
        dataSource={pageData}
        columns={columns}
        pagination={false}
      />
      <AddEnergyType
        form={addForm}
        editId={editId}
        visible={visible}
        onCancel={onCancel}
        onFinish={onFinish}
        confirmLoading={updateEnergyApi.loading}
      />
    </>
  )
}
export default EnergyTypeCfg
