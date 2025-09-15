/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-16 15:16:58
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select } from '@components'
import { useApi } from '@hooks'
import { Cascader, Form, Input } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'

const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  id?: any
  confirmLoading?: boolean
  templateId?: number
}> = ({ onFinish, form, onOk, onCancel, showModal, id, confirmLoading, templateId }) => {
  const { useProductManageApi } = useApi('ProductManage')
  const { productCards, fetchProductCards } = useProductManageApi()

  const { useTemplateVariableAPi } = useApi('Tool')
  const { getProductProperties, productProperties } = useTemplateVariableAPi()

  const { useFetchProductSubCategoryOptionsApi, useFetchProductCategoryOptionsApi } =
    useApi('Common')
  const { fetchProductSubCategoryOptions } = useFetchProductSubCategoryOptionsApi()
  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()

  const [cateCascaderOptions, setCateCascaderOptions] = useState<any[]>([])
  const [cateCascaderDate, setCateCascaderDate] = useState<any>()
  const [productCode, setProductCode] = useState<string>()

  const loadCategoryData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true

      try {
        const res = await fetchProductSubCategoryOptions({ productCategoryId: targetOption.value })
        targetOption.loading = false
        if (res?.length) {
          targetOption.children = res
        } else {
          targetOption.isLeaf = true
          targetOption.disabled = true
        }
        setCateCascaderOptions((opt) => [...opt])
      } catch (error) {
        targetOption.loading = false
        console.error('Failed to load subcategory options:', error)
      }
    },
    [fetchProductSubCategoryOptions],
  )

  useEffect(() => {
    if (cateCascaderDate?.length === 2) {
      fetchProductCards({
        categoryId: cateCascaderDate?.[0],
        subCategoryId: cateCascaderDate?.[1],
      })
    }
  }, [cateCascaderDate, fetchProductCards])

  const productInfoOption = useMemo(() => {
    const op: any[] = []
    productCards?.map((item) => {
      op.push(...item.productInfoList)
    })

    return op?.map((j: any) => {
      return {
        label: j?.productName,
        value: j?.productCode,
        productId: j?.productId,
      }
    })
  }, [productCards])

  const editCategoryOptions = useCallback(async () => {
    setCateCascaderOptions(categoryOptions.map((item) => ({ ...item, isLeaf: false })))

    const productCategory = form.getFieldValue('productCategory')
    if (categoryOptions?.length > 0 && showModal && productCategory?.length === 2) {
      const targetOption: any = categoryOptions
        ?.filter((item) => item.value === productCategory?.[0])
        ?.map((item) => ({
          ...item,
          isLeaf: false,
        }))

      if (targetOption) {
        targetOption.loading = true

        try {
          const res = await fetchProductSubCategoryOptions({
            productCategoryId: productCategory[0],
          })
          targetOption.loading = false
          if (res?.length) {
            targetOption.children = res
          } else {
            targetOption.isLeaf = true
            targetOption.disabled = true
          }
          setCateCascaderOptions((opt) => [...opt])
        } catch (error) {
          targetOption.loading = false
          console.error('Failed to load subcategory options:', error)
        }
      }
    }
  }, [categoryOptions, fetchProductSubCategoryOptions, form, showModal])

  // 在组件加载时检查并加载二级子类数据
  useEffect(() => {
    const initializeCascaderOptions = async () => {
      const productCategory = form.getFieldValue('productCategory')
      if (productCategory?.length === 2) {
        const primaryCategory = categoryOptions.find((item) => item.value === productCategory[0])
        if (primaryCategory && !primaryCategory.children) {
          try {
            const res = await fetchProductSubCategoryOptions({
              productCategoryId: productCategory[0],
            })
            if (res?.length) {
              primaryCategory.children = res
              setCateCascaderOptions([...categoryOptions])
            }
          } catch (error) {
            console.error('Failed to load subcategory options:', error)
          }
        }
      }
    }

    if (showModal) {
      initializeCascaderOptions()
    }
  }, [categoryOptions, fetchProductSubCategoryOptions, form, showModal])

  useEffect(() => {
    editCategoryOptions()
  }, [editCategoryOptions])

  useEffect(() => {
    if (productCode) {
      getProductProperties({ productCode })
    }
  }, [getProductProperties, productCode])

  useEffect(() => {
    if (showModal) {
      fetchProductCategoryOptions()
    }
  }, [fetchProductCategoryOptions, showModal])

  useEffect(() => {
    if (showModal) {
      const productCategory = form.getFieldValue('productCategory')
      setCateCascaderDate(productCategory)
      setProductCode(form.getFieldValue('productCode'))
    } else {
      setCateCascaderOptions([])
      setCateCascaderDate(undefined)
      setProductCode(undefined)
    }
  }, [form, showModal])

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={id ? '编辑点位' : '新增点位'}
      width={700}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 16 }}
        onFinish={(values) => {
          onFinish({
            ...values,
            id,
            templateId,
            productId: productInfoOption?.find((item) => item.value === values.productCode)
              ?.productId,
          })
        }}
        style={{ margin: 'auto' }}
      >
        <Form.Item
          label="产品类型"
          name="productCategory"
          rules={[
            { required: true, message: '' },
            {
              validator: (_rules, value) => {
                if (!value) {
                  return Promise.reject(new Error('请选择产品类型'))
                } else if (value.length < 2) {
                  return Promise.reject(new Error('请选择产品小类'))
                }
                return Promise.resolve()
              },
            },
          ]}
        >
          <Cascader
            options={cateCascaderOptions}
            loadData={loadCategoryData}
            changeOnSelect={false}
            placeholder="请选择产品类型"
            value={cateCascaderDate}
            showCheckedStrategy={Cascader.SHOW_CHILD}
            onChange={(v) => {
              setCateCascaderDate(v)
              form.resetFields(['productCode', 'varName', 'varCode', 'varType'])
            }}
          />
        </Form.Item>

        <Form.Item
          name="productCode"
          label="选择产品"
          rules={[{ required: true, message: '请选择产品' }]}
        >
          <Select
            options={productInfoOption}
            placeholder="选择产品"
            allowClear
            showSearch
            optionFilterProp="label"
            value={productCode}
            onChange={(v) => {
              setProductCode(v)
              form.resetFields(['varName', 'varCode', 'varType'])
            }}
          />
        </Form.Item>

        <Form.Item
          name="varName"
          label="点位名称"
          rules={[{ required: true, message: '请选择点位名称' }]}
        >
          <Select
            options={productProperties}
            placeholder="请选择属性值"
            allowClear
            showSearch
            optionFilterProp="label"
            onChange={(v) => {
              const selectedProperty = productProperties.find((item) => item.value === v)
              form.setFieldsValue({
                varCode: selectedProperty?.varCode,
                varType: selectedProperty?.varType?.toString(),
              })
            }}
          />
        </Form.Item>

        <Form.Item
          name="varCode"
          label="点位属性"
          rules={[{ required: true, message: '请输入点位属性' }]}
          colon={false}
        >
          <Input placeholder="请输入点位属性" disabled />
        </Form.Item>

        <Form.Item
          name="varType"
          label="点位类型"
          rules={[{ required: true, message: '请输入点位类型' }]}
          colon={false}
        >
          <Select
            options={[
              { label: '整型', value: '0' },
              { label: '浮点型', value: '1' },
              { label: '字符串', value: '2' },
            ]}
            placeholder="请选择点位类型"
            disabled
          />
        </Form.Item>

        <Form.Item name="defaultValue" label="默认值" rules={[{ required: false }]} colon={false}>
          <Input placeholder="请输入默认值" maxLength={50} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddModel
