/*
 * @Author: liuyue
 * @Date: 2022-02-21 18:34:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 11:54:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useMemo, useEffect, useCallback, useState } from 'react'
import { Form, Modal, SubTitle } from '@/components'
import { buildParkLotFormData } from './const'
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
  projectOptions: any[]
  isEdit: boolean
  isAdd: boolean
  defaultInfo: any
  confirmLoading: boolean
}> = ({
  onFinish,
  form,
  onOk,
  onCancel,
  showModal,
  projectOptions,
  isEdit,
  isAdd,
  defaultInfo,
  confirmLoading,
}) => {
  //获取form 各项配置及接口options
  //const { useRegionApi } = useApi('Region')
  const { useFetchAccessSupplierOptionsApi } = useApi('Common')

  //const { fetchRegionList, regionTree } = useRegionApi() //区域
  const { supplierOptions, fetchSupplierOptions } = useFetchAccessSupplierOptionsApi() //厂商

  // const [v, setV] = useState('')

  const title = isAdd ? '新增车场' : isEdit ? '编辑车场' : '新增车场'

  const [projectNameNew, setProjectNameNew] = useState('')
  //const [provinceNameListNew, setProvinceNameListNew] = useState<any[]>([])
  const [editParkId, setEditParkId] = useState(undefined)

  //编辑车场时的各项默认值 数据处理 从父组件的列表里获取
  const FormInfo = useMemo(() => {
    const {
      supplierId,
      supplierName,
      projectId,
      projectName,
      // provinceCode,
      // cityCode,
      // districtCode,
    } = defaultInfo

    // const provinceList = [provinceCode, cityCode, districtCode].map((item) => {
    //   if (item) {
    //     return +item
    //   }
    //   return item
    // })

    const info = {
      parkName: defaultInfo.parkName,
      //parkCode: defaultInfo.parkCode,
      parkAddress: defaultInfo.parkAddress,
      parkingLotId: defaultInfo.parkingLotId,
      appKey: defaultInfo.appKey,
      appSecret: defaultInfo.appSecret,
      parkingLotUrl: defaultInfo.parkingLotUrl,
      pictureUrl: defaultInfo.pictureUrl,
      parkingProjectId: defaultInfo.parkingProjectId,
      lotCount: defaultInfo.lotCount,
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
      //provinceList,
    }

    return info
  }, [defaultInfo])

  useEffect(() => {
    if (isEdit && showModal) {
      // const { projectName, province, city, district, id } = defaultInfo
      const { projectName, id } = defaultInfo
      setProjectNameNew(projectName)
      // setProvinceNameListNew([province, city, district])
      setEditParkId(id)
    }
  }, [defaultInfo, isEdit, showModal])

  useEffect(() => {
    if (isEdit) {
      console.log(FormInfo)
      form?.setFieldsValue({
        ...FormInfo,
      })
    }
    if (!isAdd && !isEdit) {
      form?.resetFields()
    }
  }, [FormInfo, form, isAdd, isEdit])

  // useEffect(() => {
  //   fetchRegionList()
  // }, [fetchRegionList])

  useEffect(() => {
    fetchSupplierOptions({ productCategoryId: 'access_control', subCategoryId: 'auto_parking' })
  }, [fetchSupplierOptions])

  const parkLotFormData = useMemo(() => {
    return buildParkLotFormData({
      projectOptions,
      supplierOptions,
      // regionTree,
    })
  }, [supplierOptions, projectOptions])

  //数据处理 并提交
  const handleFieldChange = useCallback((key, e) => {
    if (key === 'projectId') {
      setProjectNameNew(e.children)
    }

    // if (key === 'provinceList') {
    //   setProvinceNameListNew(e.map((o: { title: any }) => o.title))
    // }
  }, [])

  const onFormFinish = useCallback(
    (values) => {
      console.log(isEdit, 'isEdit')

      const params = {
        ...values,
        projectId: values.projectId.value,
        supplierId: values.supplierId.value,
        supplierName: values.supplierId.label,
        projectName: projectNameNew,
        // province: provinceNameListNew[0] || undefined,
        // provinceCode: values.provinceList[0] || undefined,
        // city: provinceNameListNew[1] || undefined,
        // cityCode: values.provinceList[1] || undefined,
        // district: provinceNameListNew[2] || undefined,
        // districtCode: values.provinceList[2] || undefined,
      }
      delete params.provinceList

      if (isEdit) {
        params.id = editParkId
      }
      onFinish(params)
    },
    [editParkId, isEdit, onFinish, projectNameNew],
  )

  //数据重置
  useEffect(() => {
    if (!showModal) {
      form?.resetFields()
      setProjectNameNew('')
      //setProvinceNameListNew([])
      setEditParkId(undefined)
    } else {
      // setV(form?.getFieldValue('parkName'))
    }
  }, [form, showModal])

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={title}
      width={760}
      className={styles['park-modal']}
      confirmLoading={confirmLoading}
      zIndex={999}
      centered
    >
      <Form
        form={form}
        //data={parkLotFormData}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 14 } }}
        onFinish={onFormFinish}
        className={styles['add-form']}
        width={590}
        style={{ margin: 'auto' }}
      >
        {parkLotFormData?.map((item) => {
          // const event =
          //   item.name === 'parkName'
          //     ? { onChange: ({ target }: { target: { value: string } }) => setV(target.value) }
          //     : {}
          switch (item.field) {
            case 'INPUT':
              return (
                <Form.Item
                  key={item.key}
                  name={[item.name]}
                  // fieldKey={[item.name]}
                  label={item.label}
                  rules={item.rules}
                  // extra={
                  //   item.name === 'parkName' ? `${v?.length || 0}/${item.props?.maxLength}` : ''
                  // }
                  colon={false}
                >
                  <Input placeholder={`请输入${item.label}`} {...item.props} />
                </Form.Item>
              )
            case 'SELECT':
              return (
                <Form.Item
                  key={item.key}
                  name={[item.name]}
                  // fieldKey={[item.name]}
                  label={item.label}
                  rules={item.rules}
                  colon={false}
                >
                  <Select
                    placeholder={`请选择${item.label}`}
                    labelInValue
                    onChange={(_key, e) => handleFieldChange(item.name, e)}
                  >
                    {item.options?.map((o: any) => (
                      <Select.Option key={o.value} value={o.value}>
                        {o.label}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )
            // case 'CASCADER':
            //   return (
            //     <Form.Item
            //       key={item.key}
            //       name={[item.name]}
            //       fieldKey={[item.name]}
            //       label={item.label}
            //       rules={item.rules}
            //     >
            //       <Cascader
            //         fieldNames={{ label: 'title', value: 'id', children: 'children' }}
            //         options={item.options}
            //         placeholder={`请选择${item.label}`}
            //         onChange={(key, e) => handleFieldChange(item.name, e)}
            //       />
            //     </Form.Item>
            //   )
            case 'SPAN':
              return (
                <React.Fragment key={item.key}>
                  <div className={styles.dashed} />
                  {/* <span key={item.key} className="form-span-text">
                    {item.label}
                  </span> */}
                  <SubTitle style={{ paddingLeft: 40, marginBottom: 16 }}>{item.label}</SubTitle>
                </React.Fragment>
              )
            default:
              break
          }
        })}
      </Form>
    </Modal>
  )
}
