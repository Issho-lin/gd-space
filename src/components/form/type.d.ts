/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-12 10:42:25
 * @Description: 表单类型文件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import type { ColProps, FormInstance, TreeDataNode, RowProps, Form } from 'antd'
import type { FormItemProps, FormListProps } from 'antd/lib/form'

export type FormDataType = {
  key: React.Key
  field: string
  name: string
  label: string
  options?: { value: React.Key; label: string; disabled?: boolean; code?: React.Key }[]
  rules?: any[]
  style?: React.CSSProperties
  itemStyle?: React.CSSProperties
  itemColStyle?: React.CSSProperties
  textStyle?: React.CSSProperties
  treeData?: TreeDataNode[]
  checkable?: boolean
  props?: any
  isText?: boolean
  value?: string
  colSpan?: number
  copyable?: boolean
  labelCol?: { span: number }
  wrapperCol?: { span: number }
  initialValue?: any
}

export type FormLayoutType = {
  labelCol: ColProps
  wrapperCol: ColProps
}

export type FormPropsType = {
  data?: FormDataType[]
  layout?: FormLayoutType
  width?: number | string
  onFinish?: (values: any) => void
  onFinishFailed?: (values: any) => void
  onReset?: (e: any) => void
  children?: React.ReactNode
  layoutMode?: 'horizontal' | 'vertical' | 'inline'
  form?: FormInstance
  style?: React.CSSProperties
  row?: RowProps
  col?: ColProps
  className?: string
  onChange?: (...value: any) => void
  labelAlign?: 'left' | 'right'
  colon?: boolean
  checkInput?: boolean
  initialValues?: any
}

export type FormInstanceType = FormInstance

export type FormItemType = <Values = any>(
  props: FormItemProps<Values>,
) => React.ReactElement<any, string | React.JSXElementConstructor<any>>

export type FormType = React.FC<FormPropsType> & {
  Item: FormItemType
  List: React.FC<FormListProps>
  useForm: () => [FormInstance]
  useWatch: typeof Form.useWatch
}
