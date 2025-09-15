import { Button, ButtonSeries, Modal, Table } from '@components'
import { Row, Tabs, Form, InputNumber, Checkbox, Input } from 'antd'
import { useEffect, useState } from 'react'
import styles from './index.module.less'
import { useApi, useColumn } from '@hooks'
import { thirdColumns } from './const'

interface ThirdStepProps {
  categoryTabs: { key: string; tabKey: string; label: string }[]
  venueId?: number
}

const ThirdStep: React.FC<ThirdStepProps> = ({ categoryTabs, venueId }) => {
  const {
    ZoneStadium: { useStadiumAreaApi },
  } = useApi('Zone')
  const {
    getStadiumAreaPages,
    records,
    total,
    loading,
    addStadiumArea,
    addLoading,
    updateStadiumArea,
    updateLoading,
    deleteStadiumArea,
    activeStadiumArea,
    batchDeleteStadiumArea,
  } = useStadiumAreaApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])

  useEffect(() => {
    if (!venueId) return
    getStadiumAreaPages({
      ...page,
      venueId,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, venueId])

  const [visible, setVisible] = useState(false)

  const [form] = Form.useForm()

  const [areaId, setAreaId] = useState<number>()

  const onAdd = () => {
    setVisible(true)
    setAreaId(undefined)
  }

  const onEdit = (record: (typeof records)[0]) => {
    setVisible(true)
    setAreaId(record.areaId)
    form.setFieldsValue({
      areaName: record.areaName,
      bookingLimit: record.bookingLimit,
      displayOrder: record.displayOrder,
      orderRepeat: !!record.orderRepeat,
    })
  }

  const onDelete = async (record: (typeof records)[0]) => {
    const code = await deleteStadiumArea({ areaId: record.areaId })
    if (code !== 200) {
      return
    }
    if (records.length === 1 && page.pageNum > 1) {
      setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
    } else {
      setPage((p) => ({ ...p }))
    }
  }

  const onActions = (actionType: string, record: (typeof records)[0]) => {
    if (actionType === 'edit') {
      onEdit(record)
    } else if (actionType === 'delete') {
      onDelete(record)
    }
  }

  const [columns] = useColumn({
    _columns: thirdColumns,
    actions: ['edit', 'delete'],
    width: 140,
    fixed: 'right',
    onClick: onActions,
  })

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const [modal, contextHolder] = Modal.useModal()

  const onActivate = (areaStatus: number) => {
    modal.confirm({
      centered: true,
      title: `即将${areaStatus === 1 ? '启用' : '禁用'}${selectedRowKeys.length}个场地，您确定要${
        areaStatus === 1 ? '启用' : '禁用'
      }吗？`,
      onOk: async () => {
        const code = await activeStadiumArea({ areaStatus, areaIds: selectedRowKeys })
        if (code === 200) {
          setPage((p) => ({ ...p }))
          setSelectedRowKeys([])
        }
      },
    })
  }

  const onBatchDelete = () => {
    modal.confirm({
      centered: true,
      title: `即将删除${selectedRowKeys.length}个场地，您确定要删除吗？`,
      onOk: async () => {
        const code = await batchDeleteStadiumArea({ areaIds: selectedRowKeys })
        if (code === 200) {
          setPage((p) => ({ ...p, pageNum: 1 }))
          setSelectedRowKeys([])
        }
      },
    })
  }

  const onFinish = (values: any) => {
    console.log(values)
    if (!venueId) return
    if (areaId) {
      updateStadiumArea(
        {
          ...values,
          orderRepeat: 1,
          venueId,
          areaId,
        },
        () => {
          setVisible(false)
          setPage((p) => ({ ...p }))
        },
      )
      return
    }
    addStadiumArea(
      {
        ...values,
        orderRepeat: 1,
        venueId,
      },
      () => {
        setVisible(false)
        setPage((p) => ({ ...p, pageNum: 1 }))
      },
    )
  }
  return (
    <>
      <div style={{ maxWidth: 1200, margin: 'auto', width: '100%' }}>
        <Tabs items={categoryTabs} />
        <Row style={{ marginTop: 20, marginBottom: 20 }}>
          <ButtonSeries showCount={4}>
            <Button type="primary" onClick={onAdd}>
              新增
            </Button>
            <Button type="primary" disabled={!selectedRowKeys.length} onClick={onBatchDelete}>
              删除
            </Button>
            <Button type="primary" disabled={!selectedRowKeys.length} onClick={() => onActivate(1)}>
              启用
            </Button>
            <Button type="primary" disabled={!selectedRowKeys.length} onClick={() => onActivate(0)}>
              禁用
            </Button>
          </ButtonSeries>
        </Row>
        <div className={styles.tips}>提醒：新增场地后会默认保持在启用状态。</div>
        <Table
          order
          rowKey="areaId"
          columns={columns}
          dataSource={records}
          loading={loading}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          rowSelection={{
            type: 'checkbox',
            onChange: setSelectedRowKeys as any,
            selectedRowKeys,
          }}
        />
      </div>
      <Modal
        title={areaId ? '编辑场地' : '新增场地'}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={addLoading || updateLoading}
      >
        <Form form={form} onFinish={onFinish} labelCol={{ span: 7 }} wrapperCol={{ span: 14 }}>
          <Form.Item label="场地名称" name="areaName" rules={[{ required: true }]}>
            <Input maxLength={20} showCount />
          </Form.Item>
          <Form.Item label="预定上限数量" name="bookingLimit" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="显示顺序号" name="displayOrder" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            label={<></>}
            // valuePropName="checked"
            name="orderRepeat"
            colon={false}
            labelCol={{ span: 3 }}
            initialValue={true}
          >
            <Checkbox checked={true}>如遇顺序号重复则后续顺序号自动加1</Checkbox>
          </Form.Item>
        </Form>
      </Modal>
      {contextHolder}
    </>
  )
}
export default ThirdStep
