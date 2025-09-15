/*
 * @Author: linqibin
 * @Date: 2022-01-05 12:12:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 09:20:53
 * @Description: 开放平台-产品管理-功能定义
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { Button, Table, Modal, Icon, Form, Message, Loading } from '@/components'
import { Col, Row } from 'antd'
import { funcColumns, defineFuncFormData } from './const'
import { useApi, useColumn } from '@/hooks'
import { FuncTypes, DataTypes } from '@/assets/define/const'
import Context from './context'
import styles from './define.module.less'

const Title: React.FC<{
  text: string
  children?: React.ReactNode
}> = ({ children, text }) => {
  return (
    <h3 className={styles.title}>
      <span className={styles.text}>{text}</span>
      {children}
    </h3>
  )
}

const FunctionDefine: React.FC = () => {
  const { useProductFunctionAPi } = useApi('ProductManage')
  const {
    dispatchAddDefineFunc,
    fetchStandardFuncList,
    standardFuncList,
    dispatchAddStandardFunc,
    dispathcUpdateFunc,
    dispatchDeleteFunc,
  } = useProductFunctionAPi()

  const { fetchProductDetail, productDetail: data, productId } = useContext(Context)

  const [showStandardModal, setShowStandardModal] = useState(false)
  const [showDefineModal, setShowDefineModal] = useState(false)
  const [selectedStandardFuncIds, setSelectedStandardFuncIds] = useState<string[]>([])
  const [id, setId] = useState<string>()

  const [defineForm] = Form.useForm()

  const handleEdit = useCallback(
    (record) => {
      setId(record.id)
      defineForm.setFieldsValue(record)
      setShowDefineModal(true)
    },
    [defineForm],
  )

  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteFunc(
        {
          id: record.id,
        },
        () => {
          if (!productId) {
            return
          }
          fetchProductDetail?.({ productId })
        },
      )
    },
    [dispatchDeleteFunc, fetchProductDetail, productId],
  )

  const handleTableActions = useCallback(
    (type: string, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record)
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit],
  )

  const [columns] = useColumn({
    _columns: funcColumns,
    width: 110,
    actions: ['edit', 'delete'],
    onClick: handleTableActions,
  })

  const standardFuncDataSource = useMemo(() => {
    if (!data?.standardFunctionVOList) {
      return []
    }
    return data.standardFunctionVOList.map((item) => ({
      ...item,
      key: item.id,
    }))
  }, [data])

  const defineFuncDataSource = useMemo(() => {
    if (!data?.functionVOList) {
      return []
    }
    return data.functionVOList.map((item) => ({
      ...item,
      key: item.id,
    }))
  }, [data])

  const onAddDefineFuncFinish = useCallback(
    (values) => {
      console.log(productId)

      if (!productId) {
        return
      }
      const onSuccess = () => {
        setShowDefineModal(false)
        fetchProductDetail?.({ productId })
      }
      if (id) {
        dispathcUpdateFunc.run(
          {
            ...values,
            id,
          },
          onSuccess,
        )
      } else {
        dispatchAddDefineFunc.run(
          {
            productId,
            functionList: [values],
          },
          onSuccess,
        )
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fetchProductDetail, id, productId],
  )

  const onAddStandardFuncFinsh = useCallback(() => {
    if (!selectedStandardFuncIds.length) {
      Message.warning('请选择要新增的功能')
      return
    }
    if (productId) {
      dispatchAddStandardFunc.run(
        {
          productId,
          list: selectedStandardFuncIds,
        },
        () => {
          setShowStandardModal(false)
          fetchProductDetail?.({ productId })
        },
      )
    }
  }, [dispatchAddStandardFunc, fetchProductDetail, productId, selectedStandardFuncIds])

  useEffect(() => {
    if (!showDefineModal) {
      defineForm.resetFields()
      setId(undefined)
    }
  }, [defineForm, showDefineModal])

  return (
    <div className={styles['function-define']}>
      <Title text="标准功能">
        <Button
          onClick={() => {
            setShowStandardModal(true)
            setSelectedStandardFuncIds([])
            if (!productId) {
              return
            }
            fetchStandardFuncList.run({
              productId,
            })
          }}
        >
          添加标准功能
        </Button>
      </Title>
      <Table columns={columns} dataSource={standardFuncDataSource} pagination={false} />
      <Title text="自定义功能">
        <Button
          onClick={() => {
            setShowDefineModal(true)
          }}
        >
          添加自定义功能
        </Button>
      </Title>
      <Table columns={columns} dataSource={defineFuncDataSource} pagination={false} />
      <Modal
        title="添加标准功能"
        width={730}
        open={showStandardModal}
        onCancel={() => {
          setShowStandardModal(false)
        }}
        onOk={onAddStandardFuncFinsh}
        confirmLoading={dispatchAddStandardFunc.loading}
      >
        <Row gutter={28} style={{ margin: 'auto' }}>
          <Col span={12}>
            <h3 className={styles['list-title']}>选择功能</h3>
            <ul className={styles['all-list']}>
              {standardFuncList
                ?.filter((item) => {
                  return !selectedStandardFuncIds.includes(item.funcId)
                })
                ?.map((item) => (
                  <li
                    key={item.funcId}
                    className={styles.item}
                    onClick={() => {
                      setSelectedStandardFuncIds((ids) => [...ids, item.funcId])
                    }}
                  >
                    <div className={styles.name}>
                      {item.funcName}
                      <span className={styles.tip}>
                        {FuncTypes.find((o) => o.value === item.funcType)?.label}
                      </span>
                    </div>
                    <div className={styles.info}>
                      标识符：{item.funcSsid} 数据类型：
                      {DataTypes.find((o) => o.value === item.dataType)?.label}
                    </div>
                  </li>
                ))}
            </ul>
          </Col>
          <Col span={12}>
            <h3 className={styles['list-title']}>已选功能（{selectedStandardFuncIds.length}）</h3>
            <ul className={styles['selected-list']}>
              {standardFuncList
                ?.filter((item) => {
                  return selectedStandardFuncIds.includes(item.funcId)
                })
                ?.map((item) => (
                  <li key={item.funcId} className={styles.item}>
                    <div className={styles.name}>
                      {item.funcName}
                      <span className={styles.tip}>
                        {FuncTypes.find((o) => o.value === item.funcType)?.label}
                      </span>
                    </div>
                    <div className={styles.info}>
                      标识符：{item.funcSsid} 数据类型：
                      {DataTypes.find((o) => o.value === item.dataType)?.label}
                    </div>
                    <a
                      className={styles['close-icon']}
                      onClick={() => {
                        setSelectedStandardFuncIds((ids) => {
                          return ids.filter((o) => o !== item.funcId)
                        })
                      }}
                    >
                      <Icon name="close" />
                    </a>
                  </li>
                ))}
            </ul>
          </Col>
        </Row>
        <Loading show={fetchStandardFuncList.loading}/>
      </Modal>
      <Modal
        title={id ? '编辑功能' : '添加自定义功能'}
        open={showDefineModal}
        width={600}
        onCancel={() => {
          setShowDefineModal(false)
        }}
        onOk={() => {
          defineForm.submit()
        }}
        confirmLoading={dispatchAddDefineFunc.loading}
      >
        <Form
          form={defineForm}
          data={defineFuncFormData}
          width="100%"
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
          onFinish={onAddDefineFuncFinish}
        />
      </Modal>
    </div>
  )
}

export default FunctionDefine
