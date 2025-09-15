import { Back, SubTitle, Descriptions as Desc, Table } from '@/components'
import Layout from '@/layouts/withCard'
import { CheckCircleOutlined } from '@ant-design/icons'
import { Timeline } from 'antd'
import { _repairColumns } from './const'
import styles from './workOrder.module.less'

const ApprovalDetail: React.FC = () => {
  return (
    <Layout content={<div className={styles.content} />} className={styles['work-order-detail']}>
      <div className={styles.left}>
        <div className={styles.tool}>
          <Back dir="rtl" text="审批详情" />
        </div>
        <div className={styles['detail-list']}>
          <SubTitle style={{ fontSize: 15 }}>状态变更信息</SubTitle>
          <Desc style={{ margin: '20px auto 40px' }}>
            <Desc.Item label="原状态">Prepaid</Desc.Item>
            <Desc.Item label="目标状态">Prepaid</Desc.Item>
          </Desc>
          <SubTitle style={{ fontSize: 15 }}>设备资产信息</SubTitle>
          <Desc style={{ margin: '20px auto 40px' }}>
            <Desc.Item label="设备资产名称" span={12}>
              Prepaid
            </Desc.Item>
            <Desc.Item label="资产分类" span={12}>
              Prepaid
            </Desc.Item>
            <Desc.Item label="设备资产编码" span={12}>
              Prepaid
            </Desc.Item>
            <Desc.Item label="型号" span={12}>
              Prepaid
            </Desc.Item>
            <Desc.Item label="所在位置" span={12}>
              Prepaid
            </Desc.Item>
            <Desc.Item label="详细位置" span={12}>
              Prepaid
            </Desc.Item>
            <Desc.Item label="资产图片" span={24}>
              Prepaid
            </Desc.Item>
            <Desc.Item label="备注" span={24}>
              Prepaid
            </Desc.Item>
          </Desc>
          <SubTitle style={{ fontSize: 15, marginBottom: 16 }}>关联物联设备</SubTitle>
          <Table columns={_repairColumns} dataSource={[]} />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.tool}>审批轨迹</div>
        <div className={styles['approval-time-line']}>
          <Timeline>
            <Timeline.Item dot={<CheckCircleOutlined />} color="green">
              Network problems being solved 2015-09-01
            </Timeline.Item>
            <Timeline.Item color="green">Technical testing 2015-09-01</Timeline.Item>
            <Timeline.Item color="green">Solve initial network problems 2015-09-01</Timeline.Item>
            <Timeline.Item color="green">Create a services site 2015-09-01</Timeline.Item>
          </Timeline>
        </div>
      </div>
    </Layout>
  )
}
export default ApprovalDetail
