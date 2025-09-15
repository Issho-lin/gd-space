/*
 * @Author: linqibin
 * @Date: 2023-08-22 11:50:31
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-24 09:56:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { Cascader, DatePicker } from 'antd'
import { useEffect } from 'react'

interface IProps {
  form: FormInstanceType
  onSearch?: () => void
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { getAssetClassifyTree, assetClassifyOptions } = useAssetClassifyApi()

  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])

  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }

  return (
    <Form form={form} layoutMode="inline">
      <Form.Item name="projectId">
        <Select placeholder="选择项目" options={projectOptions} style={{ width: 180 }} />
      </Form.Item>
      <Form.Item name="time">
        <DatePicker.RangePicker style={{ width: 260 }} />
      </Form.Item>
      <Form.Item name="classificationList">
        <Cascader
          style={{ width: 260 }}
          options={assetClassifyOptions as any}
          multiple
          maxTagCount="responsive"
          placeholder="请选择资产分类"
          showCheckedStrategy={Cascader.SHOW_PARENT}
        />
      </Form.Item>
      <ButtonSeries>
        <Button type="primary" onClick={onSearch}>
          查询
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
