import { Modal, Table } from '@/components'
import { useApi } from '@/hooks'
import { useEffect, useState } from 'react'
import { Tree, Row, Col } from 'antd'
import styles from './checkAssets.module.less'
import { assetClassificationCloumns } from './const'
import type { AssetLedger } from '@/api/facility'
import type { AssetClassifyAssetTree } from '@/hooks/useApi/facility/asset/classify'

interface IProps {
  visible: boolean
  onCancel: () => void
  onConfirm: (values: AssetLedger.ResAssetLedgerPage[]) => void
  projectId?: number
  assetClassifyTree: AssetClassifyAssetTree[]
  rowKeys: number[]
}
const CheckAssets: React.FC<IProps> = ({
  visible,
  onCancel,
  onConfirm,
  projectId,
  assetClassifyTree,
  rowKeys,
}) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([])

  const {
    AssetLedger: { useAssetLedgerApi },
  } = useApi('Facility')

  const { getAssetLedgerPage, ledgerPages, setLedgerPages } = useAssetLedgerApi()
  useEffect(() => {
    setLedgerPages([])
    setCheckedKeys([])
  }, [visible, setLedgerPages, setCheckedKeys])

  useEffect(() => {
    setSelectedRowKeys(rowKeys)
  }, [rowKeys])

  const onSelect = (selectedKeys: React.Key[]) => {
    // @ts-ignore
    getAssetLedgerPage({ classificationId: selectedKeys[0], projectId })
    setCheckedKeys(selectedKeys)
  }

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const onFinish = () => {
    onConfirm?.(
      ledgerPages
        .filter((item) => selectedRowKeys.includes(item.id))
        .map((item) => ({
          ...item,
          assetClassificationName: item.classificationName,
          deviceId: item.id,
        })),
    )
    setSelectedRowKeys([])
  }

  return (
    <Modal open={visible} onCancel={onCancel} onOk={onFinish} width={840} title="新增保养对象">
      <Row justify="center" className={styles.box}>
        <Col span={8}>
          <div className={styles.title}>
            <span>资产分类</span>
          </div>
          <div className={styles['check-body']}>
            <Tree
              showLine={true}
              defaultExpandedKeys={['0-0-0']}
              onSelect={onSelect}
              fieldNames={{ title: 'label', key: 'value' }}
              treeData={assetClassifyTree as any[]}
              selectedKeys={checkedKeys}
              className="tree-custom-selected"
            />
          </div>
        </Col>
        <Col span={16}>
          <div className={styles.table}>
            <Table
              columns={assetClassificationCloumns}
              dataSource={ledgerPages}
              rowKey="id"
              pagination={false}
              rowSelection={{
                onChange: onSelectChange,
                selectedRowKeys,
              }}
              scrollY={'calc(75vh - 220px + 52px)'}
            />
          </div>
        </Col>
      </Row>
    </Modal>
  )
}
export default CheckAssets
