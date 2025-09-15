/*
 * @Author: linqibin
 * @Date: 2024-12-10 10:16:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 16:17:31
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Descriptions, Form, Modal, PreviewImg } from '@/components'
import { useApi } from '@/hooks'
import { useUserStore } from '@store/user'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './detail.module.less'

interface IProps {
  visible?: boolean
  onCancel?: VoidFunction
  dataId?: string
  dataType?: string
}

const Picture: React.FC<{ value?: string }> = ({ value = '' }) => {
  const imagePath = useUserStore((state) => state.imagePath)
  return <PreviewImg src={imagePath + value} />
}

const RichText: React.FC<{ value?: string }> = ({ value = '' }) => {
  return <div className={styles.rich_text} dangerouslySetInnerHTML={{ __html: value }} />
}

const Text: React.FC<{ value?: string }> = ({ value = '' }) => {
  return <span>{value}</span>
}

const Detail: React.FC<IProps> = ({ visible, onCancel, dataId, dataType }) => {
  const { t } = useTranslation('platform')
  const { useOrgInfo } = useApi('Org')
  const { getOrgInfo } = useOrgInfo()
  const { useProjectInfo } = useApi('Project')
  const { getProjectInfo } = useProjectInfo()

  const [form] = Form.useForm()

  useEffect(() => {
    if (!visible || !dataId) {
      return
    }
    if (dataType === 'org') {
      getOrgInfo({ orgId: +dataId }).then((res) => {
        if (!res) {
          form.resetFields()
          return
        }
        form.setFieldsValue(res)
      })
    } else {
      getProjectInfo({ projectId: +dataId }).then((res) => {
        console.log(res)
        if (!res) {
          form.resetFields()
          return
        }
        form.setFieldsValue({
          ...res,
          address: `${res.province ?? ''}${res.city ?? ''}${res.district ?? ''}${res.street}`,
          lnglat: `${res.longitude}，${res.latitude}`,
          projectArea: `${res.projectArea ?? '--'} m²`,
        })
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataId, dataType, visible])

  return (
    <Modal
      title={dataType === 'org' ? '机构信息' : '项目信息'}
      width={880}
      open={visible}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} labelAlign="left">
        {dataType === 'org' ? (
          <Descriptions>
            <Descriptions.Item label="上级机构" span={24}>
              <Form.Item noStyle name="parentName">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label="机构名称" span={24}>
              <Form.Item noStyle name="orgName">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label="机构编号" span={24}>
              <Form.Item noStyle name="orgCode">
                <Text />
              </Form.Item>
            </Descriptions.Item>
          </Descriptions>
        ) : (
          <Descriptions>
            <Descriptions.Item label={t('$项目名称$')} span={24}>
              <Form.Item noStyle name="projectName">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$项目编号$')} span={12}>
              <Form.Item noStyle name="projectCode">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$项目类型$')} span={12}>
              <Form.Item noStyle name="projectTypeName">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$关联机构$')} span={12}>
              <Form.Item noStyle name="orgName">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$项目管理员$')} span={12}>
              <Form.Item noStyle name="managerName">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$联系电话$')} span={12}>
              <Form.Item noStyle name="telephone">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$项目面积$')} span={12}>
              <Form.Item noStyle name="projectArea">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$项目地址$')} span={24}>
              <Form.Item noStyle name="address">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$项目图片$')} span={24}>
              <Form.Item noStyle name="projectImg">
                <Picture />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$项目介绍$')} span={24}>
              <Form.Item noStyle name="remarks">
                <Text />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label={t('$项目详情$')} span={24}>
              <Form.Item noStyle name="projectDetail">
                <RichText />
              </Form.Item>
            </Descriptions.Item>
          </Descriptions>
        )}
      </Form>
    </Modal>
  )
}
export default Detail
