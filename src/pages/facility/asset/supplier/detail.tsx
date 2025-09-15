/*
 * @Author: linqibin
 * @Date: 2023-07-26 09:32:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:04:27
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Descriptions, Loading, PreviewImg, SubTitle, Table } from '@/components'
import { useApi, useLocation } from '@/hooks'
import DetailLayout from '@/layouts/detail'
import { useEffect } from 'react'
import { contactssColumns, contractsColumns } from './const'

const SupplierDetail: React.FC = () => {
  const { query } = useLocation()

  const {
    AssetSupplier: { useAssetSupplierDetail },
  } = useApi('Facility')
  const { supplierDetail, loading } = useAssetSupplierDetail(+query.id)

  useEffect(() => {
    console.log(supplierDetail)
  }, [supplierDetail])

  return (
    <DetailLayout title="供应商详情">
      <Loading show={loading}/>
      <div style={{ margin: 'auto', maxWidth: 1280 }}>
        <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>基本信息</SubTitle>
        <Descriptions>
          <Descriptions.Item label="供应商类型" span={12}>
            {supplierDetail?.supplierTypeName}
          </Descriptions.Item>
          <Descriptions.Item label="供应商名称" span={12}>
            {supplierDetail?.supplierName}
          </Descriptions.Item>
          <Descriptions.Item label="供应商简称" span={12}>
            {supplierDetail?.supplierShortName}
          </Descriptions.Item>
          <Descriptions.Item label="统一社会信用代码" span={12}>
            {supplierDetail?.creditCode}
          </Descriptions.Item>
          <Descriptions.Item label="通讯地址" span={12}>
            {supplierDetail?.address}
          </Descriptions.Item>
          <Descriptions.Item label="公司网址" span={12}>
            {supplierDetail?.website}
          </Descriptions.Item>
          <Descriptions.Item label="公司简介" span={24}>
            {supplierDetail?.profile}
          </Descriptions.Item>
          <Descriptions.Item label="上传图片" span={24}>
            {supplierDetail?.filePath ? (
              <PreviewImg src={supplierDetail.imagePath + supplierDetail.filePath} />
            ) : (
              <span>暂无图片</span>
            )}
          </Descriptions.Item>
        </Descriptions>
        <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>联系人信息</SubTitle>
        <Table
          rowKey="id"
          columns={contactssColumns}
          dataSource={supplierDetail?.supplierContactsList ?? []}
          pagination={false}
        />
        <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>合同信息</SubTitle>
        <Table
          rowKey="id"
          columns={contractsColumns}
          dataSource={supplierDetail?.supplierContractLit ?? []}
          pagination={false}
        />
      </div>
    </DetailLayout>
  )
}
export default SupplierDetail
