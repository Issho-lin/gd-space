/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: liuyue
 * @LastEditTime: 2024-10-11 11:05:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'
import { useTranslation } from 'react-i18next'
interface IP {
  form: FormInstanceType
  onSearch?: () => void
  proBusSelOp?: any[]
}
const FilterForm: React.FC<IP> = ({ form, onSearch, proBusSelOp }) => {
  const { t } = useTranslation('platform')
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="constantsValue">
          <Select
            options={proBusSelOp}
            placeholder={t('$请选择类型$')}
            style={{
              width: 180,
            }}
            fieldNames={{
              label: 'name',
              value: 'value',
            }}
          />
        </Form.Item>
        <Form.Item name="businessName">
          <Input
            placeholder={t('$请输入商家名称$')}
            style={{
              width: 190,
            }}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          {t('$搜索$')}
        </Button>
        <Button onClick={handleReset}>{t('$重置$')}</Button>
      </ButtonSeries>
    </>
  )
}
export default FilterForm
