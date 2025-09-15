import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useTable, useColumn, useApi } from '@/hooks'
import { NewTitle, FuncButton, Table, Form } from '@/components'
import { Modal } from 'antd'

import Filter from './filter'
import { _column } from './const'
import type { FieldType } from './create'
import AddEnergyCharge from './create'
import { DefaultValuesContext } from '..'
import dayjs from 'dayjs'

const EnergyChargeCfg: React.FC = () => {
  const [modal, contextHolder] = Modal.useModal()
  const { projectId, updateList } = useContext(DefaultValuesContext)

  const { useEnergyChargeCfgApi } = useApi('EnergyCfg')
  const { total, pageData, queryEnergyApi, addEnergyApi, updateEnergyApi, deleteEnergyApi } =
    useEnergyChargeCfgApi()

  const [filterForm] = Form.useForm()
  const { page, setPage, filters, updateFilters } = useTable(filterForm)

  const fetchList = useCallback(() => {
    if (projectId) {
      queryEnergyApi.run({ projectId, ...page, ...filters })
    }
  }, [filters, page, projectId, queryEnergyApi.run])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onSearch = useCallback(() => {
    updateFilters()
  }, [updateFilters])

  const onReset = useCallback(() => {
    filterForm.resetFields()
    updateFilters()
  }, [filterForm, updateFilters])

  const [addForm] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const [editId, setEditId] = useState()

  const onAction = (action: string, record: any) => {
    switch (action) {
      case 'edit':
        setVisible(true)

        const timeList: any[] = []
        record?.statisticalTimePeriod?.split(',')?.forEach((item: any, idx: number) => {
          timeList[idx] = {
            period: [dayjs(item?.split('-')?.[0], 'HH'), dayjs(item?.split('-')?.[1], 'HH')],
          }
        })

        addForm.setFieldsValue({
          ...record,
          customDays: record?.customDays?.split(','),
          statisticalTimePeriod: timeList,
          timePeriodPrice: parseInt(record?.timePeriodPrice, 10),
        })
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
    showCount: 5,
    _columns: _column,
    actions: ['edit', 'delete'],
    onClick: onAction,
    fixed: 'right',
    width: 120,
    deleteTip: () => {
      return '此操作将永久删除该统计时段，确定吗？'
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

  const { energyList } = useContext(DefaultValuesContext)
  const energyOptions = useMemo(() => {
    return energyList?.map((v) => {
      return {
        label: v.typeName,
        value: v.id,
        measureType: v.measureType,
        unit: v.basicUnitKwh,
      }
    })
  }, [energyList])

  return (
    <>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={() => setVisible(true)} />}>
        <Filter
          form={filterForm}
          onSearch={onSearch}
          onReset={onReset}
          energyOptions={energyOptions}
        />
      </NewTitle>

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

      <AddEnergyCharge
        form={addForm}
        visible={visible}
        onCancel={onCancel}
        onFinish={onFinish}
        confirmLoading={false}
        energyOptions={energyOptions}
        id={editId}
      />
      {contextHolder}
    </>
  )
}
export default EnergyChargeCfg
