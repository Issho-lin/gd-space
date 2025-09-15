/*
 * @Author: linqibin
 * @Date: 2024-06-06 16:35:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-25 15:38:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@hooks'
import { DatePicker, TreeSelect } from 'antd'
import dayjs from 'dayjs'
import { useCallback, useEffect, useRef } from 'react'

interface IProps {
  projectId?: number
  form: FormInstanceType
  onSearch?: (unit: string) => void
}

const SearchForm: React.FC<IProps> = ({ projectId, form, onSearch }) => {
  const { useEnergyTypeList, useEnergyModelApi } = useApi('EnergyQuota')
  const { energyTypeList } = useEnergyTypeList(projectId)
  const { getModelList, modelList, getModelSubItemTree, subItemTree } = useEnergyModelApi()

  const unit = useRef<string>('')

  // const [energyTypeId, setEnergyTypeId] = useState<number>()
  // const [modelId, setModelId] = useState<number>()

  const onChangeModel = useCallback(
    (v) => {
      getModelSubItemTree({ modelId: v })
      form.resetFields(['energyModelSubItemId'])
    },
    [form, getModelSubItemTree],
  )

  const onChangeType = useCallback(
    async (v, opt) => {
      unit.current = opt.extra
      if (!projectId) return
      const res = await getModelList({ energyTypeId: v, projectId })
      const energyModelId = res[0]?.value
      form.setFieldsValue({ energyModelId })
      form.resetFields(['energyModelSubItemId'])
      onChangeModel(energyModelId)
    },
    [form, getModelList, onChangeModel, projectId],
  )

  const initForm = useCallback(async () => {
    if (!energyTypeList?.length || !projectId) {
      return
    }
    const energyTypeId = energyTypeList[0].value
    unit.current = energyTypeList[0].extra
    form.setFieldsValue({ energyTypeId, time: [dayjs(), dayjs()] })
    await onChangeType(energyTypeId, energyTypeList[0])
    onSearch?.(unit.current)
  }, [energyTypeList, form, onChangeType, onSearch, projectId])

  useEffect(() => {
    initForm()
  }, [initForm])

  const onReset = () => {
    initForm()
  }

  return (
    <Form form={form} layoutMode="inline">
      <Form.Item name="energyTypeId">
        <Select
          options={energyTypeList}
          style={{ width: 160 }}
          placeholder="选择能源类型"
          onChange={onChangeType}
        />
      </Form.Item>
      <Form.Item name="energyModelId">
        <Select
          options={modelList}
          style={{ width: 160 }}
          placeholder="选择模型"
          onChange={onChangeModel}
        />
      </Form.Item>
      <Form.Item name="energyModelSubItemId">
        <TreeSelect
          fieldNames={{ label: 'label', value: 'value' }}
          style={{ width: 160 }}
          placeholder="选择分项"
          treeData={subItemTree}
          allowClear
        />
      </Form.Item>
      <Form.Item name="time" initialValue={[dayjs(), dayjs()]}>
        <DatePicker.RangePicker style={{ width: 220 }} allowClear={false} />
      </Form.Item>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={() => onSearch?.(unit.current)}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
