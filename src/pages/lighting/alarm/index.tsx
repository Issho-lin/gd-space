/*
 * @Author:  liuyue
 * @Date:  2023-05-29 17:52:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 11:32:04
 * @Description: 故障告警
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, Table, Button, Modal, Form } from '@/components'
import { detailData, noAlarmData, _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Switch } from 'antd'
import FilterForm from './filter'
import Main from '@/layouts/main'

const LightingAlarm: React.FC = () => {
  const {
    LightingAlarm: { useLightingDeviceApi },
  } = useApi('Lighting')
  const { total, loading, lightingAlarmPages, fetchLightingAlarmPages, dispatchRemoveLightingWarning } =
    useLightingDeviceApi()

  //列表
  const [id, setId] = useState<number>()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    fetchLightingAlarmPages({ ...filters, ...page })
  }, [fetchLightingAlarmPages, filters, page])

  const [detailVisible, setDetailVisible] = useState(false)
  const [form] = Form.useForm()

  const [noAlarmVisible, setNoAlarmVisible] = useState(false)
  const [noAlarmForm] = Form.useForm()

  const [alarmStatus, setAlarmStatus] = useState(0)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'closeAlarm') {
        noAlarmForm.setFieldsValue(record)
        setNoAlarmVisible(true)
        setAlarmStatus(record.process || 0)
        setId(record.warningId)
        return
      }
      if (type === 'detail') {
        form.setFieldsValue(record)
        setDetailVisible(true)
        return
      }
    },
    [form, noAlarmForm],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'closeAlarm'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
    disabled: (type, record: any) => {
      return type === 'closeAlarm' && record.process === 1
    },
  })

  const onCancel = useCallback(() => {
    setDetailVisible(false)
  }, [])

  const onNoAlarmCancel = useCallback(() => {
    setNoAlarmVisible(false)
  }, [])

  const onShowChange = useCallback(
    (checked) => {
      if (!id) {
        return
      }
      dispatchRemoveLightingWarning.run({ warningId: id }, () => {
        setAlarmStatus(checked ? 1 : 0)
        setPage((p) => ({ ...p }))
        setNoAlarmVisible(false)
      })
    },
    [dispatchRemoveLightingWarning, id, setPage],
  )
  return (
    <Main>
      <NewTitle>
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={lightingAlarmPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />

      <Modal
        open={detailVisible}
        title="详情"
        width={460}
        onCancel={onCancel}
        footer={[
          <Button key="back" onClick={onCancel}>
            关闭
          </Button>,
        ]}
      >
        <Form
          form={form}
          data={detailData}
          layout={{
            labelCol: { span: 7 },
            wrapperCol: { span: 17 },
          }}
        />
      </Modal>

      <Modal
        open={noAlarmVisible}
        title="消警"
        width={460}
        onCancel={onNoAlarmCancel}
        footer={[
          <Button key="back" onClick={onNoAlarmCancel}>
            关闭
          </Button>,
        ]}
      >
        <Form
          form={noAlarmForm}
          data={noAlarmData}
          layout={{
            labelCol: { span: 7 },
            wrapperCol: { span: 17 },
          }}
        >
          <Form.Item name="status" label="是否消警">
            <Switch
              className="action-switch"
              checkedChildren="开"
              unCheckedChildren="关"
              checked={alarmStatus === 1}
              onChange={(checked) => onShowChange(checked)}
              loading={dispatchRemoveLightingWarning.loading}
            />
            &nbsp;&nbsp; <span>{alarmStatus === 0 ? '未消警' : '已消警'}</span>
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default LightingAlarm
