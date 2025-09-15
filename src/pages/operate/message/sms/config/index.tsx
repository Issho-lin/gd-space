import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { operatorColumns } from '../const'
import { Switch } from 'antd'
import { useEffect, useState } from 'react'
import AddOperator from './add'

const OperatorConfig: React.FC = () => {
  const { useSmsProviderApi } = useApi('SMS')
  const {
    getSmsProviderList,
    SmsProviderList,
    loading,
    addSmsProviderList,
    updateSmsProviderList,
    changeSmsProviderStatus,
  } = useSmsProviderApi()

  useEffect(() => {
    getSmsProviderList()
  }, [getSmsProviderList])

  const [form] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)

  const [id, setId] = useState<number>()

  const onAdd = () => {
    setShowAdd(true)
    setId(undefined)
    form.resetFields()
  }

  const onActions = (type: string, record: typeof SmsProviderList[0]) => {
    if (type === 'edit') {
      setId(record.id)
      setShowAdd(true)
      form.setFieldsValue({
        type: record.type,
        name: record.name,
        appKey: record.appKey,
        appSecret: record.appSecret,
        remark: record.remark,
        signature: record.signature,
        status: !!record.status,
      })
    }
  }

  const onChangeStatus = (record: typeof SmsProviderList[0]) => {
    changeSmsProviderStatus.run(
      {
        id: record.id,
        status: record.status === 1 ? 0 : 1,
      },
      getSmsProviderList,
    )
  }

  const [columns] = useColumn({
    _columns: [
      ...operatorColumns,
      {
        key: 'status',
        title: '是否启用',
        render: (v: number, record: typeof SmsProviderList[0]) => (
          <Switch checked={!!v} onChange={() => onChangeStatus(record)} />
        ),
      },
    ],
    actions: ['edit'],
    width: 120,
    fixed: 'right',
    onClick: onActions,
  })

  const onFinish = (values: any) => {
    if (id) {
      updateSmsProviderList.run(
        {
          ...values,
          id,
          status: values.status ? 1 : 0,
        },
        () => {
          getSmsProviderList()
          setShowAdd(false)
        },
      )
      return
    }
    addSmsProviderList.run(
      {
        ...values,
        status: values.status ? 1 : 0,
      },
      () => {
        getSmsProviderList()
        setShowAdd(false)
      },
    )
  }

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  添加运营商
                </Button>
              ),
            }}
          />
        }
      />
      <Table rowKey="id" columns={columns} dataSource={SmsProviderList} scrollY={400} loading={loading || changeSmsProviderStatus.loading}/>
      <AddOperator
        id={id}
        form={form}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        onFinish={onFinish}
        confirmLoading={addSmsProviderList.loading || updateSmsProviderList.loading}
      />
    </>
  )
}
export default OperatorConfig
