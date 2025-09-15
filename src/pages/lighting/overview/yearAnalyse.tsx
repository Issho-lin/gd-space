/*
 * @Author: linqibin
 * @Date: 2023-06-01 15:05:52
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-07 16:57:17
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import { useApi } from '@/hooks'
import { InputNumber, Space } from 'antd'
import { useEffect, useState } from 'react'
import DataPanel from './dataPanel'
import Title from './title'

const YearAnalyse: React.FC = () => {
  const {
    LightingOverview: { useEnergyContrast },
  } = useApi('Lighting')
  const {
    fetchYearAnalysisContrast,
    yearAnalysisContrast,
    fetchYearTargetEnergy,
    yearTargetEnergy,
    updateYearTargetEnergy,
  } = useEnergyContrast()

  useEffect(() => {
    if (yearTargetEnergy?.targetEnergy) {
      fetchYearAnalysisContrast({
        targetEnergy: yearTargetEnergy.targetEnergy,
      })
    }
  }, [fetchYearAnalysisContrast, yearTargetEnergy?.targetEnergy])

  useEffect(() => {
    fetchYearTargetEnergy()
  }, [fetchYearTargetEnergy])

  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()
  const onFinish = (value: any) => {
    if (!yearTargetEnergy) return
    updateYearTargetEnergy(
      {
        targetEnergy: value.targetEnergy,
        id: yearTargetEnergy.id,
      },
      () => {
        fetchYearAnalysisContrast({
          targetEnergy: value.targetEnergy,
        })
        setVisible(false)
      },
    )
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <>
      <Title
        text={
          <Space>
            年用电分析对比
            <a style={{ marginLeft: 10, fontSize: 14 }} onClick={() => setVisible(true)}>
              参数配置
            </a>
          </Space>
        }
      />
      <DataPanel data={yearAnalysisContrast} />
      <Modal
        visible={visible}
        title="参数设置"
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
      >
        <Form
          layout={{ labelCol: { span: 8 }, wrapperCol: { span: 14 } }}
          form={form}
          onFinish={onFinish}
        >
          <Form.Item label="年目标能耗(kW.h)" name="targetEnergy" rules={[{ required: true }]}>
            <InputNumber
              style={{ width: '100%' }}
              placeholder="最大值：999999999"
              max={999999999}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default YearAnalyse
