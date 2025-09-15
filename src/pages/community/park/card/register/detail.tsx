/*
 * @Author: linqibin
 * @Date: 2022-02-23 08:47:42
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 09:13:02
 * @Description: 月卡详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useReducer, useState } from 'react'
import { Drawer, Form, Icon, Table, PreviewImg, ParkPanel, SubTitle, Loading } from '@/components'
import { useApi } from '@/hooks'
import { carFormData, detailMap, recordColumns } from './const'
import styles from './detail.module.less'
import { LicencePlateColor } from '@/assets/define/const'

type PropsType = {
  visible: boolean
  onClose?: () => void
  id?: number
}
export default function ({ visible, onClose, id }: PropsType) {
  const { useParkCardRegisterApi } = useApi('ParkCard')
  const { fetchCardDetail, cardDetail, detailLoading } = useParkCardRegisterApi()

  const [, forceupdate] = useReducer((x) => x + 1, 0)

  const [carPicList, setCarPicList] = useState<
    {
      img: string
      name: string
    }[]
  >([])

  const [form] = Form.useForm()

  useEffect(() => {
    if (visible && id) {
      fetchCardDetail({ id })
    }
  }, [fetchCardDetail, id, visible])

  useEffect(() => {
    if (!cardDetail) {
      return
    }
    form.setFieldsValue({
      plate: cardDetail.plate,
      carBrand: cardDetail.carBrand,
      carColour: cardDetail.carColour,
      carOwnerMobile: cardDetail.carOwnerMobile,
      carOwner: cardDetail.carOwner,
      plateColor: LicencePlateColor.find((item) => item.value === cardDetail.plateColor)?.label,
    })
    setCarPicList([
      {
        img: cardDetail.showCarPicture,
        name: '车辆',
      },
      {
        img: cardDetail.showCarInsurancePicture,
        name: '交强险',
      },
      {
        img: cardDetail.showPassLicensePicture,
        name: '行驶证(正)',
      },
      {
        img: cardDetail.showPassLicenseBackPicture,
        name: '行驶证(副)',
      },
      {
        img: cardDetail.showDrivingLicensePicture,
        name: '驾驶证(正)',
      },
      {
        img: cardDetail.showDrivingLicenseBackPicture,
        name: '驾驶证(副)',
      },
    ])
    forceupdate()
  }, [cardDetail, form])

  return (
    <Drawer
      open={visible}
      width={830}
      title="月卡详情"
      subtitleStyle={{ marginBottom: 10 }}
      onClose={onClose}
    >
      <ParkPanel plate={cardDetail?.plate} data={detailMap(cardDetail)} span={12} />

      <SubTitle style={{ marginTop: 32, marginBottom: 10 }}>车辆信息</SubTitle>

      <Form
        form={form}
        className={styles['car-form']}
        data={carFormData}
        row={{ gutter: 0 }}
        col={{ span: 8 }}
        labelAlign="left"
        layout={{ labelCol: { span: 8.5 }, wrapperCol: { span: 15.5 } }}
      >
        <div>
          <span className={styles.label}>车辆资料：</span>
          <ul className={styles['car-list']}>
            {carPicList.map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <li key={index}>
                <div className={styles.card}>
                  {!!item.img ? (
                    <PreviewImg src={item.img} width={118} height={86} />
                  ) : (
                    <Icon name="pic" color="#D3E9FB" size={20} />
                  )}
                </div>
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Form>
      <SubTitle style={{ marginBottom: 10, marginTop: 32 }}>办理记录</SubTitle>
      <Table
        rowKey="id"
        columns={recordColumns}
        dataSource={cardDetail?.logList || []}
        pagination={false}
      />
      <Loading show={detailLoading}/>
    </Drawer>
  )
}
