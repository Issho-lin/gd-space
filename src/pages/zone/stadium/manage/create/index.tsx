/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:03:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 18:05:47
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import Layout from '@/layouts/detail'
import { Button } from '@components'
import { Form, message, Row, Steps } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { steps } from './const'
import FirstStep from './firstStep'
import SecondStep from './secondStep'
import ThirdStep from './thirdStep'
import FourthStep from './fourthStep'
import FifthStep from './fifthStep'
import styles from './index.module.less'
import { useApi, useLocation } from '@hooks'
import type { ResStadiumPages } from '@/api/zone/stadium'
import Cache from '@/utils/cache'

const CreateStadium: React.FC = () => {
  const {
    ZoneStadium: { useStadiumApi, useStadiumCategoryApi },
  } = useApi('Zone')
  const {
    addStadium,
    addLoading: addFirstLoading,
    updateStadium,
    updateLoading: updateFirstLoading,
  } = useStadiumApi()

  const { setStadiumCategory } = useStadiumCategoryApi()

  const { operate } = useParams<{ operate: string }>()
  const { query } = useLocation<{ venueId: string }>()

  const [current, setCurrent] = useState(0)
  const [venueId, setVenueId] = useState<number>(+Cache.get('venueId'))

  const [categoryTabs, setCategoryTabs] = useState<
    { key: string; tabKey: string; label: string }[]
  >([])

  const navigate = useNavigate()

  const [firstForm] = Form.useForm()
  const secondForm = useRef<any>()

  const onFinishFirstStep = async (values: any) => {
    console.log(values)
    if (operate === '2' || venueId) {
      updateStadium(
        {
          ...values,
          venueId: operate === '2' ? +query.venueId : venueId,
        },
        () => {
          setCurrent((pre) => pre + 1)
        },
      )
      return
    }
    const id = await addStadium(values, () => {
      setCurrent((pre) => pre + 1)
    })
    if (id) {
      setVenueId(id)
      Cache.set('venueId', `${id}`)
    }
  }

  const onFinishSecondStep = () => {
    const data = secondForm.current?.getValues()
    console.log(data)
    if (data.length) {
      setCategoryTabs(
        data.map((item) => ({
          key: item.categoryId,
          tabKey: item.categoryId,
          label: item.categoryName,
        })),
      )
      setStadiumCategory(data[0], () => {
        setCurrent((pre) => pre + 1)
      })
    } else {
      message.info('请选择场馆项目')
    }
  }

  useEffect(() => {
    if (query.venueId) {
      setVenueId(+query.venueId)
      Cache.set('venueId', query.venueId)
    }
  }, [query])

  useEffect(() => {
    if (operate !== '2') {
      return
    }
    const data = history.state.usr as ResStadiumPages
    console.log(data)
    firstForm.setFieldsValue({
      projectId: data.projectId,
      venueName: data.venueName,
      venuePhone: data.venuePhone,
      linkPhone: data.linkPhone,
      venuePic: data.venuePic?.split(','),
      venueAddress: data.venueAddress,
      venueLink: data.venueLink,
      venueNotice: data.venueNotice,
      enterpriseId: data.enterpriseId,
      venueDesc: data.venueDesc,
    })
  }, [firstForm, operate])

  const onNext = () => {
    console.log('next')
    if (current === 0) {
      firstForm.submit()
      return
    }
    if (current === 1) {
      onFinishSecondStep()
      return
    }
    setCurrent((pre) => pre + 1)
  }

  const onPrev = () => {
    setCurrent((pre) => pre - 1)
  }
  return (
    <Layout
      title="新增场馆"
      footer={
        <Row justify="end" style={{ width: '100%' }}>
          <Button onClick={() => navigate(-1)}>取消</Button>
          {current < steps.length - 1 && (
            <Button type="primary" onClick={onNext} loading={addFirstLoading || updateFirstLoading}>
              下一步
            </Button>
          )}
          {current > 0 && (
            <>
              <Button onClick={onPrev}>上一步</Button>
            </>
          )}
          {current === steps.length - 1 && (
            <Button type="primary" onClick={() => navigate(-1)}>
              完成
            </Button>
          )}
        </Row>
      }
    >
      <div className={styles.step_box}>
        <Steps current={current} items={steps} labelPlacement="vertical" />
      </div>
      <div className={styles.content}>
        <div style={{ display: current === 0 ? 'block' : 'none' }}>
          <FirstStep form={firstForm} onFinish={onFinishFirstStep} />
        </div>
        {current === 1 && <SecondStep ref={secondForm} venueId={venueId} />}
        {current === 2 && <ThirdStep categoryTabs={categoryTabs} venueId={venueId} />}
        {current === 3 && <FourthStep categoryTabs={categoryTabs} venueId={venueId} />}
        {current === 4 && <FifthStep categoryTabs={categoryTabs} venueId={venueId} />}
      </div>
    </Layout>
  )
}
export default CreateStadium
