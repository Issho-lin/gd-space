/*
 * @Author: linqibin
 * @Date: 2024-04-30 10:14:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-09 11:24:11
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { FormInstanceType } from '@/components/form/type'
import { Button, ButtonSeries, Form, Select } from '@components'
import { Input } from 'antd'
import { useTranslation } from 'react-i18next'

interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  energyTypeList?: OptionsType[]
}

const SearchForm: React.FC<IProps> = ({ form, onSearch, energyTypeList }) => {
  const { t } = useTranslation('energy')

  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="planName">
          <Input
            autoFocus={false}
            placeholder={t('quota.plan.plan_name_tips')}
            style={{ width: 220 }}
          />
        </Form.Item>
        <Form.Item name="typeConfigId">
          <Select
            options={energyTypeList}
            style={{ width: 220 }}
            placeholder={t('quota.plan.energy_type_tips')}
          />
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
