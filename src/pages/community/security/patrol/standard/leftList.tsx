/*
 * @Author: liuyue
 * @Date: 2022-04-06 09:10:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:16:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './leftList.module.less'
import { Icon, Modal, Form, Message, FuncButton, Loading } from '@/components'
import { useState, useCallback, useEffect } from 'react'
import { leftFormData } from './const'
import { useApi } from '@/hooks'
import { Input } from 'antd'
import cx from 'classnames'

const LeftList: React.FC<{
  fristSelectId?: number
  fristSelectName?: string
  setSecondSelectId: (v: number) => void
  setSecondSelectName: (v: string) => void
}> = ({ fristSelectId, fristSelectName, setSecondSelectId, setSecondSelectName }) => {
  const { useStandardPageAPi, useUpdataStandardAPi, useAddStandardAPi, useDeleteStandardApi } =
    useApi('SecurityStandard')
  const { secondList, fetchStandardPage, loading } = useStandardPageAPi()

  const { dispatchUpdataStandard, loading: updateLoading } = useUpdataStandardAPi()
  const { dispatchAddStandard, loading: addLoading } = useAddStandardAPi()
  const { dispatchDeleteStandard } = useDeleteStandardApi()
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
    if (fristSelectName) {
      form.setFieldsValue({ fristName: fristSelectName, standName: undefined })
    }
    setEditId(undefined)
    setShowModal(true)
  }, [editId, form, fristSelectName])

  //分类查询
  useEffect(() => {
    if (fristSelectId) {
      fetchStandardPage({ standLevel: 2, parentId: fristSelectId })
    }
  }, [fetchStandardPage, fristSelectId])

  //设置默认值
  useEffect(() => {
    if (!selectId && secondList) {
      setSelectId(secondList[0]?.value)
      setSelectIdx(0)
    }
  }, [secondList, selectId])

  //一级切换
  useEffect(() => {
    if (secondList.length !== 0) {
      setSelectId(secondList[0]?.value)
      setSelectIdx(0)
    } else {
      setSelectId(-1)
      setSelectIdx(0)
    }
  }, [fristSelectId, secondList])

  //新增
  const onFinish = useCallback(
    (values) => {
      dispatchAddStandard({ ...values, parentId: fristSelectId }, () => {
        fetchStandardPage({ standLevel: 2, parentId: fristSelectId })
        setShowModal(false)
      })
    },
    [dispatchAddStandard, fetchStandardPage, fristSelectId],
  )

  //编辑
  const handleConfirm = useCallback(
    (e) => {
      e.stopPropagation()
      if (!editName || !editId) {
        return
      }
      dispatchUpdataStandard({ id: editId, standName: editName }, () => {
        setEditId(undefined)
        fetchStandardPage({ standLevel: 2, parentId: fristSelectId })
      })
    },
    [dispatchUpdataStandard, editId, editName, fetchStandardPage, fristSelectId],
  )

  const [modal, contextHolder] = Modal.useModal()
  //删除
  const handleDelete = useCallback(
    (id: any, name: string, idx: number) => {
      modal.confirm({
        title: `确认删除${name}?`,
        centered: true,
        onOk: (close) => {
          if (id) {
            dispatchDeleteStandard(id, () => {
              fetchStandardPage({ standLevel: 2, parentId: fristSelectId })
              if (selectIdx === idx) {
                setSelectIdx(0)
                setSelectId(secondList[0]?.value)
              }
              close()
            })
          }
        },
      })
    },
    [dispatchDeleteStandard, fetchStandardPage, fristSelectId, modal, secondList, selectIdx],
  )

  //传给三级标准的id和name
  useEffect(() => {
    if (selectId && secondList) {
      setSecondSelectId(selectId)
      setSecondSelectName(secondList.filter((item: any) => item.value === selectId)[0]?.label)
    }
  }, [secondList, selectId, setSecondSelectId, setSecondSelectName])

  return (
    <>
      <div className={cx(styles['left-layout-tree'])}>
        <div className={styles.all}>
          <span>场景</span>

          <FuncButton
            code={['add']}
            render={{
              add: <Icon name="add" onClick={handleAdd} />,
            }}
          />
        </div>
        <div className={styles.topList}>
          <ul className={styles.list}>
            {secondList.map((item: any, idx: number) => {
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
        <Loading show={loading || updateLoading}/>
      </div>
      <Modal
        title="新增场景"
        open={showModal}
        className={styles.leftListModel}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
        confirmLoading={addLoading}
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
      {contextHolder}
    </>
  )
}
export default LeftList
