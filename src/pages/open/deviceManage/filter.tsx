import type { FormInstanceType } from '@/components/form/type'
import { Button, Form } from '@/components'
import { Cascader, Input } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { useApi } from '@hooks'
import { useTranslation } from 'react-i18next'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
}
const FilterForm: React.FC<IProps> = ({ form, onSearch, onReset }) => {
  const { t } = useTranslation('open')
  const {
    useFetchProductOptionsApi,
    useFetchProductSubCategoryOptionsApi,
    useFetchProductCategoryOptionsApi,
  } = useApi('Common')
  const { fetchProductOptions } = useFetchProductOptionsApi()
  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()
  const { fetchProductSubCategoryOptions } = useFetchProductSubCategoryOptionsApi()
  const [options, setOptions] = useState<any[]>([])
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      let res: any = []
      if (targetOption.level === 1) {
        const data = await fetchProductSubCategoryOptions({
          productCategoryId: targetOption.value,
        })
        res = data?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 2,
        }))
      } else if (targetOption.level === 2) {
        res = await fetchProductOptions({
          subCategoryId: targetOption.value,
          status: 1,
        })
      }
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
      setOptions((pre) => [...pre])
    },
    [fetchProductOptions, fetchProductSubCategoryOptions],
  )
  useEffect(() => {
    fetchProductCategoryOptions()
  }, [fetchProductCategoryOptions])
  useEffect(() => {
    fetchProductOptions({
      status: 1,
    })
  }, [fetchProductOptions])
  useEffect(() => {
    setOptions(
      categoryOptions.map((item) => ({
        ...item,
        isLeaf: false,
        level: 1,
      })),
    )
  }, [categoryOptions])
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="productId">
        <Cascader
          options={options}
          placeholder={t('$请选择所属产品$')}
          loadData={loadData}
          allowClear={true}
          style={{
            width: 240,
          }}
          changeOnSelect
        />
      </Form.Item>
      <Form.Item name="deviceName">
        <Input
          placeholder={t('$请输入设备名称$')}
          style={{
            width: 220,
          }}
          autoComplete="off"
        />
      </Form.Item>
      <Button type="primary" icon="search" onClick={onSearch}>
        {t('$搜索$')}
      </Button>
      <Button onClick={onReset}>{t('$重置$')}</Button>
    </Form>
  )
}
export default FilterForm
