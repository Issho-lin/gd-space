/*
 * @Author: linqibin
 * @Date: 2023-08-01 17:10:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:32:56
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer, SubTitle, Descriptions, Table, FuncButton } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Button, Row } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import ChangeDate from '../changeDate'
import Supplement from '../supplement'
import { detailColumns } from './const'
import { useNavigate } from 'react-router-dom'
// import { history } from 'umi'

interface IProps {
  visible: boolean
  onClose?: () => void
  materialId?: number
  projectId?: number
  status?: number
}

const disabledStyle: React.CSSProperties = { pointerEvents: 'none', color: '#BBCBE5' }

const Detail: React.FC<IProps> = ({ visible, onClose, materialId, projectId, status }) => {
  const {
    StashWaitFor: { useStashWaitForMaterialStandard, useStashWaitForMaterialOutside },
  } = useApi('Facility')
  const {
    getStandardMaterialDetail,
    standardMaterialDetail,
    supplementStandardMaterial,
    batchSupplementStandardMaterial,
    batchUpdateArrivalTime,
  } = useStashWaitForMaterialStandard()

  const { updateOutsideMaterialArrivalTime } = useStashWaitForMaterialOutside()

  const navigate = useNavigate()

  const getDetail = useCallback(() => {
    console.log(123)
    if (!materialId || !projectId || !visible) return
    getStandardMaterialDetail({
      materialId,
      projectId,
      status,
    })
  }, [getStandardMaterialDetail, materialId, projectId, status, visible])

  useEffect(() => {
    getDetail()
  }, [getDetail])

  const [selectedKeys, setSelectedKeys] = useState([])
  const [selectedRows, setSelectedRows] = useState<any>([])
  const [curRow, setCurRow] = useState<any>()

  const [showChangeDate, setShowChangeDate] = useState(false)
  const [showSupplement, setShowSupplement] = useState(false)
  const [isBatch, setIsBatch] = useState(false)
  // const [projectId, setProjectId] = useState<number>()
  const [oldArrivalTime, setOldArrivalTime] = useState<string>()
  const [isEdit, setIsEdit] = useState(false)

  const onConfirmSupplement = (isNotifyApplicant: number) => {
    console.log(isNotifyApplicant)
    if (!isBatch) {
      if (!materialId || !projectId) {
        return
      }
      supplementStandardMaterial.run(
        {
          materialId,
          isNotifyApplicant,
          projectId,
        },
        () => {
          setShowSupplement(false)
          getDetail()
        },
      )
    } else {
      batchSupplementStandardMaterial.run(
        {
          subscriptionMaterialList: selectedRows.map((item: any) => ({
            materialId: item.materialId,
            projectId: item.projectId,
          })),
          isNotifyApplicant,
        },
        () => {
          getDetail()
          setShowSupplement(false)
        },
      )
    }
  }

  const onConfirmChangeDate = (values: any) => {
    if (isEdit) {
      updateOutsideMaterialArrivalTime.run(
        {
          ...values,
          id: curRow.id,
        },
        () => {
          getDetail()
          setShowChangeDate(false)
        },
      )
    } else {
      batchUpdateArrivalTime.run(
        {
          ...values,
          subscriptionMaterialList: selectedRows.map((item: any) => ({
            materialId: item.materialId,
            projectId: item.projectId,
            status: item.status,
          })),
          ids: selectedRows.map((item: any) => item.id),
        },
        () => {
          getDetail()
          setShowChangeDate(false)
        },
      )
    }
  }

  const onActions = (type: string, record: any) => {
    // setProjectId(record.projectId)
    setCurRow(record)
    if (type === 'supplement') {
      setIsBatch(false)
      setShowSupplement(true)
    } else if (type === 'changeDate') {
      setOldArrivalTime(record.arrivalTime)
      setShowChangeDate(true)
      setIsEdit(true)
    }
  }

  const [columns] = useColumn({
    _columns: detailColumns,
    actions: ['changeDate'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
    renderCustom: {
      supplement: (record: any) => (
        <a style={record.status > 0 ? disabledStyle : {}}>
          {record.status > 0 ? '已补料' : '补料'}
        </a>
      ),
    },
  })

  const onBatchSupplement = () => {
    setIsBatch(true)
    setShowSupplement(true)
  }

  const onBatchChangeDate = () => {
    setOldArrivalTime(undefined)
    setShowChangeDate(true)
    setIsEdit(false)
  }

  const total = useMemo(() => {
    return (
      standardMaterialDetail?.subscriptionMaterialList?.reduce(
        (t, item) => t + Number(item.applyQty ?? 0),
        0,
      ) ?? 0
    )
  }, [standardMaterialDetail?.subscriptionMaterialList])

  const onInStore = () => {
    navigate('/facilities/stash/inventory/inAndOut?active=in&operate=add', {
      state: {
        materialList: isBatch ? selectedRows : [curRow],
        isWaitMaterialInbound: 1,
      },
    })
  }

  return (
    <Drawer title="待料详情" visible={visible} onClose={onClose} width={900}>
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>基础信息</SubTitle>
      <Descriptions>
        <Descriptions.Item label="物料编码" span={12}>
          {standardMaterialDetail?.materialCode}
        </Descriptions.Item>
        <Descriptions.Item label="物料分类" span={12}>
          {standardMaterialDetail?.materialClassificationName}
        </Descriptions.Item>
        <Descriptions.Item label="物料名称" span={12}>
          {standardMaterialDetail?.materialName}
        </Descriptions.Item>
        <Descriptions.Item label="规格" span={12}>
          {standardMaterialDetail?.materialSpecs}
        </Descriptions.Item>
        <Descriptions.Item label="单位" span={12}>
          {standardMaterialDetail?.unitName}
        </Descriptions.Item>
        <Descriptions.Item label="当前可用库存" span={12}>
          {standardMaterialDetail?.stockQty}
        </Descriptions.Item>
      </Descriptions>
      <Row justify="space-between" align="middle">
        <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>物料信息</SubTitle>
        <span>总需求数：{total}</span>
      </Row>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={standardMaterialDetail?.subscriptionMaterialList ?? []}
        pagination={false}
        rowSelection={{
          selectedRowKeys: selectedKeys,
          onChange: (keys: any, rows: any) => {
            setSelectedKeys(keys)
            setSelectedRows(rows)
          },
        }}
      />
      <div style={{ marginTop: 16 }} />
      <FuncButton
        code={['batchChangeDate']}
        render={{
          batchSupplement: (
            <Button
              disabled={selectedKeys.length < 1}
              style={{ marginRight: 8 }}
              onClick={onBatchSupplement}
            >
              批量补料
            </Button>
          ),
          batchChangeDate: (
            <Button disabled={selectedKeys.length < 1} onClick={onBatchChangeDate}>
              批量改期
            </Button>
          ),
        }}
      />
      <Supplement
        visible={showSupplement}
        onCancel={() => setShowSupplement(false)}
        onOk={onConfirmSupplement}
        isBatch={isBatch}
        total={selectedKeys.length}
        inStorage={true}
        onInStore={onInStore}
        confirmLoading={
          supplementStandardMaterial.loading || batchSupplementStandardMaterial.loading
        }
      />
      <ChangeDate
        visible={showChangeDate}
        onCancel={() => setShowChangeDate(false)}
        onOk={onConfirmChangeDate}
        oldDate={oldArrivalTime}
        isEdit={isEdit}
        confirmLoading={updateOutsideMaterialArrivalTime.loading || batchUpdateArrivalTime.loading}
      />
    </Drawer>
  )
}
export default Detail
