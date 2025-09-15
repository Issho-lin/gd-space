/*
 * @Author: linqibin
 * @Date: 2024-11-04 08:39:10
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-17 11:10:25
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Table } from '@components'
import { Form, InputNumber, Modal, Radio, Row, Tabs } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import styles from './index.module.less'
import { useApi, useColumn } from '@hooks'
import { fifthColumns } from './const'
import PriceScheme from './priceScheme'

interface FifthStepProps {
  categoryTabs: { key: string; tabKey: string; label: string }[]
  venueId?: number
}

const FifthStep: React.FC<FifthStepProps> = ({ categoryTabs, venueId }) => {
  const {
    ZoneStadium: { useStadiumPriceSchemeApi },
  } = useApi('Zone')
  const {
    getStadiumPriceSchemePages,
    total,
    schemePages,
    loading,
    addStadiumPriceScheme,
    addLoading,
    updateStadiumPriceScheme,
    updateLoading,
    deleteStadiumPriceScheme,
    batchDeleteStadiumPriceScheme,
    copyStadiumPriceScheme,
    copyLoading,
  } = useStadiumPriceSchemeApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  useEffect(() => {
    if (venueId) {
      getStadiumPriceSchemePages({ ...page, venueId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, venueId])

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])

  const [visible, setVisible] = useState(false)
  const [planId, setPlanId] = useState<number>()
  const [form] = Form.useForm()

  const onAdd = () => {
    setVisible(true)
    setPlanId(undefined)
    form.resetFields()
  }

  const onEdit = (record: (typeof schemePages)[0]) => {
    setVisible(true)
    setPlanId(record.planId)
    form.setFieldsValue({
      planName: record.planName,
      planLevel: record.planLevel,
      planDesc: record.planDesc,
      planColor: record.planColor ?? '',
    })
  }

  const [copyForm] = Form.useForm()
  const copyType = Form.useWatch('copyType', copyForm)

  const [showCopy, setShowCopy] = useState(false)

  const onCopy = (record: (typeof schemePages)[0]) => {
    setShowCopy(true)
    copyForm.resetFields()
    setPlanId(record.planId)
  }

  const onCopyFinish = (values: any) => {
    console.log(values)
    if (!planId) {
      return
    }
    copyStadiumPriceScheme({ ...values, planId }, () => {
      setPage((p) => ({ ...p, pageNum: 1 }))
      setShowCopy(false)
    })
  }

  const onDelete = async (record: (typeof schemePages)[0]) => {
    const code = await deleteStadiumPriceScheme({ planId: record.planId })
    if (code !== 200) {
      return
    }
    if (schemePages.length === 1 && page.pageNum > 1) {
      setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
    } else {
      setPage((p) => ({ ...p }))
    }
  }

  const onActions = async (actionType: string, record: (typeof schemePages)[0]) => {
    if (actionType === 'edit') {
      onEdit(record)
    } else if (actionType === 'delete') {
      await onDelete(record)
    } else if (actionType === 'copy') {
      onCopy(record)
    }
  }

  const [columns] = useColumn({
    _columns: fifthColumns,
    actions: ['copy', 'edit', 'delete'],
    width: 140,
    fixed: 'right',
    onClick: onActions,
  })

  const onSubmit = (values: any) => {
    if (!venueId) return
    if (planId) {
      updateStadiumPriceScheme({ ...values, venueId, planId }, () => {
        setVisible(false)
        setPage((p) => ({ ...p }))
      })
    } else {
      addStadiumPriceScheme({ ...values, venueId }, () => {
        setVisible(false)
        setPage((p) => ({ ...p, pageNum: 1 }))
      })
    }
  }

  const [modal, contextHolder] = Modal.useModal()

  const onBatchDelete = () => {
    modal.confirm({
      centered: true,
      title: `即将删除${selectedRowKeys.length}个方案，您确定要删除吗？`,
      onOk: async () => {
        const code = await batchDeleteStadiumPriceScheme({ planIds: selectedRowKeys })
        if (code === 200) {
          setPage((p) => ({ ...p, pageNum: 1 }))
          setSelectedRowKeys([])
        }
      },
    })
  }

  const { getStadiumAreaTimeRangeList, priceList } = useStadiumPriceSchemeApi()

  useEffect(() => {
    if (showCopy && venueId) {
      getStadiumAreaTimeRangeList({ venueId, planId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCopy, venueId, planId])

  const minPrice = useMemo(() => {
    return Math.min(...priceList)
  }, [priceList])

  return (
    <>
      <div style={{ maxWidth: 1200, margin: 'auto', width: '100%' }}>
        <Tabs items={categoryTabs} />
        <Row style={{ marginTop: 20, marginBottom: 20 }}>
          <ButtonSeries>
            <Button type="primary" onClick={onAdd}>
              新增
            </Button>
            <Button type="primary" disabled={!selectedRowKeys.length} onClick={onBatchDelete}>
              删除
            </Button>
          </ButtonSeries>
        </Row>
        <div className={styles.tips}>提醒：优先级数字越大，方案采用优先级越高。</div>
        <Table
          order
          rowKey="planId"
          columns={columns}
          dataSource={schemePages}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          total={total}
          loading={loading}
          rowSelection={{
            type: 'checkbox',
            onChange: setSelectedRowKeys as any,
            selectedRowKeys,
          }}
        />
      </div>
      <PriceScheme
        form={form}
        visible={visible}
        onClose={() => setVisible(false)}
        venueId={venueId}
        onSubmit={onSubmit}
        planId={planId}
        confirmLoading={addLoading || updateLoading}
      />
      <Modal
        open={showCopy}
        onCancel={() => setShowCopy(false)}
        title="复制方案"
        onOk={() => copyForm.submit()}
        confirmLoading={copyLoading}
      >
        <Form form={copyForm} style={{ width: '80%', margin: 'auto' }} onFinish={onCopyFinish}>
          <Form.Item initialValue={1} name="copyType">
            <Radio.Group>
              <Row align="middle" justify="center" style={{ marginBottom: 26 }}>
                <Radio value={1} style={{ lineHeight: '32px' }}>
                  按原方案价格的{' '}
                  <Form.Item
                    initialValue={100}
                    rules={[{ required: copyType === 1, message: ' ' }]}
                    noStyle
                    name="pricePercentage"
                  >
                    <InputNumber addonAfter="%" min={0} style={{ width: 120 }} />
                  </Form.Item>{' '}
                  进行复制
                </Radio>
              </Row>
              <Row align="middle">
                <Radio value={2} style={{ lineHeight: '32px' }}>
                  按原方案价格减{' '}
                  <Form.Item
                    initialValue={0}
                    rules={[{ required: copyType === 2, message: ' ' }]}
                    noStyle
                    name="priceReduce"
                  >
                    <InputNumber addonAfter="元" min={0} max={minPrice} style={{ width: 120 }} />
                  </Form.Item>{' '}
                  进行复制
                </Radio>
              </Row>
            </Radio.Group>
          </Form.Item>
        </Form>
      </Modal>
      {contextHolder}
    </>
  )
}
export default FifthStep
