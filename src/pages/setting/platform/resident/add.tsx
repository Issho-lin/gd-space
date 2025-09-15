/*
 * @Author: linqibin
 * @Date: 2022-04-01 15:43:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 11:46:08
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useMemo, useEffect } from 'react'
import { useOptions, useFormFieldChange } from './hook'
import { FaceUpload, Form, Modal } from '@/components'
import { Col } from 'antd'
import { clientFormData } from './const'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { useTranslation } from 'react-i18next'
type PropsType = {
  projectOptions: OptionsType[]
  form: FormInstanceType
  onFinish: (values: any) => void
  showImgPath?: string
  visible: boolean
  onCancel?: () => void
  onUploadSuccess?: (res: string, url: string) => void
  confirmLoading: boolean
}
const AddForm: React.FC<PropsType> = ({
  projectOptions,
  form,
  onFinish,
  showImgPath,
  visible,
  onCancel,
  onUploadSuccess,
  confirmLoading,
}) => {
  const { t } = useTranslation('platform')
  const { projectFormData, fetchBuildingOptions, fetchHouseOptions } = useOptions(projectOptions)
  const { handleFormFiledChange } = useFormFieldChange(
    form,
    fetchBuildingOptions,
    fetchHouseOptions,
  )
  const [projectId, setProjectId] = useState<number>()
  const [buildingId, setBuildingId] = useState<number>()
  const formData = useMemo(() => {
    return [...projectFormData, ...clientFormData]
  }, [projectFormData])
  useEffect(() => {
    if (visible && !!projectOptions?.length) {
      const _project = projectOptions[0]
      form.setFieldsValue({
        projectId: _project.value,
        projectCode: _project.code,
      })
      setProjectId(_project.value)
    }
  }, [form, projectOptions, visible])
  useEffect(() => {
    ;(async () => {
      if (!projectId) {
        return
      }
      const options = await fetchBuildingOptions({
        projectId,
      })
      if (!options?.length) {
        return
      }
      const _building = options[0]
      form.setFieldsValue({
        buildingId: _building.value,
        buildingCode: _building.code,
      })
      setBuildingId(_building.value)
    })()
  }, [fetchBuildingOptions, form, projectId])
  useEffect(() => {
    ;(async () => {
      if (!buildingId) {
        return
      }
      const options = await fetchHouseOptions({
        buildingId,
      })
      if (!options?.length) {
        return
      }
      const _house = options[0]
      console.log(_house)
      form.setFieldsValue({
        houseId: _house.value,
        houseCode: _house.code,
        // @ts-ignore
        houseArea: _house?.extra?.houseArea,
        // @ts-ignore
        houseStatus: _house?.extra?.houseStatus,
      })
    })()
  }, [buildingId, fetchHouseOptions, form])
  useEffect(() => {
    if (!visible) {
      setProjectId(undefined)
      setBuildingId(undefined)
    }
  }, [visible])
  return (
    <Modal
      open={visible}
      title={t('$新增住户信息$')}
      width={760}
      onCancel={onCancel}
      onOk={() => form.submit()}
      styles={{
        body: {
          padding: 22,
        },
      }}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        data={formData}
        width={630}
        row={{
          gutter: 0,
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
        onChange={handleFormFiledChange}
        onFinish={onFinish}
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
            {/* <FaceUploader onSuccess={setClientPhoto} showImgPath={showImgPath} /> */}
            <FaceUpload onSuccess={onUploadSuccess} defaultImg={showImgPath} />
          </Form.Item>
        </Col>
      </Form>
    </Modal>
  )
}
export default AddForm
