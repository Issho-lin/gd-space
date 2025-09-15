/*
 * @Author: linqibin
 * @Date: 2022-02-23 10:24:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 09:14:27
 * @Description: 月卡基础信息表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Icon, PreviewImg, SubTitle } from '@/components'
import { Col, Row } from 'antd'
import styles from './basic.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { LicencePlateColor } from '@/assets/define/const'

type PropsType = {
  form: FormInstanceType
  carPicList: string[]
}

export default function ({ form, carPicList }: PropsType) {
  return (
    <Form
      form={form}
      className={styles.form}
      width={670}
      style={{ margin: 'auto' }}
      labelAlign="left"
      layout={{ wrapperCol: { span: 24 }, labelCol: { span: 0 } }}
    >
      <Row className={styles['basic-form']}>
        <Col span={12} className={styles.left}>
          <Form.Item className={styles.plate}>
            <span>
              <label>车牌号：</label>
              <span>
                {form?.getFieldValue('plate')
                  ? form
                      ?.getFieldValue('plate')
                      ?.split('')
                      .map((item: any) => {
                        return <span key={item} className={styles.plateStr}>{item}</span>
                      })
                  : '--'}
              </span>
            </span>
          </Form.Item>
          <Form.Item>
            <span>
              <label>月卡套餐：</label>
              <span className={styles.orange}>{form?.getFieldValue('packageName')}</span>
            </span>
          </Form.Item>
        </Col>

        <Col span={12}>
          <Form.Item>
            <span>
              <label>办理人：</label>
              {form?.getFieldValue('userName')}
            </span>
          </Form.Item>
          <Form.Item>
            <span>
              <label>手机号码：</label>
              {form?.getFieldValue('userMobile')}
            </span>
          </Form.Item>
          <Form.Item>
            <span>
              <label>有效期：</label>
              {form?.getFieldValue('startTime')}~{form?.getFieldValue('endTime')}
            </span>
          </Form.Item>
        </Col>
      </Row>

      <SubTitle>车辆信息</SubTitle>
      <Row className={styles['car-form']}>
        <Col span={8}>
          <Form.Item>
            <span>
              <label>车牌号码：</label>
              {form?.getFieldValue('plate')}
            </span>
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item>
            <span>
              <label>车牌颜色：</label>
              {
                LicencePlateColor.find((item) => item.value === form?.getFieldValue('plateColor'))
                  ?.label
              }
            </span>
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item>
            <span>
              <label>车辆品牌：</label>
              {form?.getFieldValue('carBrand')}
            </span>
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item>
            <span>
              <label>车辆颜色：</label>
              {form?.getFieldValue('carColour') || '--'}
            </span>
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item>
            <span>
              <label>车辆所有人：</label>
              {form?.getFieldValue('carOwner')}
            </span>
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item>
            <span>
              <label>手机号码：</label>
              {form?.getFieldValue('carOwnerMobile')}
            </span>
          </Form.Item>
        </Col>
        {carPicList?.length > 0 && (
          <Col span={24} className={styles.imgList}>
            <Form.Item>
              <label style={{ lineHeight: '32px' }}>车辆资料：</label>
              <Row gutter={8}>
                {carPicList.map((item, index) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <Col key={index} span={4} style={{ height: 86 }} className={styles.previewImg}>
                    {!!item ? (
                      <PreviewImg src={item} width="100%" height="100%" />
                    ) : (
                      <div className={styles.icon}>
                        <Icon name="pic" color="#D3E9FB" size={20} />
                      </div>
                    )}
                  </Col>
                ))}
              </Row>
            </Form.Item>
          </Col>
        )}
      </Row>
    </Form>
  )
}
