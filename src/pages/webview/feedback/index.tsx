/*
 * @Author: linqibin
 * @Date: 2023-10-07 17:08:39
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-08 11:50:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Input } from 'antd'
import styles from './index.vw.module.less'
import { UploadPicture } from '@/components'
import { submitFeedbackApi } from '@/api/webview'
import { useState } from 'react'
import { CheckCircleFilled } from '@ant-design/icons'
import { showToast } from '../components/toast'

const Feedback: React.FC = () => {
  const [content, setContent] = useState('')
  const [contact, setContact] = useState('')
  const [username, setUsername] = useState('')
  const [orgName, setOrgName] = useState('')
  const [filePaths, setFilePaths] = useState([])

  const [succeed, setSucceed] = useState(false)

  const onSubmit = () => {
    if (!content) {
      showToast({ title: '请填写您的建议' })
      return
    }
    if (!contact) {
      showToast({ title: '请填写联系电话' })
      return
    }
    if (!username) {
      showToast({ title: '请填写姓名' })
      return
    }
    if (!orgName) {
      showToast({ title: '请填写部门' })
      return
    }
    submitFeedbackApi({
      content,
      contact,
      filePaths,
      username,
      orgName,
    }).then((res) => {
      if (res.code === 200) {
        setSucceed(true)
      }
    })
  }
  return (
    <div>
      <h3 className={styles.header}>意见反馈</h3>
      <div className={styles.content}>
        {succeed ? (
          <div className={styles.success}>
            <CheckCircleFilled style={{ color: '#30ad44' }} />
            <span className={styles.tip}>提交成功，感谢您的反馈！</span>
          </div>
        ) : (
          <>
            <div className={styles.card}>
              <Input.TextArea
                placeholder="在使用过程中有任何问题，请联系我们"
                showCount
                maxLength={500}
                rows={6}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div className={styles.upload}>
                <UploadPicture maxCount={5} onChange={setFilePaths as any} />
              </div>
            </div>
            <div className={styles.item}>
              <div className={styles.rows}>
                <span className={styles.label}>联系电话</span>
                <Input
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  bordered={false}
                  placeholder="请输入联系电话"
                  allowClear
                  size="large"
                />
              </div>
            </div>
            <div className={styles.item}>
              <div className={styles.rows}>
                <span className={styles.label}>姓名</span>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  bordered={false}
                  placeholder="请输入姓名"
                  allowClear
                  size="large"
                />
              </div>
            </div>
            <div className={styles.item}>
              <div className={styles.rows}>
                <span className={styles.label}>部门</span>
                <Input
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  bordered={false}
                  placeholder="请输入部门"
                  allowClear
                  size="large"
                />
              </div>
            </div>
            <Button type="primary" className={styles.button} size="large" onClick={onSubmit}>
              提交
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
export default Feedback
