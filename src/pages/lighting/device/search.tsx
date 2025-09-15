/*
 * @Author: linqibin
 * @Date: 2023-05-25 18:02:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-29 18:25:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Select } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  form: FormInstance
  onSearch?: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch }) => {
  const {
    LightingDevice: { useLightingProduct },
  } = useApi('Lighting')
  const { fetchLightingProduct, lightingProduct } = useLightingProduct()

  useEffect(() => {
    fetchLightingProduct()
  }, [fetchLightingProduct])

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="productId">
          <Select
            options={lightingProduct}
            style={{ width: 200 }}
            placeholder="选择产品"
            allowClear
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input style={{ width: 200 }} placeholder="设备名称或编码" />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
      {/* <Button>重置</Button> */}
    </>
  )
}

export default SearchForm
