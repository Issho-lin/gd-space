/*
 * @Author: linqibin
 * @Date: 2024-04-28 17:07:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-11 11:22:05
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { FormInstanceType } from '@/components/form/type'
import { Button, ButtonSeries, Form } from '@components'
import { DatePicker, Input } from 'antd'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'

interface IProps {
  form: FormInstanceType
  onSearch?: () => void
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const { t } = useTranslation('energy')

  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchKey">
          <Input
            autoFocus={false}
            placeholder={t('quota.monitor.search_tips')}
            style={{ width: 220 }}
          />
        </Form.Item>
        <Form.Item name="dayTime" initialValue={dayjs().subtract(1, 'day')}>
          <DatePicker style={{ width: 220 }} allowClear={false} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          {t('search', { ns: 'common' })}
        </Button>
        <Button onClick={onReset}>{t('reset', { ns: 'common' })}</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
