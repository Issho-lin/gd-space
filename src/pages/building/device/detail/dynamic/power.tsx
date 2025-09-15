import { Card, Col, Row } from 'antd'
import LineChart from './lineChart'
import { Descriptions, Empty, Icon } from '@components'
import Title from './title'
import EditModal from './edit'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useLocation } from '@hooks'
import React from 'react'
import { isJSON } from '@/utils/tool'

const DynamicPower: React.FC = () => {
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
      <Row gutter={40}>
        <Col span={12} style={{ height: 360 }}>
          <LineChart data={historyData} xAxis={xAxis} />
        </Col>
        {realData.map((item) => (
          <Col key={item.groupId} span={12} style={{ marginBottom: 20 }}>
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
          </Col>
        ))}
      </Row>
      {/* <Row gutter={40} style={{ marginTop: 14 }}>
        <Col span={12}>
          <Title>
            参数&nbsp;&nbsp;
            <a style={{ fontWeight: 400 }} onClick={() => onEdit(26)}>
              <Icon name="edit" />
            </a>
          </Title>
          <Table
            rowKey="id"
            columns={inputColumns}
            dataSource={inputDataSource}
            pagination={false}
          />
        </Col>
        <Col span={12}>
          <Title>
            支路&nbsp;&nbsp;
            <a style={{ fontWeight: 400 }} onClick={() => onEdit(26)}>
              <Icon name="edit" />
            </a>
          </Title>
          <Card>
            <h3 style={{ fontSize: 15, marginBottom: 10 }}>支路1</h3>
            <Descriptions>
              {otherData.map((item, idx) => (
                // eslint-disable-next-line react/no-array-index-key
                <Descriptions.Item key={idx} span={12} label={item.label}>
                  {item.value}
                </Descriptions.Item>
              ))}
            </Descriptions>
          </Card>
        </Col>
      </Row> */}
      <EditModal
        id={id}
        visible={showEdit}
        onCancel={() => setShowEdit(false)}
        onFinish={onFinish}
        confirmLoading={updateMonitorGroup.loading}
      />
    </div>
  )
}
export default DynamicPower
