/*
 * @Author: linqibin
 * @Date: 2024-04-28 17:07:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-17 17:17:31
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { FormInstanceType } from '@/components/form/type'
import { Button, ButtonSeries, Form } from '@components'
import { Input } from 'antd'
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
        <Form.Item name="planName">
          <Input autoFocus={false} placeholder={t('approval.search_tips')} style={{ width: 220 }} />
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
