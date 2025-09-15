/*
 * @Author: liuyue
 * @Date: 2023-01-09 16:44:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 10:19:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Drawer, SubTitle, Table } from '@/components'
import { useApi, useTable } from '@/hooks'
import { Col, Row } from 'antd'
import { useEffect } from 'react'
import { _alarmColumns } from './const'
import styles from './alarm.module.less'

export const Alarm: React.FC<{
  visible?: boolean
  onClose?: () => void
  deviceId?: number
  deviceData: any
}> = ({ visible, onClose, deviceId, deviceData }) => {
  const {
    Elevator: { useFetchDeviceWarnApi },
  } = useApi('Integration')
  const { deviceWarnList, total, fetchDeviceWarnList, loading } = useFetchDeviceWarnApi()
  const { page, pageNum, pageSize, setPage } = useTable()

  useEffect(() => {
    fetchDeviceWarnList({ deviceId: deviceId, ...page })
  }, [deviceId, fetchDeviceWarnList, page])
  return (
    <Drawer open={visible} width={830} onClose={onClose} forceRender title={'返回'}>
      <SubTitle style={{ marginTop: 20, marginBottom: 20 }}>告警列表</SubTitle>

      <Row>
        {deviceData?.length !== 0 &&
          deviceData?.map((item: any, idx: any) => {
            return (
              // eslint-disable-next-line react/no-array-index-key
              <Col span={8} key={idx}>
                <div className={styles.item}>
                  <div className={styles.label}>{item?.label}:</div>
                  <div className={styles.value}>{item?.value || '--'}</div>
                </div>
              </Col>
            )
          })}
      </Row>

      <Table
        columns={_alarmColumns}
        dataSource={deviceWarnList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </Drawer>
  )
}
