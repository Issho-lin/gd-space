/*
 * @Author: liuyue
 * @Date: 2022-04-06 09:10:38
 * @LastEditors: linqibin
 * @LastEditTime: 2022-09-01 09:25:37
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './leftList.module.less'
import { Icon, Modal, Form, Message, FuncButton } from '@/components'
import { useState, useCallback, useEffect } from 'react'
import { leftFormData } from './const'
import { Input } from 'antd'
import cx from 'classnames'

const LeftList: React.FC = () => {
  const [eventList] = useState<any[]>([
    {
      label: '智慧通行',
      value: 1,
    },
  ])

  const [hoverId, setHoverId] = useState<any>()

  const [selectId, setSelectId] = useState<number>()
  const [selectIdx, setSelectIdx] = useState(0)

  const [editId, setEditId] = useState<number>()
  const [editName, setEditName] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [form] = Form.useForm()

  const handleAdd = useCallback(() => {
    if (editId) {
      Message.warning('请先保存未完成的编辑')
      return
    }
    setEditId(undefined)
    setShowModal(true)
  }, [editId])

  //分类查询
  // useEffect(() => {
  // }, [])

  //设置默认值
  useEffect(() => {
    if (!selectId && eventList) {
      setSelectId(eventList[0]?.value)
      setSelectIdx(0)
    }
  }, [eventList, selectId])

  //新增
  const onFinish = useCallback((values) => {
    console.log(values)
  }, [])

  //编辑
  const handleConfirm = useCallback(
    (e) => {
      e.stopPropagation()
      if (!editName || !editId) {
        return
      }
      setEditId(undefined)
    },
    [editId, editName],
  )

  //删除
  const handleDelete = useCallback(
    (id: any, name: string, idx: number) => {
      Modal.confirm({
        title: `确认删除${name}?`,
        onOk: (close) => {
          if (id) {
            if (selectIdx === idx) {
              setSelectIdx(0)
              setSelectId(eventList[0]?.value)
            }
            console.log(id, close, idx)
          }
        },
      })
    },
    [eventList, selectIdx],
  )

  return (
    <>
      <div className={cx(styles['left-layout-tree'])}>
        <div className={styles.all}>
          <span>事件分类</span>

          <FuncButton
            code={['add']}
            render={{
              add: <Icon name="add" onClick={handleAdd} />,
            }}
          />
        </div>
        <div className={styles.topList}>
          <ul className={styles.list}>
            {eventList.map((item: any, idx: number) => {
              return (
                <li
                  className={item.value === selectId ? styles.active : ''}
                  key={item.value}
                  onMouseEnter={() => setHoverId(item.value)}
                  onMouseLeave={() => setHoverId(undefined)}
                  onClick={() => {
                    if (item.value) {
                      setSelectId(item.value)
                      setSelectIdx(idx)
                    }
                  }}
                >
                  {item.value !== editId ? (
                    <>
                      {item.label}

                      {item.value === hoverId ? (
                        <div className={styles.operate}>
                          <FuncButton
                            code={['edit', 'delete']}
                            render={{
                              edit: (
                                <Icon
                                  name="edit2"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setEditId(item.value)
                                    setEditName(item.label)
                                  }}
                                  color="#ffffff"
                                />
                              ),
                              delete: (
                                <Icon
                                  name="delete"
                                  color="#ffffff"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleDelete(item.value, item.label, idx)
                                  }}
                                />
                              ),
                            }}
                          />
                        </div>
                      ) : (
                        ''
                      )}
                    </>
                  ) : (
                    <Input
                      style={{ height: 26, paddingRight: 8 }}
                      value={editName}
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                      onChange={(e) => setEditName(e.target.value)}
                      suffix={<Icon name="confirm" onClick={handleConfirm} />}
                    />
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <Modal
        title="新增事件分类"
        open={showModal}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
      >
        <Form
          form={form}
          data={leftFormData}
          width={510}
          onFinish={onFinish}
          style={{ margin: 'auto' }}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        />
      </Modal>
    </>
  )
}
export default LeftList
