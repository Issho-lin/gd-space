/*
 * @Author: linqibin
 * @Date: 2024-04-30 10:14:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 11:32:32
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
        <Form.Item name="searchKey">
          <Input autoComplete="off" placeholder="输入预案名称" style={{ width: 260 }} />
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
