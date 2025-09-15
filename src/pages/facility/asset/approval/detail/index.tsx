/*
 * @Author: linqibin
 * @Date: 2023-06-14 18:04:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-21 17:41:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Back, SubTitle, Descriptions as Desc, Table, PreviewImg, Loading } from '@/components'
import { useApi, useLocation } from '@/hooks'
import Layout from '@/layouts/withCard'
import { isJSON } from '@/utils/tool'
import { CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import { Select, InputNumber, Timeline } from 'antd'
// import dayjs from 'dayjs'
import { useEffect, useMemo } from 'react'
import { baseInfoColumns } from '../const'
import styles from './index.module.less'

const ApprovalDetail: React.FC = () => {
  const { query } = useLocation()

  const {
    AssetApproval: { useAssetApprovalDetail },
  } = useApi('Facility')

  const { getApprovalDetail, approvalDetail, loading } = useAssetApprovalDetail()

  useEffect(() => {
    if (!query) return
    getApprovalDetail({
      approvalCode: query.approvalCode,
      approvalNodeCode: query.approvalNodeCode,
      bussId: +query.bussId,
      nodeType: +query.nodeType,
    })
  }, [getApprovalDetail, query])

  useEffect(() => {
    console.log(approvalDetail)
  }, [approvalDetail])

  const relatedDeviceColumns = useMemo(() => {
    return [
      ...(String(query.approvalNodeCode).startsWith('change')
        ? [
            {
              key: 'changeActionName',
              title: '调整动作',
            },
            {
              key: 'deviceName',
              title: '设备名称',
            },
            {
              key: 'deviceCode',
              title: '设备编码',
            },
          ]
        : [
            {
              key: 'deviceName',
              title: '设备名称',
            },
            {
              key: 'deviceId',
              title: '设备编码',
            },
          ]),
    ]
  }, [query.approvalNodeCode])
  const _sparePartsColumns = [
    {
      key: 'materialName',
      title: '备件名称',
    },
    {
      key: 'materialCode',
      title: '备件编码',
    },
    {
      key: 'materialSpecs',
      title: '规格',
    },
    {
      key: 'unitName',
      title: '单位',
    },
    {
      key: 'replaceCycle',
      title: '更换周期',
      width: '240px',
      render: (v: number, record: any) => (
        <InputNumber
          disabled
          min={0}
          value={v}
          addonAfter={
            <Select disabled defaultValue={record.replaceCycleUnit} className="select-after">
              <Select.Option value="分">分</Select.Option>
              <Select.Option value="小时">小时</Select.Option>
              <Select.Option value="天">天</Select.Option>
              <Select.Option value="月">月</Select.Option>
            </Select>
          }
        />
      ),
    },
    {
      key: 'demandQuantity',
      title: '需求量',
      render: (v: number) => <InputNumber disabled value={v} min={0} />,
    },
  ]
  const __sparePartsColumns = [
    {
      key: 'changeActionName',
      title: '调整动作',
    },
    {
      key: 'materialName',
      title: '备件名称',
    },
    {
      key: 'materialCode',
      title: '备件编码',
    },
    {
      key: 'replaceCycleBefore',
      title: '更换周期改变前',
    },
    {
      key: 'replaceCycleAfter',
      title: '更换周期改变后',
    },
    {
      key: 'demandQuantityBefore',
      title: '需求量改变前',
    },
    {
      key: 'demandQuantityAfter',
      title: '需求量改变后',
    },
  ]
  const extendedInfo = useMemo<{ name: string; value: string; isLink?: boolean }[]>(() => {
    let data: any[] = []
    if (
      approvalDetail?.assetDeviceLedgerVO?.extendedInfo &&
      isJSON(approvalDetail.assetDeviceLedgerVO.extendedInfo)
    ) {
      data = JSON.parse(approvalDetail.assetDeviceLedgerVO.extendedInfo)?.map((item: any) => {
        const key = Object.keys(item).find((k: string) => k !== 'name' && k !== 'id') as string
        return {
          value: item[key],
          name: item.name,
        }
      })
    }

    if (approvalDetail?.assetDeviceLedgerVO?.extendedInfoAttachmentList?.length) {
      data = [
        ...data,
        ...approvalDetail?.assetDeviceLedgerVO?.extendedInfoAttachmentList.map((item) => ({
          name: item.name,
          value: approvalDetail.assetDeviceLedgerVO.imagePath + item.url,
          isLink: true,
        })),
      ]
    }

    return data
  }, [approvalDetail?.assetDeviceLedgerVO])

  useEffect(() => {
    console.log(extendedInfo)
  }, [extendedInfo])
  const renderSpareParts = () => {
    if (String(query.approvalNodeCode).startsWith('change')) {
      return (
        <Table
          rowKey="id"
          columns={__sparePartsColumns}
          dataSource={approvalDetail?.relatedSparePartsChangeRecordList ?? []}
          pagination={false}
        />
      )
    } else {
      return (
        <Table
          rowKey="id"
          columns={_sparePartsColumns}
          dataSource={approvalDetail?.assetDeviceLedgerVO?.relatedSparePartsVOList ?? []}
          pagination={false}
        />
      )
    }
  }

  const baseInfoChangeRecordList = useMemo(() => {
    return (
      approvalDetail?.baseInfoChangeRecordList?.map((item) => ({
        ...item,
        imagePath: approvalDetail?.assetDeviceLedgerVO?.imagePath,
      })) ?? []
    )
  }, [approvalDetail?.assetDeviceLedgerVO?.imagePath, approvalDetail?.baseInfoChangeRecordList])
  return (
    <Layout
      content={<div className={styles.content} />}
      className={styles['asset-approval-detail']}
    >
      <div className={styles.left}>
        <div className={styles.tool}>
          <Back dir="rtl" text="审批详情" />
        </div>
        <div className={styles['detail-list']}>
          {String(query.approvalNodeCode).startsWith('change') ? (
            <>
              <SubTitle style={{ fontSize: 15 }}>设备资产信息（变更前）</SubTitle>
              <Desc style={{ margin: '20px auto 40px' }}>
                <Desc.Item label="设备资产名称" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.deviceName}
                </Desc.Item>
                <Desc.Item label="资产分类" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.classificationIdName}
                </Desc.Item>
                <Desc.Item label="设备资产编码" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.deviceNumber}
                </Desc.Item>
                <Desc.Item label="设备资产状态" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.assetStatusName}
                </Desc.Item>
              </Desc>
              <SubTitle style={{ fontSize: 15, marginBottom: 16 }}>基本信息</SubTitle>
              <div style={{ marginBottom: 40 }}>
                <Table
                  rowKey="id"
                  columns={baseInfoColumns}
                  dataSource={baseInfoChangeRecordList}
                  pagination={false}
                />
              </div>
            </>
          ) : (
            <>
              <SubTitle style={{ fontSize: 15 }}>设备资产信息</SubTitle>
              <Desc style={{ margin: '20px auto 40px' }}>
                <Desc.Item label="设备资产名称" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.deviceName}
                </Desc.Item>
                <Desc.Item label="资产分类" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.classificationIdName}
                </Desc.Item>
                <Desc.Item label="设备资产编码" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.deviceNumber}
                </Desc.Item>
                <Desc.Item label="型号" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.modelNumber}
                </Desc.Item>
                <Desc.Item label="所在位置" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.spaceName}
                </Desc.Item>
                <Desc.Item label="详细位置" span={12}>
                  {approvalDetail?.assetDeviceLedgerVO?.location}
                </Desc.Item>
                <Desc.Item label="资产图片" span={24}>
                  {!!approvalDetail?.assetDeviceLedgerVO?.assetImage &&
                    isJSON(approvalDetail.assetDeviceLedgerVO.assetImage) &&
                    JSON.parse(approvalDetail.assetDeviceLedgerVO.assetImage)?.map(
                      (item: string, index: number) => (
                        <PreviewImg
                          // eslint-disable-next-line react/no-array-index-key
                          key={index}
                          src={approvalDetail.assetDeviceLedgerVO.imagePath + item}
                          style={{ marginRight: 6 }}
                        />
                      ),
                    )}
                </Desc.Item>
                <Desc.Item label="备注" span={24}>
                  {approvalDetail?.assetDeviceLedgerVO?.remark}
                </Desc.Item>
              </Desc>
            </>
          )}
          {extendedInfo.length > 0 && (
            <>
              <SubTitle style={{ fontSize: 15, marginBottom: 16 }}>扩展信息</SubTitle>
              <Desc style={{ maxWidth: 1280, margin: '10px auto 40px' }}>
                {extendedInfo.map((item, index) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <Desc.Item label={item.name} span={12} key={index}>
                    {item.isLink ? (
                      <a href={item.value} target="_blank" rel="noreferrer">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </Desc.Item>
                ))}
              </Desc>
            </>
          )}
          <SubTitle style={{ fontSize: 15, marginBottom: 16 }}>关联备品备件</SubTitle>
          {renderSpareParts()}
          <SubTitle style={{ fontSize: 15, marginBottom: 16, marginTop: 40 }}>
            关联物联设备
          </SubTitle>
          <Table
            rowKey="id"
            columns={relatedDeviceColumns}
            dataSource={
              (String(query.approvalNodeCode).startsWith('change')
                ? approvalDetail?.relatedDeviceChangeRecordList
                : approvalDetail?.assetDeviceLedgerVO?.productDeviceList) ?? []
            }
            pagination={false}
          />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.tool}>审批轨迹</div>
        <div className={styles['approval-time-line']}>
          <Timeline>
            {approvalDetail?.assetDeviceLedgerVO?.approvalStatus === 3 && (
              <Timeline.Item dot={<CloseCircleOutlined />} color="red">
                <div className={styles.title}>
                  审批未通过{' '}
                  <span className={styles.time}>
                    {approvalDetail?.assetDeviceLedgerVO.updateTime}
                  </span>
                </div>
                <div>审批人： {approvalDetail?.assetDeviceLedgerVO.approverName}</div>
                <div>备注：{approvalDetail?.assetDeviceLedgerVO.approvalRemark}</div>
              </Timeline.Item>
            )}
            {approvalDetail?.assetDeviceLedgerVO?.approvalStatus === 2 && (
              <Timeline.Item dot={<CheckCircleOutlined />} color="green">
                <div className={styles.title}>
                  审批已通过{' '}
                  <span className={styles.time}>
                    {approvalDetail?.assetDeviceLedgerVO.updateTime}
                  </span>
                </div>
                <div>审批人： {approvalDetail?.assetDeviceLedgerVO.approverName}</div>
              </Timeline.Item>
            )}
            <Timeline.Item
              color={approvalDetail?.assetDeviceLedgerVO?.approvalStatus === 1 ? 'orange' : 'green'}
              dot={
                approvalDetail?.assetDeviceLedgerVO?.approvalStatus === 1 ? (
                  <ClockCircleOutlined />
                ) : null
              }
            >
              <div className={styles.title}>待审批</div>
              <div>审批人： {approvalDetail?.assetDeviceLedgerVO.unApproverName}</div>
              {/* <div>补充说明：等待流程事项审批</div> */}
            </Timeline.Item>
            <Timeline.Item color="green">
              <div className={styles.title}>
                开始{' '}
                <span className={styles.time}>
                  {approvalDetail?.assetDeviceLedgerVO.createTime ??
                    approvalDetail?.assetDeviceLedgerVO.updateTime}
                </span>
              </div>
              <div>操作：发起</div>
              <div>
                操作人：{' '}
                {approvalDetail?.assetDeviceLedgerVO.createByName ??
                  approvalDetail?.assetDeviceLedgerVO.updateByName}
              </div>
              <div>补充说明：发起流程事项审批</div>
            </Timeline.Item>
          </Timeline>
        </div>
      </div>
      <Loading show={loading} />
    </Layout>
  )
}
export default ApprovalDetail
