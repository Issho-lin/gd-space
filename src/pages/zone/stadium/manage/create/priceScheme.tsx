import { Button, ButtonSeries, ColorPicker, Drawer, SubTitle } from '@components'
import { Col, Form, type FormInstance, Input, InputNumber, message, Row } from 'antd'
// import { useMemo } from 'react'
import EditTable from './editTable'
import styles from './index.module.less'
import { useApi } from '@hooks'
import { useEffect, useRef } from 'react'

interface PriceSchemeProps {
  visible: boolean
  onClose?: () => void
  form: FormInstance
  onSubmit?: (values: any) => void
  venueId?: number
  planId?: number
  confirmLoading?: boolean
}

const PriceScheme: React.FC<PriceSchemeProps> = ({
  visible,
  onClose,
  form,
  onSubmit,
  venueId,
  planId,
  confirmLoading,
}) => {
  const {
    ZoneStadium: { useStadiumPriceSchemeApi },
  } = useApi('Zone')
  const { getStadiumAreaTimeRangeList, columns, records } = useStadiumPriceSchemeApi()

  useEffect(() => {
    if (visible && venueId) {
      getStadiumAreaTimeRangeList({ venueId, planId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, venueId, planId])

  const tableRef = useRef<any>()

  const onFinish = (values: any) => {
    const res = tableRef.current.getValues()
    console.log(res)
    const timeAreas = res.map((item) => {
      const row = { timeId: item.timeId, areaPrices: [] as any[] }
      const areaIds = Object.keys(item).filter((k) => !isNaN(Number(k)))
      areaIds.forEach((id) => {
        row.areaPrices.push({ areaId: +id, price: item[id] })
      })
      return row
    })

    const validateData = timeAreas.map((item) => item.areaPrices).flat()
    if (
      validateData.some(
        (item) => item.price < 0 || Number(Number(item.price).toFixed(2)) < Number(item.price),
      )
    ) {
      message.info('价格必须是>=0，且保存小数点后最多2位的正数，请详细检查')
      return
    }
    console.log(validateData)
    onSubmit?.({ ...values, timeAreas })
  }

  return (
    <Drawer
      title={planId ? '编辑价格方案' : '新增价格方案'}
      open={visible}
      onClose={onClose}
      width={1000}
      footer={
        <Row justify="center">
          <ButtonSeries>
            <Button size="large" style={{ width: 130 }} onClick={onClose}>
              取消
            </Button>
            <Button
              size="large"
              style={{ width: 130, marginLeft: 12 }}
              type="primary"
              onClick={() => form.submit()}
              loading={confirmLoading}
            >
              确定
            </Button>
          </ButtonSeries>
        </Row>
      }
    >
      <Form
        form={form}
        onFinish={onFinish}
        labelCol={{ span: 6 }}
        wrapperCol={{ span: 16 }}
        style={{ marginTop: 40 }}
      >
        <Row>
          <Col span={24}>
            <Form.Item
              labelCol={{ span: 3 }}
              wrapperCol={{ span: 20 }}
              label="价格方案名称"
              name="planName"
              rules={[{ required: true }]}
            >
              <Input placeholder="输入价格方案名称" maxLength={50} showCount />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="优先级" name="planLevel" rules={[{ required: true }]}>
              <InputNumber placeholder="输入优先级" style={{ width: '100%' }} min={0} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="方案颜色" name="planColor" rules={[{ required: true }]}>
              <ColorPicker />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label="备注"
              name="planDesc"
              labelCol={{ span: 3 }}
              wrapperCol={{ span: 20 }}
            >
              <Input.TextArea rows={6} placeholder="输入备注" maxLength={200} showCount />
            </Form.Item>
          </Col>
        </Row>
      </Form>
      <SubTitle style={{ marginTop: 40, marginBottom: 20 }}>价格明细</SubTitle>
      {/* <Tabs items={items} /> */}
      <div className={styles.tips}>
        提醒：类似EXCEL的编辑方式，可批量复制粘贴。如果价格为空则表示不可预订。价格必须大于0，并将最多保留两位小数。
      </div>
      <EditTable ref={tableRef} columns={columns} records={records} />
    </Drawer>
  )
}
export default PriceScheme
