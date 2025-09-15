/*
 * @Author: linqibin
 * @Date: 2022-01-05 15:13:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 09:34:10
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form } from '@/components'
import { Input, Radio, Select } from 'antd'
import cx from 'classnames'
import styles from './form.old.module.less'
import { useTranslation } from 'react-i18next'
const { OptGroup, Option } = Select
export const AddForm: React.FC<{
  visible: boolean
  onCancel?: () => void
}> = ({ visible, onCancel }) => {
  const { t } = useTranslation('open')
  return (
    <Modal visible={visible} onCancel={onCancel} width={640} title={t('$添加设备$')}>
      <Form
        className={styles.form}
        width="100%"
        layout={{
          labelCol: {
            span: 6,
          },
          wrapperCol: {
            span: 14,
          },
        }}
      >
        <Form.Item label={t('$设备所属平台$')} name="platform">
          <Select
            showSearch
            optionFilterProp="children"
            dropdownRender={(menu) => {
              return <div className={styles['select-dropdown']}>{menu}</div>
            }}
          >
            <OptGroup label={<span className={styles['option-group']}>{t('$楼宇平台$')}</span>}>
              <Option value={1}>{t('$金地楼宇iot$')}</Option>
            </OptGroup>
            <OptGroup label={<span className={styles['option-group']}>{t('$生态平台$')}</span>}>
              <Option value={2}>{t('$捷顺天启平台$')}</Option>
              <Option value={3}>{t('$阿里IoT平台$')}</Option>
              <Option value={4}>{t('$达闼开放平台$')}</Option>
            </OptGroup>
          </Select>
        </Form.Item>
        <Form.Item label={t('$所属应用$')} name="apply">
          <Select
            dropdownRender={(menu) => {
              return (
                <div className={styles['select-dropdown']}>
                  {menu}
                  <a className={styles['add-apply']}>{t('$+添加应用$')}</a>
                </div>
              )
            }}
          >
            <Option value={1}>{t('$金海湾花园$')}</Option>
            <Option value={2}>{t('$金海湾花园$')}</Option>
            <Option value={3}>{t('$金海湾花园$')}</Option>
          </Select>
        </Form.Item>
        <Form.Item
          colon={false}
          label={<span className={styles['split-label']}>{t('$设备信息$')}</span>}
        >
          <div className={styles['split-line']} />
        </Form.Item>
        <Form.Item label={t('$产品名称$')} name="productName">
          <Input placeholder={t('$请输入产品名称$')} />
        </Form.Item>
        <Form.Item label={t('$节点类型$')} name="nodeType">
          <Radio.Group>
            <Radio value={1}>{t('$直连设备$')}</Radio>
            <Radio value={2}>{t('$网关子设备$')}</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label={t('$所属产品$')} name="product">
          <Select
            dropdownRender={(menu) => {
              return (
                <div className={styles['select-dropdown']}>
                  <div className={styles.tabs}>
                    <span className={cx(styles['tab-item'], styles.active)}>{t('$生态产品$')}</span>
                    <span className={styles['tab-item']}>{t('$我的产品$')}</span>
                  </div>
                  {menu}
                </div>
              )
            }}
          >
            <Option value={1}>{t('$达闼门禁G2020$')}</Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  )
}
