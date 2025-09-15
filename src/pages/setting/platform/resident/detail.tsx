/*
 * @Author: linqibin
 * @Date: 2022-04-01 15:46:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 15:01:55
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useMemo, useCallback, useEffect } from 'react'
import { Drawer, FaceUpload, Form, Icon, Select } from '@/components'
import { Row, Col, Input, DatePicker } from 'antd'
import { useOptions, useFormFieldChange } from './hook'
import cx from 'classnames'
import { clientFormData } from './const'
import styles from './form.module.less'
import dayjs from 'dayjs'
import type { FormInstanceType } from '@/components/form/type'
import { useTranslation } from 'react-i18next'
const DetailForm: React.FC<{
  projectOptions: OptionsType[]
  form: FormInstanceType
  showDrawer: boolean
  onClose: () => void
  showImgPath?: string
  clientPhoto?: string
  onUploadSuccess?: (res: string, url: string) => void
  onFinish: (values: any) => void
}> = ({
  projectOptions,
  form,
  showDrawer,
  onClose,
  showImgPath,
  clientPhoto,
  onFinish,
  onUploadSuccess,
}) => {
  const { t } = useTranslation('platform')
  const { projectFormData, fetchBuildingOptions, fetchHouseOptions } = useOptions(projectOptions)
  const { handleFormFiledChange } = useFormFieldChange(
    form,
    fetchBuildingOptions,
    fetchHouseOptions,
  )
  const [isEdit, setIsEdit] = useState(false)
  const projectFormWithTextData = useMemo(() => {
    return projectFormData.map((item) => ({
      ...item,
      isText: true,
    }))
  }, [projectFormData])
  const InputTextProps = useMemo(() => {
    if (isEdit) {
      return {}
    }
    return {
      style: {
        cursor: 'text',
        borderColor: 'transparent',
        color: '#3B3939',
        backgroundColor: 'transparent',
        padding: 0,
      },
      disabled: true,
      addonAfter: '',
      placeholder: '',
      className: 'input_text',
    }
  }, [isEdit])
  const SelectTextProps = useMemo(() => {
    if (isEdit) {
      return {}
    }
    return {
      bordered: false,
      disabled: true,
      placeholder: '',
      className: 'select_text',
    }
  }, [isEdit])
  const onFormFinish = useCallback(
    (values) => {
      onFinish?.({
        ...values,
        houseArea: values.houseArea?.replace?.('m²', ''),
        clientPhoto,
      })
      setIsEdit(false)
    },
    [clientPhoto, onFinish],
  )
  useEffect(() => {
    if (showDrawer) {
      const { projectId, buildingId, houseArea } = form.getFieldsValue()
      console.log(houseArea)
      if (projectId) {
        fetchBuildingOptions({
          projectId,
        })
      }
      if (buildingId) {
        fetchHouseOptions({
          buildingId,
        })
      }
      if (houseArea || houseArea === 0) {
        form.setFieldsValue({
          houseArea: `${houseArea}m²`,
        })
      }
    }
  }, [fetchBuildingOptions, fetchHouseOptions, form, showDrawer])
  return (
    <Drawer
      open={showDrawer}
      title={t('$住户信息详情$')}
      width={640}
      onClose={onClose}
      afterOpenChange={(v) => {
        if (!v) {
          form.resetFields()
          setIsEdit(false)
        }
      }}
    >
      <div className={styles['form-title']}>{t('$项目信息$')}</div>
      <Form
        form={form}
        data={projectFormWithTextData}
        width={572}
        row={{
          gutter: 24,
        }}
        col={{
          span: 12,
        }}
        layout={{
          labelCol: {
            span: 8,
          },
          wrapperCol: {
            span: 16,
          },
        }}
        onChange={handleFormFiledChange}
        onFinish={onFormFinish}
        className={cx(
          {
            [styles['is-text']]: !isEdit,
          },
          styles['edit-form'],
        )}
      >
        <div
          className={styles['form-title']}
          style={{
            marginTop: 15,
          }}
        >
          {t('$住户信息$')}
          {isEdit ? (
            <a
              onClick={() => {
                form.submit()
              }}
            >
              {t('$确定$')}
            </a>
          ) : (
            <a onClick={() => setIsEdit(true)}>
              <Icon name="edit" className={styles['edit-icon']} />
              {t('$编辑$')}
            </a>
          )}
        </div>
        <Row gutter={24}>
          {clientFormData.map((item) => {
            switch (item.field) {
              case 'INPUT':
                return (
                  <Col key={item.key} span={12}>
                    <Form.Item name={item.name} label={item.label} rules={isEdit ? item.rules : []}>
                      <Input
                        placeholder={`${t('$请$')}${t('$输入$')}${item.label}`}
                        {...InputTextProps}
                      />
                    </Form.Item>
                  </Col>
                )
              case 'SELECT':
                return (
                  <Col key={item.key} span={12}>
                    <Form.Item name={item.name} label={item.label} rules={isEdit ? item.rules : []}>
                      <Select
                        placeholder={`${t('$请$')}${t('$选择$')}${item.label}`}
                        {...SelectTextProps}
                      >
                        {item.options?.map((o) => (
                          <Select.Option key={o.value} value={o.value}>
                            {o.label}
                          </Select.Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                )
              case 'DATEPICKER':
                return (
                  <Col key={item.key} span={12}>
                    <Form.Item name={item.name} label={item.label}>
                      <DatePicker
                        {...SelectTextProps}
                        style={{
                          width: '100%',
                        }}
                        disabledDate={(cur: any) => {
                          return cur && dayjs().subtract(1, 'day').isAfter(cur)
                        }}
                      />
                    </Form.Item>
                  </Col>
                )
              default:
                break
            }
          })}
          <Col span={24}>
            <Form.Item
              label={t('$人脸图像$')}
              labelCol={{
                span: 4,
              }}
            >
              {isEdit ? (
                // <FaceUploader onSuccess={onUploadSuccess} showImgPath={showImgPath} />
                <FaceUpload onSuccess={onUploadSuccess} defaultImg={showImgPath} />
              ) : (
                <img width={110} src={showImgPath} alt="" />
              )}
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Drawer>
  )
}
export default DetailForm
