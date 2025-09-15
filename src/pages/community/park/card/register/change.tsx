/*
 * @Author: linqibin
 * @Date: 2022-02-23 09:53:06
 * @LastEditors: linqibin
 * @LastEditTime: 2022-03-08 16:30:56
 * @Description: 月卡变更
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState } from 'react'
import { Modal } from '@/components'
import Basic from './basic'
import { carPicKeys } from './const'
import CarForm from './car'
import type { CarPicType } from './car'
import type { FormInstanceType } from '@/components/form/type'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  basicForm: FormInstanceType
  carPicList: string[]
  onFinish: (values: any) => void
}

export default function ({ visible, onCancel, form, basicForm, carPicList, onFinish }: PropsType) {
  const [carPics, setCarPics] = useState<CarPicType>()
  useEffect(() => {
    if (visible) {
      carPicKeys.forEach((k) => {
        setCarPics((v) => ({
          ...v,
          [k]: form.getFieldValue(k),
        }))
      })
    } else {
      setCarPics(undefined)
      form.resetFields()
    }
  }, [visible, form])
  return (
    <Modal
      open={visible}
      className="change-modal"
      onCancel={onCancel}
      title="月卡变更"
      width={760}
      onOk={() => {
        form.submit()
      }}
    >
      <Basic form={basicForm} carPicList={carPicList} />
      <CarForm title="业务办理" form={form} onFinish={onFinish} carPics={carPics} />
    </Modal>
  )
}
