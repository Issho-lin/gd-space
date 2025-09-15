import { Card, Col, Row, Space } from 'antd'
import { Descriptions, Empty, Icon } from '@components'
import Title from './title'
import EditModal from './edit'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import GuageChart from './gauge'
import Control from './control'
import { useApi, useLocation } from '@hooks'
import { isJSON } from '@/utils/tool'
import { MinusCircleOutlined, PlusCircleOutlined } from '@ant-design/icons'
import More from './more'
import cx from 'classnames'
import styles from './air.module.less'

// const batteryData = [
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

const DynamicAir: React.FC = () => {
  const { query } = useLocation()

  const {
    Device: { useDynamicDeviceData, useDynamicAirCtrlApi },
    ThingModel: { useThingModelApi },
  } = useApi('Buildings')
  const {
    getDynamicRoomDeviceData,
    data: { realData },
  } = useDynamicDeviceData()

  const { updateMonitorGroup } = useThingModelApi()

  const { settingDynamicAir, controlDynamicAir } = useDynamicAirCtrlApi()

  const getData = useCallback(() => {
    getDynamicRoomDeviceData(query)
  }, [getDynamicRoomDeviceData, query])

  useEffect(() => {
    getData()
  }, [getData])

  const chartData = useMemo(() => {
    const data = realData.find((item) => item.groupCode === 'jmkt_zzb')
    return data?.dataList
      ?.map((item) => ({
        code: item.dataItemCode,
        name: item.dataItemName,
        value: +item.collectData,
        unit: item.unit,
      }))
      .reverse()
  }, [realData])

  const settingData = useMemo(() => {
    const data = realData.find((item) => item.groupCode === 'jmkt_sd')
    return data?.dataList?.map((item) => ({
      label: item.dataItemName + (item.unit ? `（${item.unit}）` : ''),
      value: item.collectData,
      unit: item.unit,
      code: item.dataItemCode,
    }))
  }, [realData])

  const controlData = useMemo(() => {
    const data = realData.find((item) => item.groupCode === 'jmkt_kz')
    const object: any = {}
    data?.dataList?.forEach((item) => {
      object[item.dataItemCode] = item.collectData
    })
    console.log(object)
    return object
  }, [realData])

  const statusSource = useMemo(() => {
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

  const onSetting = (key: string, value: string) => {
    console.log(query.deviceId, key, value)
    if (!+controlData.Switch) return
    settingDynamicAir.run(
      {
        deviceId: query.deviceId,
        dataItemCode: key,
        value,
      },
      getData,
    )
  }

  const onControl = (key: string, value: string) => {
    console.log(query.deviceId, key, value)
    controlDynamicAir.run(
      {
        deviceId: query.deviceId,
        dataItemCode: key,
        value,
      },
      getData,
    )
  }

  const [showMore, setShowMore] = useState(false)

  return (
    <div style={{ padding: '10px 16px 40px' }}>
      <Row gutter={40} style={{ height: 300 }} className={styles.charts}>
        <a className={styles.more} onClick={() => setShowMore(true)}>
          更多&gt;&gt;
        </a>
        {chartData?.map((item) => (
          <Col span={6} key={item.code} className={styles.chart}>
            <GuageChart data={item} />
          </Col>
        ))}
      </Row>
      <Row gutter={40} style={{ marginTop: 14 }}>
        <Col span={12}>
          <Title>设定</Title>
          <Descriptions style={{ marginBottom: 23 }} contentStyle={{ justifyContent: 'center' }}>
            {settingData?.map((item, idx) => (
              // eslint-disable-next-line react/no-array-index-key
              <Descriptions.Item key={idx} span={24} label={item.label}>
                <Space>
                  <a
                    className={cx(styles.icon_button, { [styles.disabled]: !+controlData.Switch })}
                    onClick={() => onSetting(item.code, +item.value - 1 + '')}
                  >
                    <MinusCircleOutlined style={{ fontSize: 18, color: '#98baf3' }} />
                  </a>
                  <div className={styles.input}>
                    {item.value} {item.unit}
                  </div>
                  <a
                    className={cx(styles.icon_button, { [styles.disabled]: !+controlData.Switch })}
                    onClick={() => onSetting(item.code, +item.value + 1 + '')}
                  >
                    <PlusCircleOutlined style={{ fontSize: 18, color: '#98baf3' }} />
                  </a>
                </Space>
              </Descriptions.Item>
            ))}
          </Descriptions>
          {statusSource.map((item) => (
            <React.Fragment key={item.groupId}>
              <Title>
                {item.groupName}&nbsp;&nbsp;
                {!item.childNodeList?.length && (
                  <a style={{ fontWeight: 400 }} onClick={() => onEdit(item)}>
                    <Icon name="edit" />
                  </a>
                )}
              </Title>
              <Card bodyStyle={{ overflow: 'auto', height: 300 }}>
                {item.childNodeList?.length > 0 ? (
                  <>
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
                  </>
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
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center' }}>
                    <Empty />
                  </div>
                )}
              </Card>
            </React.Fragment>
          ))}
        </Col>
        <Col span={12}>
          <Title>控制</Title>
          <Control data={controlData} onChange={onControl} />
        </Col>
      </Row>
      <EditModal
        id={id}
        visible={showEdit}
        onCancel={() => setShowEdit(false)}
        onFinish={onFinish}
        confirmLoading={updateMonitorGroup.loading}
      />
      <More visible={showMore} onCancel={() => setShowMore(false)} />
    </div>
  )
}
export default DynamicAir
