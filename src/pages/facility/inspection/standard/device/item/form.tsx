/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 09:04:02
 * @Description: 公司保养标准
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Modal, Form, NumRange, Select } from '@/components'
import { Cascader, Input, Row, Col, Radio } from 'antd'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { Regs } from '@/utils/check'
import type { AssetClassify } from '@/api/facility'
import { INPUT_TYPE_OPTIONS } from '../../../const'
import { useApi } from '@/hooks'
export const AddForm: React.FC<{
  visible: boolean
  onCancel?: () => void
  onOk?: () => void
  form: FormInstanceType
  onFinish: (values: any) => void
  projectOptions: OptionsType[]
  title: string
  confirmLoading?: boolean
  assetClassifyTree: AssetClassify.ResAssetClassifyTree[]
}> = ({ title, visible, onCancel, onOk, form, onFinish, projectOptions, assetClassifyTree, confirmLoading }) => {
  const [isOverview, setIsOverview] = useState<boolean>(false)
  const [inspectionObjectName, setInspectionObjectName] = useState<string>()
  const [selectOpt, setSelectOpt] = useState<{ label: string; value: string }[]>([])
  useEffect(() => {
    setIsOverview(title === '查看设备检查项' ? true : false)
    const value: string = form.getFieldValue('judgeOption')
    if (value) {
      const res = value.split('/')
      setSelectOpt(Array.from(new Set(res)).map((item) => ({ label: item, value: item })))
    }
  }, [form, visible, title])
  const {
    InspectionType: { useInspectionTypeApi },
  } = useApi('Facility')
  const { typeOptions, queryTypeApi } = useInspectionTypeApi()
  useEffect(() => {
    queryTypeApi({ bussType: 1, businessType: 1 })
  }, [queryTypeApi])
  // 监听 Form Field 值变化
  const handleFieldChange = useCallback(
    (e) => {
      if (e === 3 || e === 4) {
        form.setFieldsValue({ isOnline: 1 })
      }
    },
    [form],
  )
  const onAssetsChange = useCallback((_keys, items) => {
    setInspectionObjectName(items[items.length - 1].label)
  }, [])
  // Form 编辑完成
  const handleFinish = useCallback(
    (values) => {
      const params = {
        ...values,
        valueMin: values.rangeVal ? values.rangeVal.split(',')[0] - 0 : undefined,
        valueMax: values.rangeVal ? values.rangeVal.split(',')[1] - 0 : undefined,
        rangeVal: undefined,
        inspectionObjectId: values.inspectionObjectId?.[values.inspectionObjectId.length - 1],
        inspectionObjectName,
        projectId: values.projectId?.value,
        projectName: values.projectId?.label,
        inspectionTypeId: values.inspectionTypeId?.value,
        inspectionTypeName: values.inspectionTypeId?.label,
      }
      if (title === '编辑设备检查项') params.projectId = values.projectId
      onFinish?.(params)
    },
    [onFinish, inspectionObjectName, title],
  )
  const renderField = (fieldType: number) => {
    const isOnlineOptions: { label: string; value: number; disabled?: boolean }[] = [
      { label: '线下巡检', value: 1 },
      // { label: '线上巡检', value: 2 },
    ]
    isOnlineOptions.forEach((item) => {
      if (item.value === 2) item.disabled = true
    })
    if (fieldType === 1) {
      return (
        <>
          <Row justify="space-between">
            <Col span={11}>
              <Form.Item
                label="判断选项"
                name="judgeOption"
                required
                rules={[
                  {
                    validator: (_rules: any, value: string) => {
                      if (!value.length) {
                        setSelectOpt([])
                        return Promise.reject(new Error('请输入判断选项'))
                      }
                      if (value.length > 10) {
                        setSelectOpt([])
                        return Promise.reject(new Error('不超过10个字符'))
                      }
                      if (/^((.*)\/{2,}(.*)|(.*)\/+|\/+(.*))$/.test(value)) {
                        setSelectOpt([])
                        return Promise.reject(new Error('非法取值'))
                      } else {
                        const res = value.split('/')
                        for (let index = 0; index < res.length; index++) {
                          const element = res[index]
                          if (
                            !/^([a-zA-Z\u4e00-\u9fa5]+|[+-]?(\d+\.\d+|\d+|\.\d+))$/.test(element)
                          ) {
                            setSelectOpt([])
                            return Promise.reject(new Error('仅支持中英文及正负数和小数点'))
                          }
                        }
                        setSelectOpt(
                          Array.from(new Set(res)).map((item) => ({ label: item, value: item })),
                        )
                        return Promise.resolve()
                      }
                    },
                  },
                ]}
                tooltip="输入为选项1/选项2/选项3，那正常值下拉有3个选项，分别为选项1、选项2、选项3。"
              >
                <Input
                  autoComplete="off"
                  disabled={isOverview}
                  placeholder="输入示例：正常/异常"
                  onBlur={() => {
                    form.setFieldsValue({ judgeNormal: undefined })
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={11}>
              <Form.Item
                label="正常值"
                name="judgeNormal"
                rules={[{ required: true, message: '请选择正常值' }]}
              >
                <Select disabled={isOverview} placeholder="请选择正常值" options={selectOpt} />
              </Form.Item>
            </Col>
          </Row>
          <Row justify="space-between">
            <Col span={11}>
              <Form.Item name="isOnline" label="巡检类型" rules={[{ required: true }]}>
                <Radio.Group disabled={isOverview} options={isOnlineOptions} />
              </Form.Item>
            </Col>
          </Row>
        </>
      )
    }
    if (fieldType === 2) {
      return (
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="数值范围"
              name="rangeVal"
              rules={[{ required: true, message: '请输入数值范围' }]}
            >
              <NumRange disabled={isOverview} />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item name="isOnline" label="巡检类型" rules={[{ required: true }]}>
              <Radio.Group disabled={isOverview} options={isOnlineOptions} />
            </Form.Item>
          </Col>
        </Row>
      )
    }
    if (fieldType === 3 || fieldType === 4) {
      return (
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item name="isOnline" label="巡检类型" rules={[{ required: true }]}>
              <Radio.Group disabled={isOverview} options={isOnlineOptions} />
            </Form.Item>
          </Col>
        </Row>
      )
    }
    return null
  }
  return (
    <Modal
      open={visible}
      footer={title === '查看设备检查项' ? null : undefined}
      onCancel={onCancel}
      onOk={onOk}
      width={780}
      title={title}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={handleFinish}
        className={styles['add-form']}
        layoutMode="vertical"
        layout={{ labelCol: { span: 8 }, wrapperCol: { span: 24 } }}
        initialValues={{ isOnline: 1 }}
      >
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="项目"
              name="projectId"
              rules={[{ required: true, message: '请选择项目' }]}
            >
              <Select
                disabled={isOverview || title === '编辑设备检查项'}
                placeholder="请选择项目"
                labelInValue
                options={projectOptions}
              />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              label="资产品类"
              name="inspectionObjectId"
              rules={[{ required: true, message: '请选择资产品类' }]}
            >
              <Cascader
                disabled={isOverview || title === '编辑设备检查项'}
                fieldNames={{ value: 'id', label: 'label' }}
                options={assetClassifyTree}
                placeholder="请选择资产品类"
                maxTagCount="responsive"
                showCheckedStrategy={Cascader.SHOW_PARENT}
                onChange={onAssetsChange}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item
              label="检查项"
              name="stdName"
              rules={[
                { required: true, message: '请输入检查项' },
                { pattern: Regs.cnEnNum, message: '仅限中英文及数字' },
                { max: 30, message: '最长30个字符' },
              ]}
            >
              <Input autoComplete="off" disabled={isOverview} placeholder="请输入检查项" />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="巡检项类型"
              name="inspectionTypeId"
              rules={[{ required: true, message: '请选择巡检项类型' }]}
            >
              <Select
                disabled={isOverview}
                labelInValue
                placeholder="请输入巡检项类型"
                options={typeOptions}
              />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              label="输入类型"
              name="inputType"
              rules={[{ required: true, message: '请选择输入类型' }]}
            >
              <Select
                disabled={isOverview || title === '编辑设备检查项'}
                placeholder="请输入输入类型"
                options={INPUT_TYPE_OPTIONS}
                onChange={handleFieldChange}
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item
          noStyle
          shouldUpdate={(prev, cur) => prev.inputType !== cur.inputType}
          className={styles.item}
        >
          {({ getFieldValue }) => {
            const fieldType = getFieldValue('inputType')
            return renderField(fieldType)
          }}
        </Form.Item>
      </Form>
    </Modal>
  )
}
