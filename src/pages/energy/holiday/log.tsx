import { Drawer, Form, NewTitle, Table, Button } from '@components'
import { DatePicker } from 'antd'
import { useTranslation } from 'react-i18next'
import { logColumns } from './const'
import { useApi } from '@hooks'
import { useEffect, useReducer, useState } from 'react'
import dayjs from 'dayjs'

interface IProps {
  visible: boolean
  onClose?: VoidFunction
  businessId?: number
}

const Log: React.FC<IProps> = ({ visible, onClose, businessId }) => {
  const { t } = useTranslation('common')

  const { useHolidayApi } = useApi('EnergyHoliday')
  const { getLogPage, logLoading, logPages, logTotal } = useHolidayApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [form] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    const params = form.getFieldsValue()

    const [startDate, endDate] =
      params.time?.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')) ?? []

    return { startDate, endDate } as any
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    if (!visible || !businessId) return
    getLogPage({
      businessId,
      businessModule: 'holiday_calender',
      ...page,
      ...queryParams,
    })
  }, [businessId, getLogPage, page, queryParams, visible])

  useEffect(() => {
    if (!visible) {
      setPage((p) => ({ ...p, pageNum: 1 }))
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Drawer
      title={t('holiday.operate_log', { ns: 'energy' })}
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
        columns={logColumns}
        dataSource={logPages}
        loading={logLoading}
        current={page.pageNum}
        pageSize={page.pageSize}
        total={logTotal}
        onPageChange={setPage}
        rowKey="id"
        order
      />
    </Drawer>
  )
}
export default Log
