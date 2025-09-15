/*
 * @Author: linqibin
 * @Date: 2022-01-17 11:34:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-30 17:36:25
 * @Description: 门禁设备-详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState } from 'react'
import { Button, Form, Drawer } from '@/components'
import { Tabs } from 'antd'
import { GrantedClient, GrantedStaff, GrantedTemporary, GrantedEnterpriseStaff } from './granted'
import { detailFormData } from './const'
import { DeviceStatus } from '@/assets/define/const'
import cx from 'classnames'
import styles from './detail.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { ListType } from '@/api/community/access/device'

const Detail: React.FC<{
  visible: boolean
  onClose?: () => void
  form: FormInstanceType
  id?: number
  record?: ListType
  onEdit?: () => void
}> = ({ visible, onClose, form, record, id, onEdit }) => {
  const [activeKey, setActiveKey] = useState('1')
  useEffect(() => {
    if (!visible) {
      setActiveKey('1')
    }
  }, [visible])
  return (
    <Drawer title="门禁详情" width={1092} open={visible} onClose={onClose}>
      <div className={styles['drawer-title']}>
        <div className={styles.left}>
          {record?.deviceName}
          {
            <span className={cx(styles['device-status'], styles[`status_${record?.deviceStatus}`])}>
              {DeviceStatus.find((item) => item.value === record?.deviceStatus)?.label}
            </span>
          }
        </div>
        <Button type="primary" onClick={onEdit} icon="edit">
          编辑
        </Button>
      </div>
      <div className={styles['device-info']}>
        <Form
          form={form}
          width="90%"
          data={detailFormData}
          row={{ gutter: 20 }}
          col={{ span: 8 }}
          labelAlign="left"
          layout={{
            labelCol: { span: 6 },
            wrapperCol: { span: 18 },
          }}
        />
      </div>
      {visible && (
        <Tabs className="custom-tabs" activeKey={activeKey} onChange={setActiveKey}>
          <Tabs.TabPane tab="住户授权" key="1">
            <GrantedClient id={id} visible={visible} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="员工授权" key="2">
            <GrantedStaff id={id} visible={visible} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="临时人员授权" key="3">
            <GrantedTemporary id={id} visible={visible} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="企业员工授权" key="4">
            <GrantedEnterpriseStaff id={id} visible={visible} />
          </Tabs.TabPane>
        </Tabs>
      )}
    </Drawer>
  )
}
export default Detail
