/*
 * @Author: linqibin
 * @Date: 2024-05-14 16:03:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-27 16:52:12
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer, Form, NewTitle, Table, Button } from '@components'
import { DatePicker } from 'antd'
import { useTranslation } from 'react-i18next'
import { logColumns } from './const'
import type { BusinessModule } from '@/api/energy/log'
import { useApi } from '@hooks'
import { useEffect, useReducer } from 'react'
import dayjs from 'dayjs'

interface IProps {
  visible: boolean
  onClose?: VoidFunction
  businessId?: number
  businessModule: `${BusinessModule}`
}

const Log: React.FC<IProps> = ({ visible, onClose, businessId, businessModule }) => {
  const { t } = useTranslation('common')

  const { useEnergyLogApi } = useApi('EnergyLog')
  const { getOperationLog, logList, logLoading } = useEnergyLogApi()

  const [form] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    const params = form.getFieldsValue()

    const [startDate, endDate] =
      params.time?.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')) ?? []

    return { startDate, endDate } as any
  }, {})

  const onSearch = () => {
    getQueryParams()
  }

  useEffect(() => {
    if (visible && businessId) {
      getOperationLog({ businessId, businessModule, ...queryParams })
    }
  }, [businessId, businessModule, getOperationLog, queryParams, visible])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Drawer
      title={t('quota.plan.operate_log', { ns: 'energy' })}
      width={800}
      open={visible}
      onClose={onClose}
    >
      <NewTitle>
        <Form layoutMode="inline" form={form}>
          <Form.Item name="time">
            <DatePicker.RangePicker showTime style={{ width: 380 }} />
          </Form.Item>
          <Button type="primary" icon="search" onClick={onSearch}>
            {t('search')}
          </Button>
        </Form>
      </NewTitle>
      <Table
        rowKey="id"
        columns={logColumns}
        dataSource={logList}
        loading={logLoading}
        pagination={false}
        order
      />
    </Drawer>
  )
}
export default Log
