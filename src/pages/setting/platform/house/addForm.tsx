/*
 * @Author: linqibin
 * @Date: 2021-12-08 10:39:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 11:44:29
 * @Description: 房屋数据-新增表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useMemo, useState, useCallback, useEffect } from 'react'
import { Form, Button, Icon, Modal } from '@/components'
import { buildHouseFormData, clientFormData } from './const'
import { Input, Radio, Select, Row, Col } from 'antd'
import { useApi } from '@/hooks'
import { Regs } from '@/utils/check'
// import { MinusCircleOutlined } from '@ant-design/icons'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { useTranslation } from 'react-i18next'
export const AddForm: React.FC<{
  projectOptions: OptionsType[]
  houseId?: number
  onFinish: (values: any) => void
  form?: FormInstanceType
  onOk?: () => void
  onCancel?: () => void
  showModal: boolean
  confirmLoading: boolean
}> = ({ projectOptions, onFinish, form, onOk, onCancel, showModal, confirmLoading }) => {
  const { t } = useTranslation('platform')
  const { useFetchBuildingOptionsApi, useFetchFloorOptionsApi } = useApi('Common')
  const { fetchBuildingOptions, buildingOptions } = useFetchBuildingOptionsApi()
  const { floorOptions, fetchFloorOptions } = useFetchFloorOptionsApi()
  const [isAddClient, setIsAddClient] = useState(0)
  const [isDeviceHouse, setIsDeviceHouse] = useState<boolean>(false)
  const houseFormData = useMemo(() => {
    return buildHouseFormData({
      projectOptions,
      buildingOptions,
      floorOptions,
      isAdd: true,
      isDeviceHouse,
    })
  }, [buildingOptions, projectOptions, isDeviceHouse, floorOptions])
  const handleFieldChange = useCallback(
    (name, e, option) => {
      if (name === 'projectId') {
        form?.setFieldsValue({
          projectCode: option.code,
          buildingId: undefined,
        })
        fetchBuildingOptions({
          projectId: e,
        })
      }
      if (name === 'buildingId') {
        form?.setFieldsValue({
          floorId: undefined,
        })
        fetchFloorOptions({
          buildingId: e,
        })
      }
      if (name === 'houseType') {
        setIsDeviceHouse(e === 3)
        form?.setFieldsValue({
          isAddResident: 0,
          houseClientAddRequestList: undefined,
        })
        setIsAddClient(0)
      }
    },
    [fetchBuildingOptions, form, fetchFloorOptions],
  )
  useEffect(() => {
    if (!showModal) {
      form?.resetFields()
      setIsAddClient(0)
    }
  }, [form, showModal])
  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={t('$新增房屋信息$')}
      width={786}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        data={houseFormData}
        row={{
          gutter: 24,
        }}
        col={{
          span: 12,
        }}
        layout={{
          labelCol: {
            span: 6,
          },
          wrapperCol: {
            span: 16,
          },
        }}
        onFinish={onFinish}
        className={styles['add-form']}
        width={680}
        style={{
          margin: 'auto',
        }}
        onChange={handleFieldChange}
      >
        <Form.Item
          name="isAddResident"
          label={t('$是否添加住户$')}
          initialValue={0}
          labelCol={{
            span: 4,
          }}
          wrapperCol={{
            span: 20,
            offset: 1,
          }}
        >
          <Radio.Group
            disabled={isDeviceHouse}
            onChange={(e) => {
              setIsAddClient(e.target.value)
              if (!e.target.value) {
                form?.setFieldsValue({
                  houseClientAddRequestList: undefined,
                })
              }
            }}
          >
            <Radio value={1}>{t('$是$')}</Radio>
            <Radio value={0}>{t('$否$')}</Radio>
          </Radio.Group>
        </Form.Item>
        <div
          className={styles.line}
          style={{
            marginTop: -10,
          }}
        />
        <Form.List name="houseClientAddRequestList">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => {
                return (
                  <div key={key} className={styles['form-item']}>
                    <div className={styles.remove}>
                      <Icon name="delete" onClick={() => remove(name)} />
                    </div>
                    <Row gutter={24}>
                      {clientFormData.map((item) => {
                        switch (item.field) {
                          case 'INPUT':
                            const pattern =
                              item.name === 'mobile'
                                ? [
                                    {
                                      pattern: Regs.mobile,
                                      message: t('$手机号码格式错误$'),
                                    },
                                  ]
                                : []
                            return (
                              <Col span={12} key={item.key}>
                                <Form.Item
                                  {...restField}
                                  name={[name, item.name]}
                                  // fieldKey={[fieldKey, item.name]}
                                  label={item.label}
                                  rules={[
                                    {
                                      required: item.required,
                                    },
                                    ...pattern,
                                  ]}
                                >
                                  <Input placeholder={`${t('$请$')}${t('$输入$')}${item.label}`} />
                                </Form.Item>
                              </Col>
                            )
                          case 'SELECT':
                            return (
                              <Col span={12} key={item.key}>
                                <Form.Item
                                  {...restField}
                                  name={[name, item.name]}
                                  // fieldKey={[fieldKey, item.name]}
                                  label={item.label}
                                  rules={[
                                    {
                                      required: item.required,
                                      message: `${t('$请$')}${t('$选择$')}${item.label}`,
                                    },
                                  ]}
                                >
                                  <Select placeholder={`${t('$请$')}${t('$选择$')}${item.label}`}>
                                    {item.options?.map((o: any) => (
                                      <Select.Option key={o.value} value={o.value}>
                                        {o.label}
                                      </Select.Option>
                                    ))}
                                  </Select>
                                </Form.Item>
                              </Col>
                            )
                          default:
                            break
                        }
                      })}
                      <div
                        className={styles.line}
                        style={{
                          marginLeft: 28,
                        }}
                      />
                    </Row>
                  </div>
                )
              })}
              <Form.Item className={styles['button-item']}>
                <Button disabled={!isAddClient} icon="add" onClick={() => add()}>
                  {t('$增加住户$')}
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>
      </Form>
    </Modal>
  )
}
