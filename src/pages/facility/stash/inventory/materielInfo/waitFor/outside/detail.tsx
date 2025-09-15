import type { ResOutsideMaterialPages } from '@/api/facility/stash/waitFor'
import { Drawer, SubTitle, Descriptions, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Row } from 'antd'
import { useEffect, useState } from 'react'
import ChangeDate from '../changeDate'
import Supplement from '../supplement'
import { detailColumns } from './const'

interface IProps {
  visible: boolean
  onClose?: () => void
  data?: ResOutsideMaterialPages
  onSuccess?: () => void
}

const Detail: React.FC<IProps> = ({ visible, onClose, data, onSuccess }) => {
  const {
    StashWaitFor: { useStashWaitForMaterialOutside },
  } = useApi('Facility')
  const { supplementOutsideMaterial, updateOutsideMaterialArrivalTime } =
    useStashWaitForMaterialOutside()

  const [showChangeDate, setShowChangeDate] = useState(false)
  const [showSupplement, setShowSupplement] = useState(false)
  const [oldArrivalTime, setOldArrivalTime] = useState<string>()
  const [isEdit, setIsEdit] = useState(false)
  const [id, setId] = useState<number>()

  const [dataSource, setDataSource] = useState<any>()

  useEffect(() => {
    setDataSource([
      {
        id: data?.id,
        applicantName:
          (data?.applicantName ?? '') + (data?.applicantCode ? `（${data?.applicantCode}）` : ''),
        applyQty: data?.applyQty,
        createTime: data?.createTime,
        arrivalTime: data?.arrivalTime,
        remarks: data?.remarks,
      },
    ])
  }, [data])

  const onActions = (type: string, record: any) => {
    setId(record.id)
    if (type === 'supplement') {
      setShowSupplement(true)
    } else if (type === 'edit') {
      setOldArrivalTime(record.arrivalTime)
      setShowChangeDate(true)
      setIsEdit(true)
    }
  }

  const [columns] = useColumn({
    _columns: detailColumns,
    actions: ['edit', 'supplement'],
    fixed: 'right',
    onClick: onActions,
  })

  const onConfirmSupplement = (isNotifyApplicant: number) => {
    if (!id) {
      return
    }
    supplementOutsideMaterial.run(
      {
        id: id,
        isNotifyApplicant,
      },
      () => {
        setShowSupplement(false)
        onSuccess?.()
        setDataSource([])
      },
    )
  }

  const onConfirmChangeDate = (values: any) => {
    if (!id) {
      return
    }
    updateOutsideMaterialArrivalTime.run(
      {
        ...values,
        id,
      },
      () => {
        setShowChangeDate(false)
        onSuccess?.()
        setDataSource((pre: any) =>
          pre.map((item: any) => ({
            ...item,
            arrivalTime: values.arrivalTime,
            remarks: values.remarks,
          })),
        )
      },
    )
  }

  return (
    <Drawer title="待料详情" visible={visible} onClose={onClose} width={900}>
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>基础信息</SubTitle>
      <Descriptions>
        <Descriptions.Item label="物料名称" span={12}>
          {data?.materialName}
        </Descriptions.Item>
        <Descriptions.Item label="规格" span={12}>
          {data?.materialSpecs}
        </Descriptions.Item>
        <Descriptions.Item label="品牌" span={24}>
          {data?.brand}
        </Descriptions.Item>
      </Descriptions>
      <Row justify="space-between" align="middle">
        <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>物料信息</SubTitle>
        <span>总需求数：{data?.applyQty}</span>
      </Row>
      <Table columns={columns} dataSource={dataSource} pagination={false} />
      <Supplement
        visible={showSupplement}
        onCancel={() => setShowSupplement(false)}
        isBatch={false}
        total={1}
        onOk={onConfirmSupplement}
        confirmLoading={supplementOutsideMaterial.loading}
      />
      <ChangeDate
        visible={showChangeDate}
        onCancel={() => setShowChangeDate(false)}
        onOk={onConfirmChangeDate}
        oldDate={oldArrivalTime}
        isEdit={isEdit}
        confirmLoading={updateOutsideMaterialArrivalTime.loading}
      />
    </Drawer>
  )
}
export default Detail
