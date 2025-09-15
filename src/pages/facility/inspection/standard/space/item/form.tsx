/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 09:09:07
 * @Description: 公司保养标准
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Modal, Form, NumRange } from '@/components'
import { Cascader, Input, Select, Radio, Row, Col } from 'antd'
import { INPUT_TYPE_OPTIONS } from '../../../const'
import { useApi } from '@/hooks'
import { Regs } from '@/utils/check'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'

export const AddForm: React.FC<{
  visible: boolean
  onCancel?: () => void
  onOk?: () => void
  form: FormInstanceType
  onFinish: (values: any) => void
  projectOptions: OptionsType[]
  projectList: any[]
  title: string
  categoryId?: number[]
  confirmLoading?: boolean
}> = ({
  title,
  visible,
  onCancel,
  onOk,
  form,
  onFinish,
  projectOptions,
  projectList,
  categoryId,
  confirmLoading
}) => {
  const { useFetchBuildingOptionsApi, useFetchDeviceRoomApi } = useApi('Common')
  const { fetchDeviceRoomOptions } = useFetchDeviceRoomApi()
  const { fetchBuildingOptions } = useFetchBuildingOptionsApi()
  const [options, setOptions] = useState<any[]>([])
  const [house, setHouse] = useState({})
  const [project, setProject] = useState({})
  const [selectOpt, setSelectOpt] = useState<{ label: string; value: string }[]>([])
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
  const initLoadData = useCallback(
    async (keys: number[]) => {
      const buildOptions: any[] | undefined = await fetchBuildingOptions({ projectId: keys[0] })
      const houseOptions: any[] | undefined = await fetchDeviceRoomOptions({
        projectId: keys[0],
        buildingId: keys[1],
      })
      const _house = houseOptions?.find((item) => item.value === keys[2])
      const _project = projectOptions.find((item) => item.value === keys[0])
      setHouse(() => ({ inspectionObjectId: _house?.value, inspectionObjectName: _house?.label }))
      setProject(() => ({ projectName: _project?.label, projectId: _project?.value }))
      setOptions(
        projectList.map((item) => ({
          ...item,
          isLeaf: false,
          level: 1,
          children: buildOptions?.map((_item) => ({
            ..._item,
            isLeaf: false,
            level: 2,
            children: houseOptions,
          })),
        })),
      )
    },
    [fetchBuildingOptions, fetchDeviceRoomOptions, projectList, projectOptions],
  )
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      let res: any = []
      if (targetOption.level === 1) {
        const data = await fetchBuildingOptions({
          projectId: targetOption.value,
        })
        res = data?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 2,
        }))
      } else if (targetOption.level === 2) {
        res = await fetchDeviceRoomOptions({
          projectId: selectedOptions[selectedOptions.length - 2].value,
          buildingId: targetOption.value,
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
    [fetchBuildingOptions, fetchDeviceRoomOptions],
  )
  const handleFinish = useCallback(
    (values) => {
      onFinish?.({
        ...values,
        ...house,
        ...project,
        valueMin: values.rangeVal ? values.rangeVal.split(',')[0] - 0 : undefined,
        valueMax: values.rangeVal ? values.rangeVal.split(',')[1] - 0 : undefined,
        rangeVal: undefined,
        inspectionTypeId: values.inspectionTypeId?.value,
        inspectionTypeName: values.inspectionTypeId?.label,
      })
    },
    [onFinish, house, project],
  )
  useEffect(() => {
    setOptions(
      projectList.map((item) => ({
        ...item,
        isLeaf: false,
        level: 1,
      })),
    )
  }, [projectList])
  // 重置表单
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  const [isOverview, setIsOverview] = useState<boolean>(false)
  useEffect(() => {
    setIsOverview(title === '查看空间检查项' ? true : false)
    const value: string = form.getFieldValue('judgeOption')
    if (value) {
      const res = value.split('/')
      setSelectOpt(Array.from(new Set(res)).map((item) => ({ label: item, value: item })))
    }
    if (categoryId?.length) initLoadData(categoryId)
  }, [form, title, initLoadData, categoryId])
  const onCascader = (_itemValue: any, itemInitial: any) => {
    const _house = itemInitial[itemInitial.length - 1]
    setHouse(() => ({ inspectionObjectId: _house.value, inspectionObjectName: _house.label }))
    const _project = itemInitial[0]
    setProject(() => ({ projectName: _project.label, projectId: _project.value }))
  }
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
      footer={title === '查看空间检查项' ? null : undefined}
      open={visible}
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
              label="空间"
              name="inspectionObjectId"
              rules={[{ required: true, message: '请选择空间' }]}
            >
              <Cascader
                disabled={isOverview || title === '编辑空间检查项'}
                onChange={onCascader}
                options={options}
                placeholder="请选择空间"
                loadData={loadData}
              />
            </Form.Item>
          </Col>
          <Col span={11} />
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item
              label="检查项"
              name="stdName"
              rules={[
                { required: true, message: '请输入检查标准名称' },
                { pattern: Regs.cnEnNum, message: '仅限中英文及数字' },
                { max: 30, message: '最长30个字符' },
              ]}
            >
              <Input autoComplete="off" disabled={isOverview} placeholder="请输入检查项名称" />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="巡检项类型"
              name="inspectionTypeId"
              rules={[{ required: true, message: '请输入巡检项类型' }]}
            >
              <Select
                disabled={isOverview}
                placeholder="请输入巡检项类型"
                labelInValue
                options={typeOptions}
              />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item label="输入类型" name="inputType" rules={[{ required: true }]}>
              <Select
                disabled={isOverview || title === '编辑空间检查项'}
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
