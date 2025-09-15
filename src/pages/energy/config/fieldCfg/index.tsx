import MainWithCard from '@/layouts/withCard'
import styles from './index.module.less'
import { Back, Button, Form, Table } from '@/components'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useColumn } from '@hooks'
import type { EnergyCfg } from '@/api/energy'
import { fieldColumn } from './const'
import { useLocation } from 'react-router-dom'
import CreateField, { FieldType } from './create'
const FieldManage: React.FC = () => {
  const location = useLocation()
  const { useEnergyFormFieldCfgApi } = useApi('EnergyCfg')
  const { list, queryFormFieldApi, createFormFieldApi, deleteFormFieldApi, updateFormFieldApi } =
    useEnergyFormFieldCfgApi()

  const [createForm] = Form.useForm()
  const [visible, setVisible] = useState<boolean>(false)
  const [editId, setEditId] = useState<number>()

  const onCancel = useCallback(() => {
    setVisible(false)
    setEditId(undefined)
    createForm.resetFields()
  }, [createForm])
  const onFinish = useCallback(
    (values: FieldType) => {
      if (location.state.projectId === undefined) return
      const params = {
        ...values,
        projectId: location.state.projectId,
        options: (values.options ?? []).map((v) => ({ ...v, optionName: v.optionVal })),
      }
      const onSuccess = () => {
        onCancel()
        fetchList()
      }
      if (editId) {
        updateFormFieldApi.run({ ...params, id: editId }, onSuccess)
      } else {
        createFormFieldApi.run(params, onSuccess)
      }
    },
    [createFormFieldApi.run, updateFormFieldApi.run, location, editId],
  )

  const onEdit = useCallback(
    (record: EnergyCfg.ResEnergyFieldList) => {
      setVisible(true)
      setEditId(record.id)
      const setValues = {
        initializeType: record.initializeType,
        fieldName: record.fieldName,
        fieldCode: record.fieldCode,
        fieldType: record.fieldType,
        unit: record.unit,
        options: (record.options ?? []).map((v) => ({ optionVal: v.optionVal })),
      }
      createForm.setFieldsValue(setValues)
    },
    [createForm],
  )
  const onDelete = useCallback(
    (id: number) => {
      const onSuccess = () => fetchList()
      deleteFormFieldApi.run({ id }, onSuccess)
    },
    [deleteFormFieldApi.run],
  )
  const onClick = useCallback(
    (action: string, record: EnergyCfg.ResEnergyFieldList) => {
      switch (action) {
        case 'edit':
          onEdit(record)
          break
        case 'delete':
          onDelete(record.id)
          break
        default:
          break
      }
    },
    [onEdit, onDelete],
  )
  const [columns] = useColumn({
    _columns: fieldColumn,
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 320,
    onClick: onClick,
  })

  const fetchList = useCallback(() => {
    if (location.state.projectId === undefined) return
    queryFormFieldApi.run({ projectId: location.state.projectId })
  }, [queryFormFieldApi.run, location])
  useEffect(() => {
    fetchList()
  }, [fetchList])

  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back dir="rtl" text="字段管理" />
          <Button.Group>
            <Button onClick={() => setVisible(true)}>新增</Button>
          </Button.Group>
        </div>
      }
      mainClassName={styles.main}
    >
      <Table
        order
        rowKey="id"
        loading={queryFormFieldApi.loading || deleteFormFieldApi.loading}
        dataSource={list}
        columns={columns}
        pagination={false}
      />
      <CreateField
        visible={visible}
        editId={editId}
        form={createForm}
        confirmLoading={createFormFieldApi.loading}
        onCancel={onCancel}
        onFinish={onFinish}
      />
    </MainWithCard>
  )
}
export default FieldManage
