/*
 * @Author: linqibin
 * @Date: 2022-01-13 15:11:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-23 16:27:31
 * @Description: 菜单管理-新增编辑表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Form, Modal, Query } from '@/components'
import { Card, Checkbox, Col, Divider, Radio, Row } from 'antd'
import { WidgetsOpt as ButtonSource } from '@/constans/widgets'
import { _formData, PLATFORM } from './const'
import styles from './form.module.less'
import type { FormDataType, FormInstanceType } from '@/components/form/type'

const OperateForm: React.FC<{
  menuTree: any
  form: FormInstanceType
  onFinish: (values: any) => void
  onCancel?: () => void
  visible: boolean
  title?: string
  hasChildren?: boolean
  confirmLoading: boolean
  platform?: number
}> = ({
  menuTree,
  form,
  onFinish,
  onCancel,
  visible,
  title,
  hasChildren,
  confirmLoading,
  platform,
}) => {
  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)
  const [parentId, setParentId] = useState<string>()

  const formData: FormDataType[] = useMemo(() => {
    return [
      {
        key: '1',
        field: 'TREESELECT',
        name: 'parentId',
        label: '上级菜单',
        treeData: menuTree,
        props: {
          treeDefaultExpandedKeys: [parentId],
        },
      },
      ..._formData,
    ]
  }, [menuTree, parentId])

  const buttonValues = useMemo(() => {
    return ButtonSource.map((item) => item.value)
  }, [])

  const source = useMemo(() => {
    return ButtonSource.map((item, index) => ({
      resCode: item.value,
      resName: item.label,
      sort: index + 1,
    }))
  }, [])

  const onChange = useCallback(
    (list) => {
      setIndeterminate(!!list.length && list.length < buttonValues.length)
      setCheckAll(list.length === buttonValues.length)
    },
    [buttonValues.length],
  )

  const onCheckAllChange = useCallback(
    ({ target }) => {
      const { checked } = target
      form.setFieldsValue({
        operate: checked ? buttonValues : undefined,
      })
      setIndeterminate(false)
      setCheckAll(checked)
    },
    [buttonValues, form],
  )

  const handleFinish = useCallback(
    (values) => {
      const { operate } = values
      const submitOperate = operate?.map((op: string) => {
        return source.find((s) => s.resCode === op)
      })
      onFinish?.({
        ...values,
        operate: submitOperate,
      })
    },
    [onFinish, source],
  )

  useEffect(() => {
    if (!visible) {
      setCheckAll(false)
      setIndeterminate(false)
    }
  }, [visible])

  useEffect(() => {
    if (visible) {
      const values = form.getFieldValue('operate')
      const _parentId = form.getFieldValue('parentId')
      setParentId(_parentId)
      if (!values) {
        return
      }
      setIndeterminate(!!values.length && values.length < buttonValues.length)
      setCheckAll(values.length === buttonValues.length)
    }
  }, [buttonValues.length, form, visible])

  const [searchKey, setSearchKey] = useState<string>()

  const showButtonSource = useMemo(() => {
    // if (!searchKey) {
    //   return ButtonSource
    // }
    // return ButtonSource.filter((item) => item.label.includes(searchKey))
    return ButtonSource.map((item) => ({
      ...item,
      visible: !searchKey || item.label.includes(searchKey),
    }))
  }, [searchKey])

  return (
    <Modal
      open={visible}
      title={title}
      onCancel={onCancel}
      onOk={() => form.submit()}
      width={760}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        data={formData}
        width="100%"
        row={{ gutter: 0 }}
        col={{ span: 12 }}
        form={form}
        onFinish={handleFinish}
        layout={{ labelCol: { span: 8 }, wrapperCol: { span: 14 } }}
        className={styles['menu-modal-form']}
      >
        {!hasChildren && platform === PLATFORM.WEB && (
          <>
            <Divider />
            <Form.Item
              label="选择按钮"
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 19 }}
              style={{
                // paddingLeft: 15,
                // display: 'flex',
                alignItems: 'baseline',
              }}
            >
              <Card
                title={
                  <Row justify="space-between">
                    <Checkbox
                      indeterminate={indeterminate}
                      checked={checkAll}
                      onChange={onCheckAllChange}
                    >
                      全部
                    </Checkbox>
                    <Query
                      placeholder="输入关键字搜索"
                      value={searchKey}
                      onChange={setSearchKey as any}
                      style={{ width: 200 }}
                    />
                  </Row>
                }
                bodyStyle={{ height: 300, overflow: 'auto' }}
              >
                <Form.Item name="operate">
                  <Checkbox.Group onChange={onChange} style={{ width: '100%' }}>
                    <Row>
                      {showButtonSource.map((item) => (
                        <Col
                          key={item.value}
                          span={6}
                          style={{ display: item.visible ? 'block' : 'none' }}
                        >
                          <Checkbox value={item.value}>{item.label}</Checkbox>
                        </Col>
                      ))}
                    </Row>
                  </Checkbox.Group>
                </Form.Item>
              </Card>
            </Form.Item>
            {/* <Divider />
            <Form.Item
              label="选择页签"
              name="tab"
              labelCol={{ span: 3 }}
              wrapperCol={{ span: 20 }}
              style={{
                paddingLeft: 15,
                display: 'flex',
                alignItems: 'baseline',
              }}
            >
              <span style={{ color: '#CDCBCB' }}>暂无数据</span>
            </Form.Item> */}
          </>
        )}
        {platform !== PLATFORM.WEB && (
          <Form.Item
            label="是否需要授权"
            name="isAuth"
            rules={[{ required: true }]}
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 20 }}
          >
            <Radio.Group>
              <Radio value={1}>是</Radio>
              <Radio value={0}>否</Radio>
            </Radio.Group>
          </Form.Item>
        )}
      </Form>
    </Modal>
  )
}
export default OperateForm
