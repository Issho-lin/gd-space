import { EnergyCfg } from '@/api/energy'
import { AreaTreeType } from '@/hooks/useApi/integration/common'
import { Regs } from '@/utils/check'
import { Form, UploadFile } from '@components'
import { useApi } from '@hooks'
import { Cascader, DatePicker, FormInstance, Input, Select } from 'antd'
import { useCallback, useEffect, useState } from 'react'
interface IP {
  form: FormInstance
  onSubmit: (values: any) => void
  treeData: EnergyCfg.ResEnergyItem[]
  initTypeid?: number
  onChangeTypeId: (id?: number) => void
  proBuildTree: AreaTreeType[]
}
const EditProperty: React.FC<IP> = ({
  form,
  onSubmit,
  treeData,
  initTypeid,
  onChangeTypeId,
  proBuildTree,
}) => {
  const { useEnergyFormCfgApi } = useApi('EnergyCfg')

  const { list, queryEnergyListApi } = useEnergyFormCfgApi()

  const [subItemTypeId, setSubItemTypeId] = useState<number>()
  const onChange = useCallback(
    (v, options: EnergyCfg.ResEnergyItem[]) => {
      const target = (options ?? []).pop()
      setSubItemTypeId(target?.id)
      onChangeTypeId(target?.id)
    },
    [onChangeTypeId],
  )

  const fetchList = useCallback(() => {
    if (!subItemTypeId) return
    queryEnergyListApi.run({ subItemTypeId })
  }, [queryEnergyListApi.run, subItemTypeId])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    setSubItemTypeId(initTypeid)
  }, [initTypeid])

  return (
    <Form
      form={form}
      onFinish={onSubmit}
      layoutMode="vertical"
      layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
    >
      <Form.Item name="parentName" label="上级分项">
        <Input disabled autoComplete="off" placeholder="请输入上级分项" />
      </Form.Item>
      <Form.Item
        name="subItemName"
        label="分项名称"
        rules={[
          { required: true, message: '必填项' },
          { pattern: Regs.cnEn_Num, message: '仅限中英文及数字下划线' },
          { max: 20, message: '最长20个字符' },
        ]}
      >
        <Input autoComplete="off" placeholder="请输入上级分项" />
      </Form.Item>
      <Form.Item
        name="subTypeCode"
        label="分项类型"
        rules={[{ required: true, message: '必填项' }]}
      >
        <Cascader
          fieldNames={{ value: 'subItemTypeCode', label: 'subItemTypeName' }}
          options={treeData}
          placeholder="请选择分项类型"
          expandTrigger="hover"
          maxTagCount="responsive"
          changeOnSelect
          onChange={onChange}
          showCheckedStrategy={Cascader.SHOW_PARENT}
        />
      </Form.Item>
      {list
        .filter((v) => v.status === 0)
        .map((item, idx) => {
          const fieldType = item.fieldVO.fieldType
          const required = !item.required
          const name = item.fieldVO.fieldCode
          const label = item.fieldVO.fieldName
          const suffix = item.fieldVO.unit
          if (fieldType === 0) {
            return (
              <Form.Item
                key={idx}
                name={name}
                label={label}
                rules={[
                  { required, message: '必填项' },
                  { max: 20, message: '限制20个字符以内' },
                ]}
              >
                <Input autoComplete="off" placeholder={`请输入${label}`} suffix={suffix} />
              </Form.Item>
            )
          }
          if (fieldType === 2) {
            return (
              <Form.Item
                key={idx}
                name={name}
                label={label}
                rules={[{ required, message: '必填项' }]}
              >
                <UploadFile
                  maxCount={1}
                  uploadUrl={'/platform/energy/template/upload'}
                  withName={true}
                  mintype={['jpg', 'png', 'pdf', 'doc', 'docx']}
                />
              </Form.Item>
            )
          }
          if (fieldType === 1) {
            return (
              <Form.Item
                name={name}
                label={label}
                key={idx}
                rules={[
                  { required, message: '必填项' },
                  { pattern: Regs.number, message: '仅限输入数字' },
                  { max: 20, message: '限制20个字符以内' },
                ]}
              >
                <Input autoComplete="off" placeholder={`请输入${label}`} suffix={suffix} />
              </Form.Item>
            )
          }
          if (fieldType === 3) {
            return (
              <Form.Item
                key={idx}
                name={name}
                label={label}
                rules={[{ required, message: '必填项' }]}
              >
                <DatePicker showTime={true} style={{ width: '100%' }} />
              </Form.Item>
            )
          }
          if (fieldType === 4 || fieldType === 5) {
            const mode = item.fieldVO.fieldType === 5 ? 'multiple' : undefined
            return (
              <Form.Item
                key={idx}
                name={name}
                label={label}
                rules={[{ required, message: '必填项' }]}
              >
                <Select
                  mode={mode}
                  allowClear
                  style={{ width: '100%' }}
                  placeholder={`请选择${label}`}
                >
                  {item.fieldVO.options?.map((opts, idx) => (
                    <Select.Option value={opts.optionVal} key={idx}>
                      {opts.optionName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            )
          }
          if (fieldType === 6) {
            return (
              <Form.Item
                key={idx}
                name={name}
                label={label}
                rules={[{ required, message: '必填项' }]}
              >
                <Cascader
                  fieldNames={{ label: 'title', value: 'key' }}
                  showCheckedStrategy={Cascader.SHOW_PARENT}
                  options={proBuildTree}
                  placeholder="请选择"
                  expandTrigger="hover"
                  maxTagCount="responsive"
                  changeOnSelect
                />
              </Form.Item>
            )
          }
        })}
    </Form>
  )
}
export default EditProperty
