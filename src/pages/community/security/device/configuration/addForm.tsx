/*
 * @Author: liuyue
 * @Date: 2022-04-06 15:20:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 09:21:53
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useMemo, useEffect, useCallback, useState } from 'react'
import { Form, Modal } from '@/components'
import { buildConfigFormData } from './const'
import { Input, Select } from 'antd'
import { useApi } from '@/hooks'

import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'

export const AddForm: React.FC<{
  onFinish: (values: any) => void
  form?: FormInstanceType
  onOk?: () => void
  onCancel?: () => void
  showModal: boolean
  isEdit: boolean
  isAdd: boolean
  defaultInfo: any
  title: string
  confirmLoading: boolean
}> = ({ onFinish, form, onOk, onCancel, showModal, isEdit, isAdd, defaultInfo, title, confirmLoading }) => {
  //获取form 各项配置及接口options
  const {
    useFetchProjectOptionsApi,
    useFetchAccessSupplierOptionsApi,
    useFetchAccessProductOptionsApi,
  } = useApi('Common')

  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉
  const { supplierOptions, fetchSupplierOptions } = useFetchAccessSupplierOptionsApi() //厂商
  const { productOptions, fetchProductOptions } = useFetchAccessProductOptionsApi() // 产品

  const [supplierIdNew, setSupplierIdNew] = useState(undefined)

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchSupplierOptions({ productCategoryId: 'smart_video', subCategoryId: 'video_monitoring' })
  }, [fetchSupplierOptions])

  //根据厂商获取产品下拉选项
  const handleFieldChange = useCallback(
    (key, e) => {
      if (key === 'supplierId') {
        if (e.value) {
          setSupplierIdNew(e.value)
        } else {
          setSupplierIdNew(undefined)
        }
        form?.setFieldsValue({ productId: undefined })
      }
    },
    [form],
  )

  useEffect(() => {
    if (supplierIdNew) fetchProductOptions({ supplierId: supplierIdNew })
  }, [fetchProductOptions, supplierIdNew])

  //编辑时的各项默认值 从父组件的列表里获取
  const FormInfo = useMemo(() => {
    const {
      supplierId,
      supplierName,
      projectId,
      projectName,
      appUrl,
      appSecret,
      appKey,
      productId,
      productName,
      projectCode,
    } = defaultInfo

    const info = {
      appKey,
      appSecret,
      appUrl,
      projectCode,
      projectId: {
        key: projectId,
        label: projectName,
        value: projectId,
      },
      supplierId: {
        key: supplierId,
        label: supplierName,
        value: supplierId,
      },
      productId: {
        key: productId,
        label: productName,
        value: productId,
      },
    }
    return info
  }, [defaultInfo])

  useEffect(() => {
    if (isEdit) {
      form?.setFieldsValue({
        ...FormInfo,
      })
      setSupplierIdNew(FormInfo.supplierId.key)
    }
    if (!isAdd && !isEdit) {
      form?.resetFields()
      setSupplierIdNew(undefined)
    }
  }, [FormInfo, form, isAdd, isEdit])

  const configFormData = useMemo(() => {
    return buildConfigFormData({
      projectOptions,
      supplierOptions,
      productOptions,
    })
  }, [supplierOptions, projectOptions, productOptions])

  const onFormFinish = useCallback(
    (values) => {
      const params = {
        ...values,
        projectId: values.projectId.value,
        projectName: values.projectId.label,
        tenantId: defaultInfo.tenantId,
        supplierId: values.supplierId.value,
        productId: values.productId.value,
        id: defaultInfo.id,
      }
      onFinish(params)
    },
    [defaultInfo, onFinish],
  )

  //数据重置
  useEffect(() => {
    if (!showModal) {
      form?.resetFields()
    }
  }, [form, showModal])

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={title}
      width={588}
      styles={{
        body: {
          maxHeight: 650,
          overflow: 'auto',
        }
      }}
      className={styles['park-modal']}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 14 } }}
        onFinish={onFormFinish}
        className={styles['add-form']}
        width={380}
        style={{ margin: 'auto' }}
      >
        {configFormData?.map((item) => {
          switch (item.field) {
            case 'INPUT':
              return (
                <Form.Item
                  key={item.key}
                  name={[item.name]}
                  label={item.label}
                  rules={item.rules}
                >
                  <Input placeholder={`请输入${item.label}`} />
                </Form.Item>
              )
            case 'SELECT':
              // const editProject = isEdit && item.name === 'projectId'
              return (
                <Form.Item
                  key={item.key}
                  name={[item.name]}
                  label={item.label}
                  rules={item.rules}
                  //rules={editProject ? [] : item.rules}
                >
                  <Select
                    placeholder={`请选择${item.label}`}
                    labelInValue
                    onChange={(_key, e) => handleFieldChange(item.name, e)}
                    // disabled={editProject}
                    // bordered={!editProject}
                    // style={{ paddingLeft: editProject ? 10 : 0 }}
                  >
                    {item.options?.map((o: any) => (
                      <Select.Option key={o.value} value={o.value}>
                        {o.label}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )
            case 'SPAN':
              return (
                <span key={item.key} className="form-span-text">
                  {item.label}
                </span>
              )
            default:
              break
          }
        })}
      </Form>
    </Modal>
  )
}
