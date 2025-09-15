/*
 * @Author: linqibin
 * @Date: 2023-06-29 15:12:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 14:30:38
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, Modal } from '@/components'
import { Col, Empty, Row, Tree } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import styles from './repairTypeSelect.module.less'
import type { ResRepairTypeList } from '@/api/facility/workOrder/repair'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (data: ResRepairTypeList[]) => void
  selectedList?: ResRepairTypeList[]
}

const RepairTypeSelect: React.FC<IP> = ({ visible, onCancel, onSubmit, selectedList }) => {
  const {
    WorkOrderRepair: { useRepairTypeList },
  } = useApi('Facility')
  const { repairTypeList } = useRepairTypeList()

  const [checkedList, setCheckedList] = useState<ResRepairTypeList[]>([])

  useEffect(() => {
    if (!selectedList) {
      return
    }
    setCheckedList(selectedList)
  }, [selectedList])

  const checkedKeys = useMemo(() => {
    console.log(checkedList)
    return checkedList.map((item) => item.id)
  }, [checkedList])

  // 取消选择
  const onClose = (id: number) => {
    setCheckedList((pre) => pre.filter((item) => item.id !== id))
  }
  // 清空
  const onClear = () => {
    setCheckedList([])
  }

  const onOk = () => {
    onSubmit?.(checkedList)
  }

  useEffect(() => {
    console.log('mount...')
    return () => {
      console.log('unmount...')
    }
  }, [])

  return (
    <Modal visible={visible} onCancel={onCancel} width={960} title="维修类型" onOk={onOk}>
      <Row className={styles.box}>
        <Col span={12}>
          <div className={styles.title}>
            <span>选择</span>
            <a />
          </div>
          <div className={styles['check-body']}>
            {repairTypeList?.length ? (
              <Tree
                treeData={repairTypeList}
                defaultExpandAll
                checkable
                checkStrictly
                checkedKeys={checkedKeys}
                onCheck={(_e, info) => setCheckedList(info.checkedNodes)}
              />
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
            )}
          </div>
        </Col>
        <Col span={12}>
          <div className={styles.title}>
            <span>已选对象（{checkedList.length}）</span>
            <a onClick={onClear}>清空</a>
          </div>
          <div className={styles['checked-body']}>
            {checkedList?.length ? (
              checkedList.map((item) => (
                <Row key={item.id}>
                  <div className={styles['checked-item']}>
                    {item.name}
                    <Icon
                      name="close-circle-fill"
                      color="#c0c4cc"
                      className={styles['close-icon']}
                      onClick={() => onClose(item.id)}
                    />
                  </div>
                </Row>
              ))
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
            )}
          </div>
        </Col>
      </Row>
    </Modal>
  )
}
export default RepairTypeSelect
