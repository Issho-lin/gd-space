/*
 * @Author: linqibin
 * @Date: 2022-08-15 11:32:29
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-22 15:53:05
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Drawer, Form, Icon, PreviewImg, Table } from '@/components'
import { formData, logColumns } from './const'
import styles from './detail.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { ApproveLogType } from '@/api/operate/clientAudit'

type P = {
  visible: boolean
  onClose?: () => void
  form: FormInstanceType
  logList: ApproveLogType[]
  userPhoto: string
  loading: boolean
}

const Detail: React.FC<P> = ({ visible, onClose, form, logList, userPhoto, loading }) => {
  return (
    <Drawer
      open={visible}
      width={928}
      title="审核详情"
      onClose={onClose}
      subtitle={form.getFieldValue('projectName')}
    >
      <div className={styles.form}>
        <Form
          form={form}
          width="74%"
          data={formData}
          labelAlign="left"
          row={{ gutter: 10 }}
          col={{ span: 12 }}
          layout={{ labelCol: { span: 8 }, wrapperCol: { span: 16 } }}
        />
        <div className={styles.pic}>
          {!!userPhoto ? (
            <PreviewImg src={userPhoto} width={106} height={106} />
          ) : (
            <Icon name="pic" color="#cdced4" size={30} />
          )}
        </div>
      </div>
      <div className={styles.log}>
        <h3 className={styles['log-title']}>审核记录</h3>
        <Table
          rowKey="id"
          columns={logColumns}
          dataSource={logList}
          //scrollX={1100}
          pagination={false}
          loading={loading}
        />
      </div>
    </Drawer>
  )
}
export default Detail
