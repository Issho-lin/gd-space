/*
 * @Author: linqibin
 * @Date: 2022-04-13 16:45:33
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-09 09:26:37
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Button } from '@/components'
import { Radio, Input } from 'antd'
import { TaskInfo } from './const'
import styles from './audit.module.less'
import React, { useCallback, useState } from 'react'
import type { FormInstanceType } from '@/components/form/type'
import type { PatrolJobDetailType } from '@/api/community/security/patrol'

type PropsType = {
  taskData: {
    taskName?: string
    taskTime?: string
    deviceNum?: number
  }
  standard: PatrolJobDetailType['deviceAndStandard']
  onPrev?: () => void
  onNext?: () => void
  finished?: boolean
  active: number
  form?: FormInstanceType
  id?: number
  onFinish?: (v: any[]) => void
  confirmLoading: boolean
}

const Audit: React.FC<PropsType> = ({
  onPrev,
  onNext,
  taskData,
  standard,
  finished,
  active,
  form,
  id,
  onFinish,
  confirmLoading
}) => {
  const [statusArr, setStatusArr] = useState<Record<number, number>>([])

  const onChange = useCallback((v, k) => {
    setStatusArr((s) => {
      s[k] = v
      return { ...s }
    })
  }, [])

  const handleFinish = useCallback(
    (values) => {
      const keys = Object.keys(values)
      const devIds = [...new Set(keys.map((key) => key.split('-')[0]))]
      const v = devIds.map((dev) => {
        return {
          jobId: id,
          patrolDeviceId: dev,
          standardList: keys
            .filter((k) => k.startsWith(dev) && k.endsWith('status'))
            .map((k) => ({
              standardId: k.split('-')[1],
              status: values[k],
              remark: values[k.replace('status', 'remark')],
            })),
        }
      })
      onFinish?.(v)
    },
    [id, onFinish],
  )
  return (
    <div className={styles.info}>
      {/* <div className={styles.fixed}> */}
      <div className={styles.task}>
        <h3 className={styles.title}>任务</h3>
        <div className={styles['task-info']}>
          {TaskInfo.map((item) => (
            <div key={item.key} className={styles['task-info-item']}>
              <label>{item.title}：</label>
              <span>{taskData?.[item.key]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.audit}>
        <div className={styles.form}>
          {standard.map((sta, idx) => (
            // eslint-disable-next-line react/no-array-index-key
            <React.Fragment key={idx}>
              <div style={{ display: active === idx ? 'block' : 'none' }}>
                <h3 className={styles.title}>稽查项</h3>
                <div className={styles['device-name']}>
                  <label>设备名称：</label>
                  <span className={styles.value}>{sta?.deviceName}</span>
                </div>
              </div>
              <Form form={form} onFinish={handleFinish}>
                {sta?.standardList?.map((item, index) => (
                  <div key={item.standardId} style={{ display: active === idx ? 'block' : 'none' }}>
                    <div>
                      {index + 1}、{item.standardName}
                    </div>
                    <Form.Item
                      name={`${sta.id}-${item.standardId}-status`}
                      initialValue={1}
                      labelCol={{ span: 0 }}
                      wrapperCol={{ span: 24 }}
                    >
                      <Radio.Group
                        onChange={({ target: { value } }) =>
                          onChange(value, `${sta.id}-${item.standardId}`)
                        }
                      >
                        <Radio value={1}>正常</Radio>
                        <Radio value={0}>异常</Radio>
                      </Radio.Group>
                    </Form.Item>
                    {statusArr[`${sta.id}-${item.standardId}`] === 0 && (
                      <Form.Item
                        name={`${sta.id}-${item.standardId}-remark`}
                        labelCol={{ span: 0 }}
                        wrapperCol={{ span: 24 }}
                      >
                        <Input.TextArea
                          rows={4}
                          placeholder="请输入异常描述"
                          style={{ width: 307 }}
                        />
                      </Form.Item>
                    )}
                  </div>
                ))}
              </Form>
            </React.Fragment>
          ))}
        </div>
        {/* <div className={styles.form}>
          {
            new Array(30).fill(0).map(() => <div>666</div>)
          }
        </div> */}
        <div className={styles['button-box']}>
          <div className={styles['button-group']}>
            <Button onClick={onPrev}>上一屏</Button>
            <Button onClick={onNext}>下一屏</Button>
          </div>
          <Button
            className={styles.submit}
            type="primary"
            disabled={!finished}
            onClick={() => form?.submit()}
            loading={confirmLoading}
          >
            完成任务
          </Button>
        </div>
      </div>
      {/* </div> */}
    </div>
  )
}
export default Audit
