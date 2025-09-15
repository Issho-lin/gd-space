/*
 * @Author: linqibin
 * @Date: 2024-11-04 08:39:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-15 10:33:05
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Modal, Table } from '@components'
import { Row, Tabs, Form, TimePicker, Col } from 'antd'
import { useEffect, useState } from 'react'
import styles from './index.module.less'
import { useApi, useColumn } from '@hooks'
import { fourthColumns, timeRange } from './const'
import dayjs from 'dayjs'

interface FourthStepProps {
  categoryTabs: { key: string; tabKey: string; label: string }[]
  venueId?: number
}

const FourthStep: React.FC<FourthStepProps> = ({ categoryTabs, venueId }) => {
  const {
    ZoneStadium: { useStadiumTimeRangeApi },
  } = useApi('Zone')
  const {
    getStadiumTimeRangePages,
    total,
    records,
    loading,
    addStadiumTimeRange,
    addLoading,
    updateStadiumTimeRange,
    updateLoading,
    deleteStadiumTimeRange,
    activeStadiumTimeRange,
    batchDeleteStadiumTimeRange,
  } = useStadiumTimeRangeApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  useEffect(() => {
    if (venueId) {
      getStadiumTimeRangePages({ ...page, venueId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, venueId])

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])

  const [visible, setVisible] = useState(false)
  const [timeId, setTimeId] = useState<number>()
  const [form] = Form.useForm()

  const timeStart = Form.useWatch('timeStart', form)

  const disabledTimeEnd = () => {
    if (timeStart) {
      const startHours = +timeStart.format('HH')
      const startMinutes = +timeStart.format('mm')
      const disabledHours = () => {
        return timeRange(0, 24).splice(0, startHours + (startMinutes === 0 ? 0 : 1))
      }
      const disabledMinutes = (selectedHour: number) => {
        if (startHours === selectedHour) {
          return timeRange(0, 60).splice(0, startMinutes + 30)
        }
        return []
      }
      return { disabledHours, disabledMinutes }
    }
    return {
      disabledHours: () => [],
      disabledMinutes: () => [],
    }
  }

  const onAdd = () => {
    setVisible(true)
  }

  const onEdit = (record: (typeof records)[0]) => {
    setVisible(true)
    setTimeId(record.timeId)
    form.setFieldsValue({
      timeStart: dayjs(record.timeStart, 'HH:mm'),
      timeEnd: dayjs(record.timeEnd, 'HH:mm'),
    })
  }

  const onDelete = async (record: (typeof records)[0]) => {
    const code = await deleteStadiumTimeRange({ timeId: record.timeId })
    if (code !== 200) {
      return
    }
    if (page.pageNum > 1 && records.length === 1) {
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

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setTimeId(undefined)
    }
  }, [form, visible])

  const [columns] = useColumn({
    _columns: fourthColumns,
    actions: ['edit', 'delete'],
    width: 140,
    fixed: 'right',
    onClick: onActions,
  })

  const onFinish = (values: { timeStart: dayjs.Dayjs; timeEnd: dayjs.Dayjs }) => {
    console.log(values)
    if (!venueId) return
    const params = {
      timeStart: dayjs(values.timeStart).format('HH:mm'),
      timeEnd: dayjs(values.timeEnd).format('HH:mm'),
    }
    if (timeId) {
      updateStadiumTimeRange(
        {
          ...params,
          venueId,
          timeId,
        },
        () => {
          setVisible(false)
          setPage((p) => ({ ...p }))
        },
      )
      return
    }
    addStadiumTimeRange(
      {
        ...params,
        venueId,
      },
      () => {
        setVisible(false)
        setPage((p) => ({ ...p, pageNum: 1 }))
      },
    )
  }

  const [modal, contextHolder] = Modal.useModal()

  const onActivate = (timeStatus: number) => {
    modal.confirm({
      centered: true,
      title: `即将${timeStatus === 1 ? '启用' : '禁用'}${selectedRowKeys.length}个时间段，您确定要${
        timeStatus === 1 ? '启用' : '禁用'
      }吗？`,
      onOk: async () => {
        const code = await activeStadiumTimeRange({ timeStatus, timeIds: selectedRowKeys })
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
      title: `即将删除${selectedRowKeys.length}个时间段，您确定要删除吗？`,
      onOk: async () => {
        const code = await batchDeleteStadiumTimeRange({ timeIds: selectedRowKeys })
        if (code === 200) {
          setPage((p) => ({ ...p, pageNum: 1 }))
          setSelectedRowKeys([])
        }
      },
    })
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
        <div className={styles.tips}>提醒：新增时段后会默认保持在启用状态</div>
        <Table
          order
          rowKey="timeId"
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
        title={timeId ? '编辑时段' : '新增时段'}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={addLoading || updateLoading}
      >
        <Form
          form={form}
          layout="vertical"
          labelCol={{ span: 24 }}
          wrapperCol={{ span: 24 }}
          onFinish={onFinish}
        >
          <Row gutter={40} style={{ padding: '0 40px' }}>
            <Col span={12}>
              <Form.Item
                label="开始时间"
                name="timeStart"
                colon={false}
                rules={[{ required: true }]}
              >
                <TimePicker
                  format="HH:mm"
                  style={{ width: '100%' }}
                  minuteStep={30}
                  showNow={false}
                  defaultOpenValue={dayjs('00:00', 'HH:mm')}
                  onChange={() => form.resetFields(['timeEnd'])}
                  inputReadOnly={true}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="结束时间" name="timeEnd" colon={false} rules={[{ required: true }]}>
                <TimePicker
                  format="HH:mm"
                  style={{ width: '100%' }}
                  minuteStep={30}
                  showNow={false}
                  disabledTime={disabledTimeEnd}
                  inputReadOnly={true}
                  onOpenChange={(open) => {
                    if (open) {
                      form.setFieldValue('timeEnd', dayjs(timeStart).add(30, 'minute'))
                    }
                  }}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
      {contextHolder}
    </>
  )
}
export default FourthStep
