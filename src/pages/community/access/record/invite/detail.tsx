/*
 * @Author: linqibin
 * @Date: 2022-08-15 11:32:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-03 08:41:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Drawer, Form, Table, PreviewImg } from '@/components'
import { formData, openLogColumns } from './const'
import styles from './detail.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { VisitorLogType } from '@/api/community/access/record'

type P = {
  visible: boolean
  onClose?: () => void
  form: FormInstanceType
  logList: VisitorLogType[]
  faceImg?: string
  loading: boolean
}

const Detail: React.FC<P> = ({ visible, onClose, form, logList, faceImg, loading }) => {
  return (
    <Drawer
      open={visible}
      width={948}
      title="访客邀请详情"
      onClose={onClose}
      // subtitle={form.getFieldValue('projectName')}
    >
      <div className={styles.form}>
        <Form
          form={form}
          width={!!faceImg ? '80%' : 'auto'}
          data={formData}
          labelAlign="left"
          row={{ gutter: 10 }}
          col={{ span: 12 }}
          layout={{ labelCol: { span: !!faceImg ? 7 : 6 }, wrapperCol: { span: 16 } }}
        >
          <Form.Item
            label="有效通行时间"
            labelCol={{ span: !!faceImg ? 3.5 : 3 }}
            style={{ margin: '2px 0' }}
          >
            {form.getFieldValue('passTime')}
          </Form.Item>
        </Form>
        {!!faceImg && <PreviewImg src={faceImg} width={106} height={106} />}
      </div>
      <div className={styles.log}>
        <h3 className={styles['log-title']}>开门记录</h3>
        <Table
          rowKey="logId"
          columns={openLogColumns}
          dataSource={logList}
          scrollX="max-content"
          pagination={false}
          loading={loading}
        />
      </div>
    </Drawer>
  )
}
export default Detail
