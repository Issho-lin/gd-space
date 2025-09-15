import { Drawer, Table } from '@/components'
import { Descriptions, Badge } from 'antd'
import { PLAN_TYPE_MAP, POINT_TYPE_MAP } from './const'
import { useApi, useColumn } from '@/hooks'
import { useEffect, useMemo, useState } from 'react'
import type { InspectionPath } from '@/api/facility'
import styles from './detail.module.less'
import cx from 'classnames'
import type { TableColumnsType } from 'antd'
interface ExpandedDataType {
  key: React.Key
  date: string
  name: string
  upgradeNum: string
}
interface IProps {
  visible: boolean
  onClose: () => void
  detailData: any
}
const Detail: React.FC<IProps> = ({ visible, onClose, detailData }) => {
  const [rootData, setRootData] = useState<InspectionPath.PointsType[]>([])
  const [treeData, setTreeData] = useState<any[]>([])
  const {
    InspectionType: { useInspectionTypeApi },
    InspectionPath: { useInspectionPathApi },
  } = useApi('Facility')
  const { typeOptions, queryTypeApi } = useInspectionTypeApi()
  const { queryInspectionPathDetailApi } = useInspectionPathApi()
  useEffect(() => {
    queryTypeApi({ bussType: 1, businessType: 1 })
  }, [queryTypeApi])
  useEffect(() => {
    if (!detailData?.inspectionPathId) return
    queryInspectionPathDetailApi({ id: detailData?.inspectionPathId, detail: 1 }, (data) => {
      setRootData(data?.inspectionPathPoints ?? [])
    })
  }, [queryInspectionPathDetailApi, detailData?.inspectionPathId])
  useEffect(() => {
    const _tempData = detailData?.stdItemList ?? []
    if (!_tempData.length || !rootData.length) return
    const tempMap = new Map()
    _tempData.forEach((t: { pointId: number; stdItemId: number }) => {
      if (tempMap.has(t.pointId)) {
        const _d = tempMap.get(t.pointId)
        tempMap.set(t.pointId, [..._d, t.stdItemId])
      } else {
        tempMap.set(t.pointId, [t.stdItemId])
      }
    })
    const realRoot = [...rootData].filter((item) => [...tempMap.keys()].includes(item.id))
    realRoot.forEach((item) => {
      const stditems = item?.itemsStdList ?? []
      const keys = tempMap.get(item.id)
      const realChild = [...stditems].filter((_item) => keys.includes(_item.id))
      // @ts-ignore
      item.childrens = realChild
    })
    setTreeData(realRoot)
  }, [rootData, detailData?.stdItemList])
  const stdItemTypeName = useMemo(() => {
    const stdItemTypeItem = typeOptions.find((item) => item.value === detailData?.stdItemTypeId)
    return stdItemTypeItem?.label
  }, [detailData?.stdItemTypeId, typeOptions])
  const expandedRowRender = (record: any) => {
    const columns: TableColumnsType<ExpandedDataType> = [
      { title: '标准名称', key: 'stdName', ellipsis: true },
      { title: '项目名称', key: 'projectName', ellipsis: true },
      { title: '创建人', key: 'createByName', ellipsis: true },
      { title: '创建日期', key: 'createTime', ellipsis: true },
    ]
    return (
      <Table
        rowKey="id"
        columns={columns}
        dataSource={record?.childrens ?? []}
        pagination={false}
        bordered={false}
      />
    )
  }
  const [columns] = useColumn({
    _columns: [
      { title: '巡检点名称', key: 'pointName', ellipsis: true },
      { title: '巡检点代码', key: 'pointCode', ellipsis: true },
      {
        title: '巡检点类型',
        key: 'pointType',
        ellipsis: true,
        render: (t: number) => POINT_TYPE_MAP.get(t),
      },
      { title: '创建人', key: 'createByName', ellipsis: true },
      { title: '创建日期', key: 'createTime', ellipsis: true },
    ],
    actions: [],
  })
  return (
    <Drawer title="查看巡检计划" visible={visible} onClose={onClose} width={960}>
      <h2 className={styles.title} style={{ padding: 0 }}>
        <div className={cx(styles.left)}>基本信息</div>
      </h2>
      <Descriptions bordered size="middle">
        <Descriptions.Item label="项目名称">{detailData?.projectName}</Descriptions.Item>
        <Descriptions.Item label="巡检计划名称">{detailData?.planName}</Descriptions.Item>
        <Descriptions.Item label="巡检计划类型">
          <Badge status="processing" text={PLAN_TYPE_MAP.get(detailData?.planType)} />
        </Descriptions.Item>
        <Descriptions.Item label="巡检路线">{detailData?.planName}</Descriptions.Item>
        <Descriptions.Item label="巡检项类型">{stdItemTypeName}</Descriptions.Item>
        <Descriptions.Item label="预计工时">{detailData?.expectWorkingHours}</Descriptions.Item>
        <Descriptions.Item label="生效周期" span={2}>
          {`${detailData?.startDate}至${detailData?.endDate}`}
        </Descriptions.Item>
        <Descriptions.Item label="是否永久生效" span={1}>
          <Badge
            status={detailData?.isAlways ? 'processing' : 'default'}
            text={detailData?.isAlways ? '是' : '否'}
          />
        </Descriptions.Item>
        <Descriptions.Item label="执行时间" span={3}>
          {`${detailData?.startTime}至${detailData?.endTime}`}
        </Descriptions.Item>
      </Descriptions>
      <h2 className={styles.title} style={{ padding: 0 }}>
        <div className={cx(styles.left)}>巡检点详情</div>
      </h2>
      <Table
        rowKey="id"
        columns={columns}
        expandable={{ expandedRowRender, defaultExpandedRowKeys: ['0'] }}
        dataSource={treeData}
        pagination={false}
        scrollY="max-content"
      />
    </Drawer>
  )
}
export default Detail
