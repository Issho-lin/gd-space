import { Form, Select } from '@/components'
import type { FormInstance } from 'antd'
import type { Services } from '@/api/operate/scene'
import React, { useMemo, useState } from 'react'
import SpecsForm from './specs'
import { SpecsListMap } from './const'

interface IP {
  data: Services[]
  form: FormInstance
  onFinish?: (value: any) => void
}

const ServicesForm: React.FC<IP> = ({ data, form, onFinish }) => {
  // 事件标识符
  const [identifier, setIdentifier] = useState('')
  // 事件名选项
  const serviceNameOpt = useMemo(() => {
    return data.map((item) => ({
      value: item.identifier,
      label: item.serviceName,
      extra: item,
    }))
  }, [data])
  // 选择名称
  const onChangeName = (_v: string, { extra }: any) => {
    if (!extra) {
      return
    }
    setIdentifier(extra.identifier)
    // 重置其他选择器
    form.setFieldsValue({
      serviceInputKey: undefined,
      serviceInputValue: undefined,
      serviceOutputKey: undefined,
      serviceOutputValue: undefined,
    })
  }
  // 输入参数key选项
  const serviceInputKeyOpt = useMemo(() => {
    return (
      data
        .find((item) => item.identifier === identifier)
        ?.inputParams?.map((item) => ({
          value: item.identifier,
          label: item.name,
          extra: item,
        })) ?? []
    )
  }, [data, identifier])
  //   输入参数key
  // const [inputKey, setInputKey] = useState('')
  // //   输入参数类型
  // const [inputType, setInputType] = useState('')
  // // 输入参数dataSpecs
  // const [inputDataSpecs, setInputDataSpecs] = useState<DataSpecs>()
  // //   选择输入参数key
  // const onChangeInputKey = (v: string, { extra }: any) => {
  //   if (!extra) {
  //     return
  //   }
  //   setInputKey(extra.identifier)
  //   setInputType(extra.dataType)
  //   setInputDataSpecs(extra.dataSpecs)
  //   // 重置
  //   form.setFieldsValue({
  //     serviceInputValue: undefined,
  //   })
  // }
  //   输入参数value选项
  // const serviceInputValueOpt = useMemo(() => {
  //   return (
  //     serviceInputKeyOpt
  //       .find((item) => item.value === inputKey)
  //       ?.extra?.dataSpecsList?.map((item) => ({
  //         value: item.value,
  //         label: item.name,
  //         extra: item,
  //       })) ?? []
  //   )
  // }, [inputKey, serviceInputKeyOpt])
  // //   输出参数key选项
  // const serviceOutputKeyOpt = useMemo(() => {
  //   return (
  //     data
  //       .find((item) => item.identifier === identifier)
  //       ?.outputParams?.map((item) => ({
  //         value: item.identifier,
  //         label: item.name,
  //         extra: item,
  //       })) ?? []
  //   )
  // }, [data, identifier])
  // // 输出参数key
  // const [outputKey, setOutputKey] = useState('')
  // // 输出参数类型
  // const [outputType, setOutputType] = useState('')
  // // 输出参数dataSpecs
  // const [outputDataSpecs, setOutputDataSpecs] = useState<DataSpecs>()
  // // 选择输出参数key
  // const onChangeOutputKey = (v: string, { extra }: any) => {
  //   if (!extra) {
  //     return
  //   }
  //   setOutputKey(extra.identifier)
  //   setOutputType(extra.dataType)
  //   setOutputDataSpecs(extra.dataSpecs)
  //   // 重置
  //   form.setFieldsValue({
  //     serviceOutputValue: undefined,
  //   })
  // }
  // //  输出参数value选项
  // const serviceOutputValueOpt = useMemo(() => {
  //   return (
  //     serviceOutputKeyOpt
  //       .find((item) => item.value === outputKey)
  //       ?.extra?.dataSpecsList?.map((item) => ({
  //         value: item.value,
  //         label: item.name,
  //         extra: item,
  //       })) ?? []
  //   )
  // }, [outputKey, serviceOutputKeyOpt])

  // 提交
  const onSubmit = (value: any) => {
    try {
      const serviceName = serviceNameOpt.find((item) => item.value === value.serviceCode)?.label
      const inputParamKeys = serviceInputKeyOpt.map((item) => item.value)
      const serviceInputParam = {}
      inputParamKeys.forEach((key) => (serviceInputParam[key] = value[key] ?? ''))
      onFinish?.({
        serviceName,
        serviceCode: value.serviceCode,
        serviceInputParam: JSON.stringify(serviceInputParam),
      })
    } catch (error) {}
  }

  const validator = (_rules: any, values: any) => {
    if (values === undefined) {
      return Promise.reject(new Error(' '))
    }
    return Promise.resolve()
  }

  return (
    <Form form={form} onFinish={onSubmit}>
      <Form.Item name="serviceCode" rules={[{ validator }]}>
        <Select
          placeholder="服务名称"
          options={serviceNameOpt}
          style={{ width: 320 }}
          onChange={onChangeName}
        />
      </Form.Item>
      {serviceInputKeyOpt.map((item) => (
        <React.Fragment key={item.value}>
          {SpecsListMap.has(item.extra.dataType) ? (
            <Form.Item name={item.value} label={item.label}>
              <Select
                placeholder="输入参数value"
                options={
                  item.extra.dataSpecsList?.map((l) => ({ value: l.value, label: l.name })) ?? []
                }
                style={{ width: 240 }}
              />
            </Form.Item>
          ) : (
            <SpecsForm
              name={item.value}
              label={item.label}
              dataSpecs={item.extra.dataSpecs}
              width={240}
              required={false}
            />
          )}
        </React.Fragment>
      ))}
    </Form>
  )
}
export default ServicesForm
