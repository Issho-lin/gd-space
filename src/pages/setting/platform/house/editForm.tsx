/*
 * @Author: linqibin
 * @Date: 2021-12-08 15:09:15
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 09:22:50
 * @Description: 房屋数据-编辑表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useState, useCallback, useEffect, useRef } from 'react'
import { Form, Icon, Button, Drawer } from '@/components'
import { Row, Col, Form as _Form, Input, Select, message } from 'antd'
import { buildHouseFormData, clientFormData } from './const'
import { useApi } from '@/hooks'
import cx from 'classnames'
import { Regs } from '@/utils/check'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { useTranslation } from 'react-i18next'
export const EditForm: React.FC<{
  projectOptions: OptionsType[]
  houseForm: FormInstanceType
  clientForm: FormInstanceType
  onHouseEditFinish?: (values: any) => void
  onClientEditFinish?: (values: any) => void
  visible: boolean
  onClose?: () => void
}> = ({
  projectOptions,
  houseForm,
  clientForm,
  onHouseEditFinish,
  onClientEditFinish,
  visible,
  onClose,
}) => {
  const { t } = useTranslation('platform')
  const { useFetchBuildingOptionsApi, useFetchFloorOptionsApi } = useApi('Common')
  const { fetchBuildingOptions, buildingOptions } = useFetchBuildingOptionsApi()
  const { floorOptions, fetchFloorOptions } = useFetchFloorOptionsApi()
  const [isEditHouse, setIsEditHouse] = useState(false)
  const [isEditClient, setIsEditClient] = useState(false)
  const houseArea = useRef<string>()
  const houseFormData = useMemo(() => {
    const Fileds = buildHouseFormData({
      floorOptions,
      projectOptions,
      buildingOptions,
      isText: !isEditHouse,
    })
    Fileds.map((item, idx) => {
      if (item.label === t('$项目名称$')) {
        Fileds[idx].field = 'TEXT'
        Fileds[idx].name = 'projectName'
      }
    })
    return Fileds
  }, [floorOptions, projectOptions, buildingOptions, isEditHouse, t])
  const handleHouseEditFinish = useCallback(
    (values) => {
      setIsEditHouse(false)
      const clientsData = clientForm.getFieldsValue()
      onHouseEditFinish?.({
        ...values,
        ...clientsData,
      })
      houseArea.current = values.houseArea
      houseForm.setFieldsValue({
        houseArea: houseArea.current ? `${houseArea.current}m²` : undefined,
      })
    },
    [clientForm, onHouseEditFinish, houseForm],
  )
  const handleClientEditFinish = useCallback(
    (values) => {
      setIsEditClient(false)
      const houseData = houseForm.getFieldsValue()
      onClientEditFinish?.({
        ...values,
        ...houseData,
        houseArea: houseData.houseArea?.replace?.('m²', ''),
      })
    },
    [onClientEditFinish, houseForm],
  )
  const handleFieldChange = useCallback(
    (name, e, option) => {
      if (name === 'projectId') {
        houseForm?.setFieldsValue({
          projectCode: option.code,
        })
        fetchBuildingOptions({
          projectId: e,
        })
      }
    },
    [fetchBuildingOptions, houseForm],
  )
  const InputTextProps = useMemo(() => {
    if (isEditClient) {
      return {}
    }
    return {
      style: {
        cursor: 'text',
        borderColor: 'transparent',
        // color: '#3B3939',
        backgroundColor: 'transparent',
        padding: 0,
      },
      disabled: true,
      addonAfter: '',
      placeholder: '',
      className: 'input_text',
    }
  }, [isEditClient])
  const SelectTextProps = useMemo(() => {
    if (isEditClient) {
      return {}
    }
    return {
      bordered: false,
      disabled: true,
      placeholder: '',
      className: 'select_text',
    }
  }, [isEditClient])
  const getRules = useCallback(
    (name: string, label: string, required: boolean, select?: boolean) => {
      if (isEditClient) {
        if (name === 'mobile') {
          return {
            rules: [
              {
                required,
              },
              {
                pattern: Regs.mobile,
                message: t('$手机号码格式错误$'),
              },
            ],
          }
        }
        return {
          rules: [
            {
              required,
              message: `${t('$请$')}${select ? t('$选择$') : t('$输入$')}${label}`,
            },
          ],
        }
      }
      return {}
    },
    [isEditClient, t],
  )
  useEffect(() => {
    if (!visible) {
      setIsEditClient(false)
      setIsEditHouse(false)
      houseArea.current = ''
      houseForm.resetFields()
      clientForm.resetFields()
    } else {
      const projectId = houseForm.getFieldValue('projectId')
      const buildingId = houseForm.getFieldValue('buildingId')
      const _houseArea = houseForm.getFieldValue('houseArea')
      if (projectId) {
        fetchBuildingOptions({
          projectId,
        })
      }
      if (buildingId) {
        fetchFloorOptions({
          buildingId,
        })
      }
      if (_houseArea || _houseArea === 0) {
        houseArea.current = _houseArea
        houseForm.setFieldsValue({
          houseArea: `${_houseArea}m²`,
        })
      }
    }
  }, [clientForm, fetchBuildingOptions, houseForm, visible, fetchFloorOptions])
  return (
    <Drawer open={visible} onClose={onClose} title={t('$房屋数据详情$')} width={642}>
      <div className={styles['edit-form']}>
        <div className={styles['house-info']}>
          <h3 className={styles.title}>
            {t('$房屋信息$')}
            {!isEditHouse ? (
              <a
                onClick={() => {
                  if (isEditClient) {
                    message.info(t('$请先将编辑的住户信息保存$'))
                    return
                  }
                  setIsEditHouse(true)
                  houseForm.setFieldsValue({
                    houseArea: houseArea.current,
                  })
                }}
              >
                <Icon name="edit" className={styles['edit-icon']} />
                {t('$编辑$')}
              </a>
            ) : (
              <a
                onClick={() => {
                  houseForm.submit()
                }}
              >
                {t('$确定$')}
              </a>
            )}
          </h3>
          <div
            className={cx(styles['house-form'], {
              [styles['is-text']]: !isEditHouse,
            })}
          >
            <Form
              form={houseForm}
              data={houseFormData}
              width={528}
              row={{
                gutter: 24,
              }}
              col={{
                span: 12,
              }}
              onFinish={handleHouseEditFinish}
              layout={{
                labelCol: {
                  span: 8,
                },
                wrapperCol: {
                  span: 16,
                },
              }}
              onChange={handleFieldChange}
            />
          </div>
        </div>
        <div className={styles['resident-data']}>
          <h3 className={styles.title}>
            {t('$住户信息$')}
            {/* <a>完善信息</a> */}
            {!isEditClient ? (
              <a
                onClick={() => {
                  if (isEditHouse) {
                    message.info(t('$请先将编辑的房屋信息保存$'))
                    return
                  }
                  setIsEditClient(true)
                }}
              >
                <Icon name="edit" className={styles['edit-icon']} />
                {t('$完善信息$')}
              </a>
            ) : (
              <a onClick={() => clientForm.submit()}>{t('$确定$')}</a>
            )}
          </h3>
          <div className={styles['resident-edit']}>
            <div
              className={cx(styles['resident-form'], {
                [styles['is-text']]: !isEditClient,
              })}
            >
              <_Form
                form={clientForm}
                labelCol={{
                  span: 7,
                }}
                wrapperCol={{
                  span: 16,
                }}
                onFinish={handleClientEditFinish}
              >
                <_Form.List name="houseClientUpdateRequestList">
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, ...restField }) => {
                        // console.log(restField, key, name, fieldKey)
                        return (
                          <div key={key} className={styles['form-item']}>
                            {isEditClient && (
                              <div className={styles.remove}>
                                <Icon name="delete" onClick={() => remove(name)} />
                              </div>
                            )}
                            <Row gutter={24}>
                              {clientFormData.map((item) => {
                                switch (item.field) {
                                  case 'INPUT':
                                    return (
                                      <Col span={12} key={item.key}>
                                        <_Form.Item
                                          {...restField}
                                          name={[name, item.name]}
                                          // fieldKey={[fieldKey, item.name]}
                                          label={item.label}
                                          {...getRules(item.name, item.label, item.required)}
                                        >
                                          <Input
                                            placeholder={`${t('$请$')}${t('$输入$')}${item.label}`}
                                            {...InputTextProps}
                                          />
                                        </_Form.Item>
                                      </Col>
                                    )
                                  case 'SELECT':
                                    return (
                                      <Col span={12} key={item.key}>
                                        <_Form.Item
                                          {...restField}
                                          name={[name, item.name]}
                                          // fieldKey={[fieldKey, item.name]}
                                          label={item.label}
                                          {...getRules(item.name, item.label, item.required, true)}
                                        >
                                          <Select
                                            placeholder={`${t('$请$')}${t('$选择$')}${item.label}`}
                                            {...SelectTextProps}
                                          >
                                            {item.options?.map((o: any) => (
                                              <Select.Option key={o.value} value={o.value}>
                                                {o.label}
                                              </Select.Option>
                                            ))}
                                          </Select>
                                        </_Form.Item>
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
                      {isEditClient && (
                        <_Form.Item className={styles['button-item']}>
                          <Button onClick={() => add()} icon="add">
                            {t('$增加住户$')}
                          </Button>
                        </_Form.Item>
                      )}
                    </>
                  )}
                </_Form.List>
              </_Form>
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  )
}
