/*
 * @Author: linqibin
 * @Date: 2024-03-15 08:55:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-28 17:08:26
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Card, Col, Row } from 'antd'
import LineChart from './lineChart'
import { Descriptions, Empty, Icon, Table } from '@components'
import Title from './title'
import EditModal from './edit'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useLocation } from '@hooks'
import { isJSON } from '@/utils/tool'
import React from 'react'

const columns = [
  {
    key: 'item',
    title: '',
  },
  {
    key: 'A',
    title: 'A相',
  },
  {
    key: 'B',
    title: 'B相',
  },
  {
    key: 'C',
    title: 'C相',
  },
]

// const otherData = [
//   { label: '正电池组电压（V）', value: '--' },
//   { label: '负电池组电压（V）', value: '--' },
//   { label: '正电池组电流（A）', value: '--' },
//   { label: '电池自检状态', value: '成功' },
//   { label: '负电池组电流（A）', value: '--' },
//   { label: '电池温度（℃）', value: '--' },
//   { label: '电池剩余时间（min）', value: '--' },
//   { label: '电池维护状态', value: '失败' },
//   { label: '电池容量(%)', value: '--' },
//   { label: '电池状态', value: '--' },
//   { label: '电池连接状态', value: '--' },
//   { label: '电池低压', value: '--' },
//   { label: '电池接反', value: '--' },
//   { label: '', value: '' },
//   { label: '', value: '' },
//   { label: '', value: '' },
// ]

const DynamicUPS: React.FC = () => {
  const { query } = useLocation()

  const {
    Device: { useDynamicDeviceData },
    ThingModel: { useThingModelApi },
  } = useApi('Buildings')
  const {
    getDynamicRoomDeviceData,
    data: { historyData, realData, xAxis },
  } = useDynamicDeviceData()

  const { updateMonitorGroup } = useThingModelApi()

  const getData = useCallback(() => {
    getDynamicRoomDeviceData(query)
  }, [getDynamicRoomDeviceData, query])

  useEffect(() => {
    getData()
  }, [getData])

  const inputSource = useMemo(() => {
    const data = realData.find((item) => item.groupCode === 'jlsr')
    const object: any = {}
    data?.dataList?.forEach((item) => {
      object[item.dataItemCode] = item.collectData
    })
    console.log(object)
    return [
      {
        id: 'v',
        item: '电压（V）',
        A: object.InVoltageA,
        B: object.InVoltageB,
        C: object.InVoltageC,
      },
      {
        id: 'A',
        item: '电流（A）',
        A: object.InCurrentA,
        B: object.InCurrentB,
        C: object.InCurrentC,
      },
      {
        id: 'Hz',
        item: '频率（Hz）',
        A: object.InFrequencyA,
        B: object.InFrequencyB,
        C: object.InFrequencyC,
      },
    ]
  }, [realData])

  const outSource = useMemo(() => {
    const data = realData.find((item) => item.groupCode === 'jlsc')
    const object: any = {}
    data?.dataList?.forEach((item) => {
      object[item.dataItemCode] = item.collectData
    })
    console.log(object)
    return [
      {
        id: 'v',
        item: '电压（V）',
        A: object.OutVoltageA,
        B: object.OutVoltageB,
        C: object.OutVoltageC,
      },
      {
        id: 'A',
        item: '电流（A）',
        A: object.OutCurrentA,
        B: object.OutCurrentB,
        C: object.OutCurrentC,
      },
      {
        id: 'Hz',
        item: '频率（Hz）',
        A: object.OutFrequencyA,
        B: object.OutFrequencyB,
        C: object.OutFrequencyC,
      },
    ]
  }, [realData])

  const branchSource = useMemo(() => {
    const data = realData.find((item) => item.groupCode === 'jlpl')
    const object: any = {}
    data?.dataList?.forEach((item) => {
      object[item.dataItemCode] = item.collectData
    })
    console.log(object)
    return [
      {
        id: 'v',
        item: '电压（V）',
        A: object.ByPassVoltageA,
        B: object.ByPassVoltageB,
        C: object.ByPassVoltageC,
      },
      {
        id: 'A',
        item: '电流（A）',
        A: object.ByPassCurrentA,
        B: object.ByPassCurrentB,
        C: object.ByPassCurrentC,
      },
      {
        id: 'Hz',
        item: '频率（Hz）',
        A: object.ByPassFrequencyA,
        B: object.ByPassFrequencyB,
        C: object.ByPassFrequencyC,
      },
    ]
  }, [realData])

  const batteryData = useMemo(() => {
    const data = realData.find((item) => item.groupCode === 'dc')
    const res = data?.dataList?.map((item) => ({
      label: item.dataItemName + (item.unit ? `（${item.unit}）` : ''),
      value: isJSON(item.keyValue) ? JSON.parse(item.keyValue)[item.collectData] : item.collectData,
    }))
    if (res?.length && res.length % 4 !== 0) {
      const len = 4 - (res.length % 4)
      for (let i = 0; i < len; i++) {
        res.push({ label: '', value: '' })
      }
    }
    return res
  }, [realData])

  const otherSource = useMemo(() => {
    return realData.filter((item) => !item.groupCode)
  }, [realData])

  const [showEdit, setShowEdit] = useState(false)
  const [id, setId] = useState<number>()
  const [curItem, setCurItem] = useState<any>()

  const onEdit = (item: (typeof realData)[0], child?: (typeof realData)[0]) => {
    if (child) {
      setId(child.groupId)
    } else {
      setId(item.groupId)
    }
    setCurItem({
      id: item.groupId,
      groupName: item.groupName,
      childId: child?.groupId,
      childName: child?.groupName,
    })
    setShowEdit(true)
  }

  const onFinish = (data: any) => {
    setShowEdit(false)
    updateMonitorGroup.run(
      {
        ...curItem,
        projectId: query.projectId,
        relatedList: data.map((o, index) => ({
          dataItemCode: o.dataItemCode,
          productCode: o.productCode,
          sort: index,
          isHide: o.isHide,
        })),
      },
      getData,
    )
  }
  return (
    <div style={{ padding: '10px 16px 40px' }}>
      <Row gutter={40} style={{ height: 300 }}>
        <Col span={12}>
          <LineChart data={historyData} xAxis={xAxis} />
        </Col>
        <Col
          span={12}
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingBottom: 10,
          }}
        >
          <Title>交流输入</Title>
          <Table rowKey="id" columns={columns} dataSource={inputSource} pagination={false} />
        </Col>
      </Row>
      <Row gutter={40} style={{ marginTop: 14 }}>
        <Col span={12}>
          <Title>交流输出</Title>
          <Table rowKey="id" columns={columns} dataSource={outSource} pagination={false} />
        </Col>
        <Col span={12}>
          <Title>交流旁路</Title>
          <Table rowKey="id" columns={columns} dataSource={branchSource} pagination={false} />
        </Col>
      </Row>
      <Row style={{ marginTop: 45 }}>
        <Col span={24}>
          <Title>电池</Title>
          {!!batteryData?.length ? (
            <Descriptions>
              {batteryData.map((item, idx) => (
                // eslint-disable-next-line react/no-array-index-key
                <Descriptions.Item key={idx} span={6} label={item.label}>
                  {item.value}
                </Descriptions.Item>
              ))}
            </Descriptions>
          ) : (
            <Card style={{ width: '100%' }}>
              <Empty />
            </Card>
          )}
        </Col>
      </Row>
      {/* <Row style={{ marginTop: 45 }}>
        <Title>
          其他&nbsp;&nbsp;
          <a style={{ fontWeight: 400 }} onClick={() => setShowEdit(true)}>
            <Icon name="edit" />
          </a>
        </Title>
        <Descriptions>
          {otherData.map((item, idx) => (
            // eslint-disable-next-line react/no-array-index-key
            <Descriptions.Item key={idx} span={6} label={item.label}>
              {item.value}
            </Descriptions.Item>
          ))}
        </Descriptions>
      </Row> */}
      {otherSource.map((item) => (
        <Row key={item.groupId} style={{ marginTop: 45 }}>
          <Col span={24}>
            <Title>
              {item.groupName}&nbsp;&nbsp;
              {!item.childNodeList?.length && (
                <a style={{ fontWeight: 400 }} onClick={() => onEdit(item)}>
                  <Icon name="edit" />
                </a>
              )}
            </Title>
            <>
              {item.childNodeList?.length > 0 ? (
                <Card bodyStyle={{ overflow: 'auto', height: 300, width: '100%' }}>
                  {item.childNodeList?.map((child, index) => (
                    <React.Fragment key={child.groupId}>
                      <h3 style={{ fontSize: 15, marginBottom: 10 }}>
                        {child.groupName}&nbsp;&nbsp;
                        <a style={{ fontWeight: 400 }} onClick={() => onEdit(item, child)}>
                          <Icon name="edit" />
                        </a>
                      </h3>
                      <Descriptions
                        style={{ marginBottom: index < item.childNodeList?.length - 1 ? 40 : 0 }}
                        labelStyle={{ width: 200 }}
                      >
                        {child.dataList?.map((o, idx) => (
                          <Descriptions.Item
                            // eslint-disable-next-line react/no-array-index-key
                            key={idx}
                            span={12}
                            label={o.dataItemName + (o.unit ? `（${o.unit}）` : '')}
                          >
                            {isJSON(o.keyValue)
                              ? JSON.parse(o.keyValue)[o.collectData]
                              : o.collectData}
                          </Descriptions.Item>
                        ))}
                      </Descriptions>
                    </React.Fragment>
                  ))}
                </Card>
              ) : item.dataList?.length > 0 ? (
                <Descriptions>
                  {item.dataList?.map((o, idx) => (
                    <Descriptions.Item
                      // eslint-disable-next-line react/no-array-index-key
                      key={idx}
                      span={12}
                      label={o.dataItemName + (o.unit ? `（${o.unit}）` : '')}
                    >
                      {isJSON(o.keyValue) ? JSON.parse(o.keyValue)[o.collectData] : o.collectData}
                    </Descriptions.Item>
                  ))}
                </Descriptions>
              ) : (
                <Card style={{ width: '100%' }}>
                  <Empty />
                </Card>
              )}
            </>
          </Col>
        </Row>
      ))}
      <EditModal
        id={id}
        visible={showEdit}
        onCancel={() => setShowEdit(false)}
        onFinish={onFinish}
        // confirmLoading={updateMonitorGroup.loading}
      />
    </div>
  )
}
export default DynamicUPS
