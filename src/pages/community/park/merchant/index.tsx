/*
 * @Author: linqibin
 * @Date: 2022-03-09 17:06:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:14:28
 * @Description: 商户管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { NewTitle, Form, FuncButton, Query, Button, Table } from '@/components'
import { Typography, Modal } from 'antd'
import { useColumn } from '@/hooks'
import { useCallback, useState } from 'react'
import { _columns } from './const'
import OperateForm from './form'
import QrCode from 'qrcode.react'
import { canvasToImage } from '@/utils/file'
import styles from './index.module.less'
import Main from '@/layouts/main'

const dataSource = [
  {
    key: 1,
  },
]

const ParkMerchant: React.FC = () => {
  const [showModal, setShowModal] = useState(false)
  const [showQrCode, setShowQrCode] = useState(false)

  const [operateForm] = Form.useForm()

  const handleAdd = useCallback(() => {
    setShowModal(true)
  }, [])

  const handleTableActions = useCallback((type, record) => {
    switch (type) {
      case 'qrcode':
        console.log(record)
        setShowQrCode(true)
        break

      default:
        break
    }
  }, [])

  const handleDownQrcode = useCallback(() => {
    const qrcode = document.querySelector('#qrcode') as HTMLCanvasElement
    if (qrcode) {
      canvasToImage(qrcode, '停车打折二维码')
    }
  }, [])

  const [columns] = useColumn({
    _columns,
    actions: ['invoke', 'edit', 'qrcode'],
    width: 150,
    onClick: handleTableActions,
  })

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" onClick={handleAdd} icon="add">
                  新增商户
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline">
          <Form.Item>
            <Query placeholder="输入商户名称或编号搜索" />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search">
          查询
        </Button>
      </NewTitle>
      <Table columns={columns} dataSource={dataSource} />
      <OperateForm
        visible={showModal}
        form={operateForm}
        onCancel={() => {
          setShowModal(false)
        }}
      />
      <Modal
        open={showQrCode}
        title="商户停车打折二维码"
        footer={null}
        onCancel={() => setShowQrCode(false)}
      >
        <div className={styles['qrcode-box']}>
          <div className={styles.address}>
            <Typography.Paragraph copyable>https://www.baidu.com/</Typography.Paragraph>
          </div>
          <QrCode id="qrcode" size={300} value="https://www.baidu.com/" />
          <div className={styles['button-group']}>
            <Button onClick={() => setShowQrCode(false)}>取消</Button>
            <Button type="primary" onClick={handleDownQrcode}>
              下载二维码
            </Button>
          </div>
        </div>
      </Modal>
    </Main>
  )
}
export default ParkMerchant
