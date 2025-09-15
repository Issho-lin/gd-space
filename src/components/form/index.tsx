/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-28 10:35:44
 * @Description: 通用表单组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback } from 'react'
import {
  Form,
  Input,
  Select,
  Radio,
  Checkbox,
  DatePicker,
  TimePicker,
  TreeSelect,
  Row,
  Col,
  InputNumber,
} from 'antd'
import { Icon, TdWithCopy } from '@/components'
import styles from './index.module.less'
import type { FormType } from './type'
import { useTranslation } from 'react-i18next'

const _Form: FormType = ({
  data = [],
  layout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 18 },
  },
  width = 'auto',
  onFinish,
  onFinishFailed,
  onReset,
  children,
  layoutMode,
  form,
  style,
  row,
  col,
  className,
  onChange,
  labelAlign,
  colon,
  checkInput = false,
  initialValues,
}) => {
  const { t } = useTranslation('common')

  const Item = useCallback(
    ({ itemColStyle, ...props }) => {
      if (col) {
        const itemSpan = props.colSpan ? { span: props.colSpan } : {}
        return (
          <Col {...col} {...itemSpan} style={{ ...itemColStyle }}>
            <Form.Item {...props}>{props.children}</Form.Item>
          </Col>
        )
      }
      return <Form.Item {...props}>{props.children}</Form.Item>
    },
    [col],
  )

  const checkAndSetInputData = useCallback(
    (e, item) => {
      if (!checkInput) {
        return
      }
      form?.setFieldsValue({
        [item.name]: e.target.value?.replace(/[^\u4e00-\u9fa5^a-z^A-Z^0-9]/gi, '') || '',
      })
    },
    [checkInput, form],
  )

  const init = useCallback(() => {
    return data.map((item) => {
      const [field, type] = item.field.startsWith('INPUT') ? item.field.split('.') : [item.field]
      const itemProps = {
        // key: item.key,
        label: item.label,
        name: item.name,
        rules: item.isText ? [] : item.rules,
        colSpan: item.colSpan,
        labelCol: item.labelCol,
        wrapperCol: item.wrapperCol,
        style: item.itemStyle,
        initialValue: item.initialValue,
        itemColStyle: item.itemColStyle,
        colon,
      }

      let InputTextProps = {}
      let SelectTextProps = {}

      item.props = {
        onChange: (...e: any) => onChange?.(item.name, ...e),
        ...item.props,
      }

      if (item.isText) {
        InputTextProps = {
          style: {
            cursor: 'text',
            borderColor: 'transparent',
            // color: '#3B3939',
            backgroundColor: 'transparent',
            padding: 0,
          },
          disabled: true,
          addonAfter: '',
          placeholder: '',
          showCount: false,
          className: 'input_text',
        }
        SelectTextProps = {
          bordered: false,
          disabled: true,
          placeholder: '',
          className: 'select_text',
        }
      }

      switch (field) {
        case 'INPUT':
          const iconRender = (visible: boolean) =>
            !visible ? (
              <Icon name="hideEye" size={16} color="#f46143" />
            ) : (
              <Icon name="showEye" size={16} color="#f46143" />
            )
          const icon = type === 'PASSWORD' ? { iconRender } : {}
          const INPUT = type === 'PASSWORD' ? Input.Password : Input
          return (
            <Item key={item.key} {...itemProps}>
              <INPUT
                type={type?.toLowerCase()}
                placeholder={`${t('enter_tips')}${item.label}`}
                autoComplete="off"
                style={item.style}
                {...icon}
                {...item.props}
                {...InputTextProps}
                onBlur={(e) => checkAndSetInputData(e, item)}
              />
            </Item>
          )
        case 'INPUTNUMBER':
          return (
            <Item key={item.key} {...itemProps}>
              <InputNumber
                placeholder={`${t('enter_tips')}${item.label}`}
                style={{ width: '100%', ...item.props }}
                {...item.props}
              />
            </Item>
          )
        case 'TEXTAREA':
          return (
            <Item key={item.key} {...itemProps}>
              <Input.TextArea
                placeholder={`${t('enter_tips')}${item.label}`}
                style={item.style}
                {...item.props}
              />
            </Item>
          )
        case 'SELECT':
          return (
            <Item key={item.key} {...itemProps}>
              <Select
                placeholder={`${t('select_tips')}${item.label}`}
                {...item.props}
                {...SelectTextProps}
              >
                {item.options?.map((o) => (
                  <Select.Option
                    key={o.value}
                    value={o.value}
                    code={o.code}
                    disabled={o.disabled}
                    extra={o}
                  >
                    {o.label}
                  </Select.Option>
                ))}
              </Select>
            </Item>
          )
        case 'RADIO':
          return (
            <Item key={item.key} {...itemProps}>
              <Radio.Group {...item.props}>
                {item.options?.map((o) => (
                  <Radio key={o.value} value={o.value} disabled={o.disabled}>
                    {o.label}
                  </Radio>
                ))}
              </Radio.Group>
            </Item>
          )
        case 'CHECKBOX':
          return (
            <Item key={item.key} {...itemProps}>
              <Checkbox.Group options={item.options} {...item.props} />
            </Item>
          )
        case 'DATEPICKER':
          return (
            <Item key={item.key} {...itemProps}>
              <DatePicker
                format="YYYY/MM/DD"
                style={{ width: '100%', ...item.style }}
                {...item.props}
              />
            </Item>
          )
        case 'DATEPICKER.RANGE':
          return (
            <Item key={item.key} {...itemProps}>
              <DatePicker.RangePicker style={{ width: '100%', ...item.style }} {...item.props} />
            </Item>
          )
        case 'TIMEPICKER':
          return (
            <Item key={item.key} {...itemProps}>
              <TimePicker style={{ width: '100%', ...item.style }} {...item.props} />
            </Item>
          )
        case 'TIMEPICKER.RANGE':
          return (
            <Item key={item.key} {...itemProps}>
              <TimePicker.RangePicker style={{ width: '100%', ...item.style }} {...item.props} />
            </Item>
          )
        case 'TREESELECT':
          return (
            <Item key={item.key} {...itemProps}>
              <TreeSelect
                showSearch
                allowClear
                treeCheckable={item.checkable}
                dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
                treeData={item.treeData}
                popupMatchSelectWidth={false}
                placeholder={`${t('select_tips')}${item.label}`}
                treeNodeFilterProp="title"
                {...item.props}
              />
            </Item>
          )
        case 'TEXT':
          const value = form?.getFieldValue(item.name)
          return (
            <Item
              className={styles['form-text-item']}
              key={item.key}
              {...itemProps}
              {...item.props}
            >
              <div className={styles.ellipsis} style={{ ...item.style }}>
                {item.props?.prefix}
                {/* <span style={{ marginRight: 20 }}>
                  {value}
                </span> */}
                <TdWithCopy>
                  {/* <span style={item.style}>{value}</span> */}
                  {value || '--'}
                </TdWithCopy>
                {item.props?.suffix}
              </div>
            </Item>
          )
        default:
          break
      }
    })
  }, [Item, checkAndSetInputData, colon, data, form, onChange, t])

  return (
    <div style={{ width, ...style }} className={className}>
      <Form
        {...layout}
        layout={layoutMode}
        form={form}
        labelAlign={labelAlign}
        onFinish={onFinish}
        onReset={onReset}
        onFinishFailed={onFinishFailed}
        initialValues={initialValues}
      >
        {row ? <Row {...row}>{init()}</Row> : <>{init()}</>}
        {children}
      </Form>
    </div>
  )
}

_Form.List = Form.List
_Form.Item = Form.Item
_Form.useForm = Form.useForm
_Form.useWatch = Form.useWatch

export default _Form
