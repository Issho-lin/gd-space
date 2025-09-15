import type { InspectionPath } from '@/api/facility'
import { Descriptions, Badge, Tag } from 'antd'
import { Drawer, Icon, Table } from '@/components'
import { useEffect } from 'react'
import { PERSON_TYPE_MAP } from '../const'
import cx from 'classnames'
import styles from './detai.module.less'
interface IProps {
  visible: boolean
  onClose: () => void
  detailData?: InspectionPath.ResQueryInspectionPath
}
const Detail: React.FC<IProps> = ({ visible, onClose, detailData }) => {
  useEffect(() => {
    console.log(detailData)
  }, [detailData])
  return (
    <Drawer title="查看" visible={visible} onClose={onClose} width={960}>
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>巡检路线详情</div>
      </h2>
      <Descriptions bordered column={3}>
        <Descriptions.Item label="巡检路线名称" span={3}>
          {detailData?.pathName}
        </Descriptions.Item>
        <Descriptions.Item label="可见范围" span={2}>
          {detailData?.visibleRange ? PERSON_TYPE_MAP.get(detailData?.visibleRange) : null}
        </Descriptions.Item>
        <Descriptions.Item label="开启状态" span={1}>
          <Badge
            status={detailData?.status ? 'processing' : 'default'}
            text={detailData?.status ? '已开启' : '未开启'}
          />
        </Descriptions.Item>
        <Descriptions.Item label="可见人员" span={3}>
          {detailData?.inspectionPathVisibleRanges.map((item) => (
            <Tag
              key={item.id}
              icon={<Icon size={12} name={item.mgrDimension === 2 ? 'post2' : 'user2'} />}
              color="blue"
              style={{ marginBottom: '6px' }}
            >
              {item.employeeName || item.postName}
            </Tag>
          ))}
        </Descriptions.Item>
        <Descriptions.Item label="说明" span={3}>
          {detailData?.statement}
        </Descriptions.Item>
      </Descriptions>
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>巡检点列表</div>
      </h2>
      <Table
        rowKey="id"
        order
        columns={[
          {
            key: 'pointCode',
            title: '编码',
            ellipsis: true,
          },
          {
            key: 'pointName',
            title: '巡检点名称',
            ellipsis: true,
          },
          {
            key: 'pointType',
            title: '巡检点类型',
            ellipsis: true,
            render: (classId: number) => (classId === 1 ? '设备台账' : '设备房'),
          },
        ]}
        dataSource={detailData?.inspectionPathPoints ?? []}
        pagination={false}
        scrollY={'500px'}
      />
    </Drawer>
  )
}
export default Detail
