/*
 * @Author: linqibin
 * @Date: 2023-12-11 15:47:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 16:04:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
// import type { ReqCtrlAirConditional } from '@/api/building/device'
import { Modal } from '@/components'
import { useApi } from '@/hooks'
import { isJSON } from '@/utils/tool'
import { MinusOutlined, PlusOutlined } from '@ant-design/icons'
import type { RadioChangeEvent } from 'antd'
import { Col, Input, Radio, Row, Space, Button } from 'antd'
// import { debounce } from 'lodash-es'
import { useEffect, useMemo, useState } from 'react'

interface IProps {
  visible: boolean
  onCancel: VoidFunction
  title: string
  deviceType?: string
  deviceId?: string
  productCode?: string
}

const Control: React.FC<IProps> = ({
  visible,
  onCancel,
  title,
  deviceType,
  deviceId,
  productCode,
}) => {
  const {
    Device: { useDeviceDataApi, useCtrlAirConditionalApi },
  } = useApi('Buildings')
  const { tableHeader, getDevTableHeader } = useDeviceDataApi()

  const { controlAirConditional } = useCtrlAirConditionalApi()

  useEffect(() => {
    if (deviceType && visible && productCode) {
      getDevTableHeader({ deviceType, productCode })
    }
  }, [deviceType, getDevTableHeader, productCode, visible])

  const EnumMap = useMemo(() => {
    const map = new Map()
    tableHeader?.forEach((item) => {
      if (isJSON(item.keyValue)) {
        const keyValue = JSON.parse(item.keyValue)
        map.set(item.dataItemCode, {
          label: item.dataItemName,
          options: Object.keys(keyValue).map((key) => ({
            key,
            label: keyValue[key],
          })),
        })
      } else {
        map.set(item.dataItemCode, { label: item.dataItemName })
      }
    })
    console.log(map)
    return map
  }, [tableHeader])

  const [supplyAirTemperature, setSupplyAirTemperature] = useState(26)
  const [runStatus, setRunStatus] = useState<number>()
  const [season, setSeason] = useState<number>()

  // const dispatch = useMemo(() => {
  //   return debounce(
  //     (params: ReqCtrlAirConditional) => {
  //       controlAirConditional(params)
  //     },
  //     500,
  //     { trailing: true },
  //   )
  // }, [controlAirConditional])

  const onChangeSeason = (e: RadioChangeEvent) => {
    setSeason(e.target.value)
    // if (deviceId) {
    //   dispatch({
    //     deviceIdList: [deviceId],
    //     runStatus,
    //     supplyAirTemperature,
    //     season: e.target.value,
    //   })
    // }
  }

  const onChangeRunStatus = (e: RadioChangeEvent) => {
    setRunStatus(e.target.value)
    // if (deviceId) {
    //   dispatch({
    //     deviceIdList: [deviceId],
    //     runStatus: e.target.value,
    //     supplyAirTemperature,
    //     season,
    //   })
    // }
  }

  const onChangeSupplyAirTemperature = (opt: string) => {
    if (opt === 'minus') {
      setSupplyAirTemperature((pre) => pre - 1)
    } else {
      setSupplyAirTemperature((pre) => pre + 1)
    }
    // if (deviceId) {
    //   dispatch({
    //     deviceIdList: [deviceId],
    //     runStatus,
    //     season,
    //     supplyAirTemperature: opt === 'minus' ? supplyAirTemperature - 1 : supplyAirTemperature + 1,
    //   })
    // }
  }

  useEffect(() => {
    if (!visible) {
      setRunStatus(undefined)
      setSeason(undefined)
      setSupplyAirTemperature(26)
    }
  }, [visible])

  const onOk = () => {
    if (deviceId) {
      controlAirConditional.run(
        {
          deviceIdList: [deviceId],
          runStatus,
          season,
          supplyAirTemperature,
        },
        onCancel,
      )
    }
  }

  return (
    <Modal title={title} open={visible} onCancel={onCancel} onOk={onOk} confirmLoading={controlAirConditional.loading}>
      {EnumMap.has('Season') && (
        <Row style={{ marginBottom: 20 }}>
          <Col span={6} style={{ textAlign: 'center', lineHeight: '32px' }}>
            空调模式
          </Col>
          <Col>
            <Radio.Group buttonStyle="solid" onChange={onChangeSeason}>
              {EnumMap.get('Season')?.options?.map((item: any) => (
                <Radio.Button key={item.key} value={item.key}>
                  {item.label}
                </Radio.Button>
              ))}
            </Radio.Group>
          </Col>
        </Row>
      )}
      {EnumMap.has('RunStatus') && (
        <Row style={{ marginBottom: 20 }}>
          <Col span={6} style={{ textAlign: 'center', lineHeight: '32px' }}>
            启停
          </Col>
          <Col>
            <Radio.Group buttonStyle="solid" onChange={onChangeRunStatus}>
              {EnumMap.get('RunStatus')?.options?.map((item: any) => (
                <Radio.Button key={item.key} value={item.key}>
                  {item.key === '1' ? '开启' : '关闭'}
                </Radio.Button>
              ))}
            </Radio.Group>
          </Col>
        </Row>
      )}
      {/* <Row style={{ marginBottom: 20 }}>
        <Col span={6} style={{ textAlign: 'center' }}>
          风速
        </Col>
        <Col>
          <Radio.Group defaultValue="a" buttonStyle="solid">
            <Radio.Button value="a">自动</Radio.Button>
            <Radio.Button value="b">低速</Radio.Button>
            <Radio.Button value="c">中速</Radio.Button>
            <Radio.Button value="d">高速</Radio.Button>
          </Radio.Group>
        </Col>
      </Row> */}
      <Row style={{ marginBottom: 20 }}>
        <Col span={6} style={{ textAlign: 'center', lineHeight: '32px' }}>
          空调温度
        </Col>
        <Col>
          <Space>
            <Button
              icon={<MinusOutlined />}
              shape="circle"
              size="small"
              onClick={() => onChangeSupplyAirTemperature('minus')}
            />
            <Input value={supplyAirTemperature} readOnly style={{ width: 100 }} suffix="℃" />
            <Button
              icon={<PlusOutlined />}
              shape="circle"
              size="small"
              onClick={() => onChangeSupplyAirTemperature('plus')}
            />
          </Space>
        </Col>
      </Row>
    </Modal>
  )
}
export default Control
