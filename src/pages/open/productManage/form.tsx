/*
 * @Author: linqibin
 * @Date: 2022-01-06 18:11:22
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-10 10:55:23
 * @Description: 开放平台-产品管理-表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Modal, Form, Upload } from '@/components'
import { Cascader, Select, Input } from 'antd'
import { useApi } from '@/hooks'
import { ProtocolTypeOpt } from '@/assets/define/const'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { ConstantsType, ConstantsParamsType } from '@/api/common'

export const AddForm: React.FC<{
  visible: boolean
  form: FormInstanceType
  onCancel: () => void
  categoryOptions: OptionsType[]
  onFinish: (values: any) => void
  imgUrl?: string
  title: string
  categoryId?: string
  moduleBrand?: number
  confirmLoading: boolean
}> = ({
  visible,
  onCancel,
  form,
  categoryOptions,
  onFinish,
  imgUrl,
  title,
  categoryId,
  moduleBrand,
  confirmLoading
}) => {
  const {
    useFetchSupplierOptionsApi,
    // useFetchProductCategoryOptionsApi,
    useFetchProductSubCategoryOptionsApi,
    useFetchConstantsApi,
  } = useApi('Common')
  const { fetchSupplierOptions, supplierOptions } = useFetchSupplierOptionsApi()
  const { fetchProductSubCategoryOptions } = useFetchProductSubCategoryOptionsApi()
  const { fetchConstants } = useFetchConstantsApi()

  const [cateCascaderOptions, setCateCascaderOptions] = useState<any[]>([])
  const [networkModeOptions, setNetworkModeOptions] = useState<ConstantsType[]>([])
  const [moduleOptions, setModuleOptions] = useState<ConstantsType[]>([])
  const [moduleBrands, setModuleBrands] = useState<ConstantsType[]>([])

  const fetchOptions = useCallback(
    async (
      type: ConstantsParamsType,
      setOptions: React.Dispatch<React.SetStateAction<ConstantsType[]>>,
    ) => {
      const res = await fetchConstants({
        constantsType: type,
      })
      const options = res.map((item) => ({
        ...item,
        value: +item.code,
        label: item.name,
        isLeaf: false,
      }))
      setOptions(options)
      if (type === 'product_info.module_brand') {
        setModuleBrands(options)
      }
    },
    [fetchConstants],
  )

  const loadCategoryData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      const res = await fetchProductSubCategoryOptions({
        productCategoryId: targetOption.value,
      })
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
      setCateCascaderOptions((opt) => [...opt])
    },
    [fetchProductSubCategoryOptions],
  )

  const loadModuleData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      const res = await fetchConstants({
        constantsType: 'product_info.module_protocol',
        parentId: targetOption.id,
      })
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res.map((item) => ({
          ...item,
          value: +item.code,
          label: item.name,
        }))
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
      setModuleOptions((opt) => [...opt])
    },
    [fetchConstants],
  )

  useEffect(() => {
    setCateCascaderOptions(
      categoryOptions.map((item) => ({
        ...item,
        isLeaf: false,
      })),
    )
  }, [categoryOptions])

  useEffect(() => {
    fetchSupplierOptions()
  }, [fetchSupplierOptions])

  useEffect(() => {
    fetchOptions('product_info.network_mode', setNetworkModeOptions)
    fetchOptions('product_info.module_brand', setModuleOptions)
  }, [fetchOptions])

  useEffect(() => {
    ;(async () => {
      if (categoryId) {
        const res = await fetchProductSubCategoryOptions({
          productCategoryId: categoryId,
        })
        setCateCascaderOptions((opts) => {
          return opts?.map((item) => {
            if (item.value === categoryId) {
              return {
                ...item,
                children: res,
              }
            }
            return item
          })
        })
      }
    })()
  }, [categoryId, fetchProductSubCategoryOptions])

  const initModuleProtocolOption = useCallback(async () => {
    if (!moduleBrand) {
      return
    }
    const moduleItem = moduleBrands?.find((item) => +item.code === moduleBrand)
    if (!moduleItem) {
      return
    }
    const res = await fetchConstants({
      constantsType: 'product_info.module_protocol',
      parentId: moduleItem.id,
    })
    setModuleOptions((opts) => {
      return opts?.map((item) => {
        if (+item.code === moduleBrand) {
          const children = res.map((c) => ({
            ...c,
            value: +c.code,
            label: c.name,
          }))
          return {
            ...item,
            children,
          }
        }
        return item
      })
    })
  }, [fetchConstants, moduleBrand, moduleBrands])

  useEffect(() => {
    initModuleProtocolOption()
  }, [initModuleProtocolOption])

  return (
    <Modal
      open={visible}
      title={title}
      width={640}
      onOk={() => {
        form.submit()
      }}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        width="100%"
        className={styles['add-form']}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item
          label="所属平台"
          name="supplierId"
          rules={[{ required: true, message: '请选择所属平台' }]}
        >
          <Select placeholder="请选择所属平台">
            {supplierOptions.map((item) => (
              <Select.Option value={item.value} key={item.value}>
                {item.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          label="产品类型"
          name="productCategory"
          rules={[
            { required: true, message: '' },
            {
              validator: (_rules: any, value: any) => {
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
          />
        </Form.Item>
        <Form.Item label="产品编码" name="productCode" rules={[{ required: true }]}>
          <Input placeholder="请输入产品编码" />
        </Form.Item>
        <Form.Item label="产品型号" name="productTypeCode" rules={[{ required: true }]}>
          <Input placeholder="请输入产品型号" />
        </Form.Item>
        <Form.Item label="产品名称" name="productName" rules={[{ required: true }]}>
          <Input placeholder="请输入产品名称" />
        </Form.Item>
        <Form.Item label="产品图片" style={{ position: 'relative' }}>
          <Form.Item noStyle name="productImage">
            <Upload
              size={83}
              imgUrl={imgUrl}
              onSuccess={(res) => {
                form.setFieldsValue({
                  productImage: res,
                })
              }}
            />
          </Form.Item>
          <span className={styles['upload-interpret']}>
            不大于1M，
            <br />
            且透明背景的png格式
          </span>
        </Form.Item>
        <Form.Item
          label="通讯方式"
          name="networkMode"
          rules={[{ required: true, message: '请选择联网方式' }]}
        >
          <Select placeholder="请选择联网方式">
            {networkModeOptions.map((item) => (
              <Select.Option value={item.code} key={item.code}>
                {item.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item label="通讯协议" name="protocolType">
          <Select placeholder="请选择通讯协议" options={ProtocolTypeOpt} allowClear />
        </Form.Item>
        <Form.Item label="通讯模组" name="module">
          <Cascader
            options={moduleOptions}
            loadData={loadModuleData}
            placeholder="请选择通讯模组"
          />
        </Form.Item>
        <Form.Item label="产品介绍" name="remark">
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
