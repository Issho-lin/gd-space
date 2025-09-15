import { Form, FuncButton, Modal, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import DetailLayout from '@/layouts/detail'
import { Input, Rate, Row } from 'antd'
import { useEffect, useState } from 'react'

const SupplierType: React.FC = () => {
  const {
    AssetSupplier: { useAssetSupplierTypeApi },
  } = useApi('Facility')
  const {
    total,
    supplierTypePage,
    getSupplierTypePage,
    addOrEditSupplierType,
    deleteSupplierType,
    loading
  } = useAssetSupplierTypeApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getSupplierTypePage({ ...page })
  }, [getSupplierTypePage, page])

  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()

  const [id, setId] = useState<number>()

  const onFinish = (value: any) => {
    addOrEditSupplierType.run(
      {
        ...value,
        id,
      },
      (type) => {
        if (type === 'add') {
          setPage((p) => ({ ...p, pageNum: 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
        setVisible(false)
      },
    )
  }

  const onAdd = () => {
    setVisible(true)
  }

  const onActions = (type: string, record: typeof supplierTypePage[0]) => {
    if (type === 'edit') {
      setId(record.id)
      form.setFieldsValue({
        typeName: record.typeName,
        grade: record.grade,
      })
      setVisible(true)
    } else if (type === 'delete') {
      deleteSupplierType(
        {
          id: record.id,
        },
        () => {
          if (page.pageNum > 1 && supplierTypePage.length === 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setPage((p) => ({ ...p }))
          }
        },
      )
    }
  }
  //   表格配置
  const [columns] = useColumn({
    _columns: [
      {
        key: 'typeName',
        title: '类型名称',
        ellipsis: true,
      },
      {
        key: 'grade',
        title: '供应商等级',
        ellipsis: true,
        render: (v: number) => {
          return <Rate value={v} disabled />
        },
      },
      {
        key: 'creatorName',
        title: '操作人',
      },
    ],
    fixed: 'right',
    width: 140,
    actions: ['edit', 'delete'],
    onClick: onActions,
  })

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setId(undefined)
    }
  }, [form, visible])
  return (
    <DetailLayout title="类型管理">
      <Row justify="end" style={{ marginBottom: 16 }}>
        <FuncButton code={['add']} onClick={onAdd} />
      </Row>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={supplierTypePage}
        total={total}
        onPageChange={setPage}
        current={page.pageNum}
        pageSize={page.pageSize}
        loading={loading}
      />
      <Modal
        forceRender={false}
        open={visible}
        onCancel={() => setVisible(false)}
        title="新增类型"
        onOk={() => form.submit()}
        confirmLoading={addOrEditSupplierType.loading}
      >
        <Form
          form={form}
          onFinish={onFinish}
          // layoutMode="vertical"
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        >
          <Form.Item label="类型名称" name="typeName" rules={[{ required: true }]}>
            <Input placeholder="请输入类型名称" autoComplete="off" maxLength={50} />
          </Form.Item>
          <Form.Item label="供应商等级" name="grade" rules={[{ required: true }]}>
            <Rate style={{ transform: 'translate(10px, -3px)' }} />
          </Form.Item>
        </Form>
      </Modal>
    </DetailLayout>
  )
}
export default SupplierType
