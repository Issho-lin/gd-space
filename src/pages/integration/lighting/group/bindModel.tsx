/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 11:51:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Form, Modal, Select } from '@/components'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import styles from './bindModel.module.less'
import cx from 'classnames'
import { ActionOptions } from '../strategy/const'

const WeekdaysArr = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

const BindModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  groupId: any
  confirmLoading?: boolean
}> = ({ onFinish, form, onOk, onCancel, showModal, groupId, confirmLoading }) => {
  const {
    Lighting: { useFetchStrategyListApi },
  } = useApi('Integration')
  const { strategyList, fetchStrategyList } = useFetchStrategyListApi()

  useEffect(() => {
    if (showModal && groupId) {
      fetchStrategyList({ groupId: groupId })
    }
  }, [fetchStrategyList, groupId, showModal])

  const [selStrategy, setSelStrategy] = useState()

  //策略选项
  const strategyOp = useMemo(() => {
    const strategy = strategyList.map((item: any) => {
      return {
        label: item.strategyName,
        value: item.strategyId,
      }
    })
    return strategy
  }, [strategyList])

  //编辑回显策略
  useEffect(() => {
    if (showModal) {
      const strategyId =
        form.getFieldValue('strategyId') && form.getFieldValue('strategyId') !== -1
          ? form.getFieldValue('strategyId')
          : strategyOp[0]?.value
      setSelStrategy(strategyId)
      form.setFieldsValue({ strategyId: strategyId })
    }
  }, [form, showModal, strategyOp])

  const onChange = useCallback((values) => {
    setSelStrategy(values)
  }, [])

  //策略配置展示
  const configuration = useMemo(() => {
    if (strategyList?.length === 0) {
      return []
    }
    let strategy = strategyList?.filter((item) => item.strategyId === selStrategy)[0]
      ?.strategyContentArr
    if (strategy) {
      strategy = strategy.map((item: any) => {
        return {
          data:
            item.dateChoose === 'week'
              ? item.chooseData
                  ?.sort((a: string, b: string) => +a - +b)
                  .map((d: string) => WeekdaysArr[+d - 1])
                  ?.join('、')
              : item.chooseData?.join('~'),
          condition: item.param,
        }
      })
    }
    return strategy
  }, [selStrategy, strategyList])

  const onFormFinish = useCallback(
    (values) => {
      onFinish(values)
    },
    [onFinish],
  )

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={'绑定策略'}
      width={500}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 14 } }}
        onFinish={onFormFinish}
        width={493}
        style={{ margin: 'auto' }}
        className={styles['bind-form']}
      >
        <Form.Item
          key={1}
          name={['strategyId']}
          // fieldKey={['SELECT']}
          label={'控制策略'}
          rules={[{ required: true, message: '请选择策略' }]}
          colon={false}
        >
          <Select
            placeholder={'请选择策略'}
            options={strategyOp}
            style={{ width: 328 }}
            onChange={onChange}
          />
        </Form.Item>
      </Form>
      <div className={styles.configuration}>
        {configuration?.length > 0 &&
          configuration?.map((item: any, idx: number) => {
            return (
              // eslint-disable-next-line react/no-array-index-key
              <div className={styles.configItem} key={idx}>
                <div className={styles.data}>
                  <div className={styles.label}>配置{idx + 1}:</div>
                  <div className={styles.value}>{item?.data}</div>
                </div>
                <div className={styles.condition}>
                  {item?.condition?.length > 0 &&
                    item?.condition.map((i: any, idex: number) => {
                      return (
                        // eslint-disable-next-line react/no-array-index-key
                        <div className={styles.conditItem} key={idex}>
                          <div className={styles.title}>
                            <div>条件{idex + 1}</div>
                            <div>状态</div>
                          </div>

                          <div className={styles.content}>
                            <div>{i?.param}</div>
                            <div className={styles.status}>
                              <i className={cx({ [styles.open]: +i.action === 1 })}>
                                {ActionOptions.find((opt) => opt.value === +i.action)?.label}
                              </i>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </div>
            )
          })}
      </div>
    </Modal>
  )
}
export default BindModel
