/*
 * @Author: linqibin
 * @Date: 2023-04-04 16:37:02
 * @LastEditors: liuyue
 * @LastEditTime: 2023-05-06 14:21:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch }) => {
  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="tempName">
          <Input style={{ width: 240 }} placeholder="输入通知模板名称查询" />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button icon="reset" onClick={onReset}>
          重置
        </Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
