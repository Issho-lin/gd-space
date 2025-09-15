/*
 * @Author: linqibin
 * @Date: 2022-03-08 14:44:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 15:03:32
 * @Description: 车辆新增编辑表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Form, Select, UploadWithPreview } from '@/components'
import { Col, Input, Row, Space } from 'antd'
import Title from './title'
import { Regs } from '@/utils/check'
import { provice } from '@/components/plate/keyboard'
import { LicencePlateColor } from '@/assets/define/const'
import styles from './car.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { requireImage } from '@/utils/tool'

export type CarPicType = {
  carPicture?: string
  showCarPicture?: string
  carInsurancePicture?: string
  showCarInsurancePicture?: string
  passLicensePicture?: string
  showPassLicensePicture?: string
  passLicenseBackPicture?: string
  showPassLicenseBackPicture?: string
  drivingLicensePicture?: string
  showDrivingLicensePicture?: string
  drivingLicenseBackPicture?: string
  showDrivingLicenseBackPicture?: string
}

export const CarForm: React.FC<{
  form: FormInstanceType
  onFinish: (values: any) => void
  title?: string
  carPics?: CarPicType
}> = ({ form, onFinish, title, carPics }) => {
  const [carPicture, setCarPicture] = useState<string>()
  const [carInsurancePicture, setCarInsurancePicture] = useState<string>()
  const [drivingLicensePicture, setDrivingLicensePicture] = useState<string>()
  const [drivingLicenseBackPicture, setDrivingLicenseBackPicture] = useState<string>()
  const [passLicensePicture, setPassLicensePicture] = useState<string>()
  const [passLicenseBackPicture, setPassLicenseBackPicture] = useState<string>()

  const handleFinish = useCallback(
    (values) => {
      onFinish?.({
        ...values,
        carPicture,
        carInsurancePicture,
        drivingLicensePicture,
        drivingLicenseBackPicture,
        passLicensePicture,
        passLicenseBackPicture,
        plate: values.plateProvince + values.plateNo?.toLocaleUpperCase(),
        plateProvince: undefined,
      })
    },
    [
      carInsurancePicture,
      carPicture,
      drivingLicenseBackPicture,
      drivingLicensePicture,
      onFinish,
      passLicenseBackPicture,
      passLicensePicture,
    ],
  )

  useEffect(() => {
    if (!carPics) {
      return
    }
    setCarPicture(carPics.carPicture)
    setCarInsurancePicture(carPics.carInsurancePicture)
    setPassLicensePicture(carPics.passLicensePicture)
    setPassLicenseBackPicture(carPics.passLicenseBackPicture)
    setDrivingLicensePicture(carPics.drivingLicensePicture)
    setDrivingLicenseBackPicture(carPics.drivingLicenseBackPicture)
  }, [carPics])

  return (
    <>
      <Form
        form={form}
        width={623}
        style={{ margin: 'auto' }}
        className={styles.form}
        onFinish={handleFinish}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 17 } }}
      >
        {title && <Title type="sub">{title}</Title>}
        <Row gutter={20}>
          <Col span={12}>
            <Form.Item label="车牌号码" className="plate-item" required style={{ display: 'flex' }}>
              <Space.Compact>
                <Form.Item name="plateProvince" initialValue="粤" noStyle>
                  <Select style={{ width: 48 }} suffixIcon={null} className="province-selector">
                    {provice.map((item) => (
                      <Select.Option key={item} value={item}>
                        {item}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  name="plateNo"
                  rules={[{ required: true, message: '请输入一个新的车牌号码' }]}
                  noStyle
                >
                  <Input
                    placeholder="请输入新车牌号"
                    className="plate-input"
                    style={{ width: 160 }}
                  />
                </Form.Item>
              </Space.Compact>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="plateColor"
              label="车牌颜色"
              rules={[{ required: true, message: '请选择车牌颜色' }]}
            >
              <Select options={LicencePlateColor} placeholder="请选择车牌颜色" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="carBrand" label="品牌型号">
              <Input placeholder="请输入品牌型号" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="carColour" label="车辆颜色">
              <Input placeholder="请输入车辆颜色" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="carOwner" label="车辆所有人" rules={[{ required: true }]}>
              <Input placeholder="请输入车辆所有人" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="carOwnerMobile"
              label="手机号码"
              rules={[
                { required: true },
                { pattern: Regs.mobile, message: '请输入正确格式的手机号码' },
              ]}
            >
              <Input placeholder="请输入手机号码" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
      <div className={styles['car-info']}>
        <Title type="sub">车辆资料</Title>
        <ul className={styles['car-list']}>
          <li>
            <UploadWithPreview
              height={86}
              onSuccess={setCarPicture}
              defaultImg={carPics?.showCarPicture}
              onRemove={() => {
                setCarPicture(undefined)
              }}
              icon={<img src={requireImage('@/assets/img/community/park/car/img-1.png')} width={33} />}
            />
            <span className={styles.label}>车辆图片</span>
          </li>
          <li>
            <UploadWithPreview
              height={86}
              onSuccess={setCarInsurancePicture}
              defaultImg={carPics?.showCarInsurancePicture}
              onRemove={() => {
                setCarInsurancePicture(undefined)
              }}
              icon={<img src={requireImage('@/assets/img/community/park/car/img-2.png')} width={26} />}
            />
            <span className={styles.label}>交强险</span>
          </li>
          <li>
            <UploadWithPreview
              height={86}
              onSuccess={setPassLicensePicture}
              defaultImg={carPics?.showPassLicensePicture}
              onRemove={() => {
                setPassLicensePicture(undefined)
              }}
              icon={<img src={requireImage('@/assets/img/community/park/car/img-3.png')} width={39} />}
            />
            <span className={styles.label}>行驶证（正页）</span>
          </li>
          <li>
            <UploadWithPreview
              height={86}
              onSuccess={setPassLicenseBackPicture}
              defaultImg={carPics?.showPassLicenseBackPicture}
              onRemove={() => {
                setPassLicenseBackPicture(undefined)
              }}
              icon={<img src={requireImage('@/assets/img/community/park/car/img-4.png')} width={38} />}
            />
            <span className={styles.label}>行驶证（副页）</span>
          </li>
          <li>
            <UploadWithPreview
              height={86}
              onSuccess={setDrivingLicensePicture}
              defaultImg={carPics?.showDrivingLicensePicture}
              onRemove={() => {
                setDrivingLicensePicture(undefined)
              }}
              icon={<img src={requireImage('@/assets/img/community/park/car/img-5.png')} width={39} />}
            />
            <span className={styles.label}>驾驶证（正页）</span>
          </li>
          <li>
            <UploadWithPreview
              height={86}
              onSuccess={setDrivingLicenseBackPicture}
              defaultImg={carPics?.showDrivingLicenseBackPicture}
              onRemove={() => {
                setDrivingLicenseBackPicture(undefined)
              }}
              icon={<img src={requireImage('@/assets/img/community/park/car/img-6.png')} width={38} />}
            />
            <span className={styles.label}>驾驶证（副页）</span>
          </li>
        </ul>
      </div>
    </>
  )
}
export default CarForm
