/*
 * @Author: linqibin
 * @Date: 2022-04-01 15:53:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 11:45:36
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo } from 'react'
import { FaceUpload, Form, Modal } from '@/components'
import { clientFormData } from './const'
import { useFormFieldChange, useOptions } from './hook'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { Col } from 'antd'
import { useTranslation } from 'react-i18next'
const EditForm: React.FC<{
  form: FormInstanceType
  onFinish: (values: any) => void
  showImgPath?: string
  onUploadSuccess?: (res: string, url: string) => void
  projectOptions: OptionsType[]
  visible: boolean
  onCancel?: () => void
  confirmLoading: boolean
}> = ({
  form,
  onFinish,
  showImgPath,
  onUploadSuccess,
  projectOptions,
  visible,
  onCancel,
  confirmLoading,
}) => {
  const { t } = useTranslation('platform')
  const { projectFormData, fetchBuildingOptions, fetchHouseOptions } = useOptions(projectOptions)
  const { handleFormFiledChange } = useFormFieldChange(
    form,
    fetchBuildingOptions,
    fetchHouseOptions,
  )
  const formData = useMemo(() => {
    console.log(projectFormData, 'projectFormData')
    return [
      ...projectFormData.map((item) => ({
        ...item,
        props: {
          ...item.props,
          disabled: item.props?.disabled || item.name === 'projectId',
          placeholder: '',
        },
      })),
      ...clientFormData,
    ]
  }, [projectFormData])
  useEffect(() => {
    if (visible) {
      const { projectId, buildingId } = form.getFieldsValue()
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
    }
  }, [fetchBuildingOptions, fetchHouseOptions, form, visible])
  return (
    <Modal
      open={visible}
      title={t('$编辑住户信息$')}
      width={740}
      onCancel={onCancel}
      onOk={() => form.submit()}
      styles={{
        body: {
          padding: 22,
        },
      }}
      centered
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        data={formData}
        width={630}
        row={{
          gutter: 24,
        }}
        col={{
          span: 12,
        }}
        layout={{
          labelCol: {
            span: 7,
          },
          wrapperCol: {
            span: 16,
          },
        }}
        style={{
          margin: 'auto',
        }}
        onFinish={onFinish}
        onChange={handleFormFiledChange}
        className={styles.form}
      >
        <Col span={12}>
          <Form.Item
            label={t('$人脸采集$')}
            labelCol={{
              span: 7,
            }}
            style={{
              marginBottom: '0px',
            }}
          >
            {/* <FaceUploader onSuccess={onUploadSuccess} showImgPath={showImgPath} /> */}
            <FaceUpload onSuccess={onUploadSuccess} defaultImg={showImgPath} />
          </Form.Item>
        </Col>
      </Form>
    </Modal>
  )
}
export default EditForm
