import { Icon, Table, Descriptions as Desc, PreviewImg } from '@/components'
import { useApi, useLocation } from '@/hooks'
import { isJSON } from '@/utils/tool'
import { Card, Row } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import { PurchaseModeMap, _deviceColumns } from '../create/const'
import Title from '../title'
import AdjustContent from './adjust'
import styles from './index.module.less'
import { _sparePartsColumns } from './const'

const BasicInfo: React.FC = () => {
  const {
    AssetLedger: { useAssetLedgerDetail },
  } = useApi('Facility')
  const { getAssetLedgerBaseInfo, ledgerBaseInfo } = useAssetLedgerDetail()

  const {
    query: { id },
  } = useLocation<{ id: string }>()

  useEffect(() => {
    if (!id) return
    getAssetLedgerBaseInfo({
      id: +id,
    })
  }, [getAssetLedgerBaseInfo, id])

  const [showAdjust, setShowAdjust] = useState(false)

  const extendedInfo = useMemo<{ name: string; value: string }[]>(() => {
    if (!ledgerBaseInfo?.extendedInfo || !isJSON(ledgerBaseInfo.extendedInfo)) {
      return []
    }
    return (
      JSON.parse(ledgerBaseInfo.extendedInfo)?.map((item: any) => {
        const key = Object.keys(item).find(
          (k: string) => k !== 'name' && k !== 'id' && k !== 'type',
        ) as string
        return {
          value: item[key],
          name: item.name,
        }
      }) ?? []
    )
  }, [ledgerBaseInfo])

  useEffect(() => {
    console.log(extendedInfo)
  }, [extendedInfo])

  return (
    <>
      <Title name="基本信息" />
      <Desc style={{ maxWidth: 1280, margin: '10px auto 40px' }}>
        <Desc.Item label="所属项目" span={12}>
          {ledgerBaseInfo?.projectName}
        </Desc.Item>
        <Desc.Item label="设备资产名称" span={12}>
          {ledgerBaseInfo?.deviceName}
        </Desc.Item>
        <Desc.Item label="资产分类" span={12}>
          {ledgerBaseInfo?.classificationIdName}
        </Desc.Item>
        <Desc.Item label="资产设备编号" span={12}>
          {ledgerBaseInfo?.deviceNumber}
        </Desc.Item>
        <Desc.Item label="品牌" span={12}>
          {ledgerBaseInfo?.brandName}
        </Desc.Item>
        <Desc.Item label="型号" span={12}>
          {ledgerBaseInfo?.modelNumber}
        </Desc.Item>
        <Desc.Item label="资产状态" span={12}>
          {ledgerBaseInfo?.assetStatusName}
        </Desc.Item>
        <Desc.Item label="价格" span={12}>
          {ledgerBaseInfo?.cost}
        </Desc.Item>
        <Desc.Item label="购置方式" span={12}>
          {ledgerBaseInfo?.purchaseMode ? PurchaseModeMap.get(+ledgerBaseInfo.purchaseMode) : ''}
        </Desc.Item>
        <Desc.Item label="所在位置" span={12}>
          {ledgerBaseInfo?.spaceName}
        </Desc.Item>
        <Desc.Item label="详细位置" span={12}>
          {ledgerBaseInfo?.location}
        </Desc.Item>
        <Desc.Item label="备注" span={12}>
          {ledgerBaseInfo?.remark}
        </Desc.Item>
        <Desc.Item label="资产图片" span={24}>
          <Row>
            {!!ledgerBaseInfo?.assetImage && isJSON(ledgerBaseInfo.assetImage)
              ? JSON.parse(ledgerBaseInfo.assetImage)?.map((item: string, index: number) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <PreviewImg key={index} src={ledgerBaseInfo.imagePath + item} />
                ))
              : '暂无图片'}
          </Row>
        </Desc.Item>
      </Desc>
      {extendedInfo.length > 0 && (
        <>
          <Title name="扩展信息" />
          <Desc style={{ maxWidth: 1280, margin: '10px auto 40px' }}>
            {extendedInfo.map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <Desc.Item label={item.name} span={12} key={index}>
                {item.value}
              </Desc.Item>
            ))}
          </Desc>
        </>
      )}
      <Title name="关联备品备件" />
      <div style={{ margin: '10px auto 40px', maxWidth: 1280 }}>
        <Table
          rowKey="materialId"
          columns={_sparePartsColumns}
          dataSource={ledgerBaseInfo?.relatedSparePartsVOList ?? []}
          pagination={false}
        />
      </div>
      <Title name="关联物联设备" />
      <div style={{ margin: '10px auto 40px', maxWidth: 1280 }}>
        <Table
          rowKey="id"
          columns={_deviceColumns}
          dataSource={ledgerBaseInfo?.productDeviceList ?? []}
          scrollY={300}
          pagination={false}
        />
      </div>
      <Title name="变更记录" />
      <div className={styles.record}>
        <Card
          type="inner"
          title="新建档案"
          hoverable
          // headStyle={{ backgroundColor: '#f2f7fb' }}
          style={{ width: 300, boxShadow: '0 2px 12px 0 rgba(0,0,0,0.1)', flexShrink: 0 }}
        >
          <div>{ledgerBaseInfo?.createTime}</div>
          <div>新建方式：新增</div>
          <div>操作人：{ledgerBaseInfo?.createByName}</div>
          <div className={styles.action} />
        </Card>
        {ledgerBaseInfo?.updateTime && (
          <>
            <div className={styles['right-icon']}>
              <Icon name="next" size={16} />
            </div>
            <Card
              type="inner"
              title="信息变更"
              hoverable
              // headStyle={{ backgroundColor: '#f2f7fb' }}
              style={{ width: 300, boxShadow: '0 2px 12px 0 rgba(0,0,0,0.1)', flexShrink: 0 }}
            >
              <div>{ledgerBaseInfo.updateTime}</div>
              <div>操作人：{ledgerBaseInfo.updateByName}</div>
              <div>审批人：{ledgerBaseInfo.approverName}</div>
              <div className={styles.action}>
                <a onClick={() => setShowAdjust(true)}>调整内容</a>
              </div>
            </Card>
          </>
        )}
      </div>
      <AdjustContent visible={showAdjust} onClose={() => setShowAdjust(false)} id={id} />
    </>
  )
}
export default BasicInfo
