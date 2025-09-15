import { Switch } from 'antd'
import { fieldMap } from '@/constans/enery'
import { EnergyCfg } from '@/api/energy'

export function useFormColumn({
  onChangeStatus,
  onChangeRequired,
}: {
  onChangeStatus: (record: any, checked: boolean) => void
  onChangeRequired: (record: any, checked: boolean) => void
}) {
  return [
    {
      key: 'fieldVO',
      title: '字段名称',
      render: (v: EnergyCfg.ResEnergyFieldList) => v.fieldName,
    },
    {
      key: 'fieldVO',
      title: '字段类型',
      render: (v: EnergyCfg.ResEnergyFieldList) => fieldMap.get(v.fieldType),
    },
    {
      key: 'status',
      title: '启用状态',
      render: (v: number, r: EnergyCfg.ResEnergyFormList) => {
        return (
          <Switch
            className="action-switch"
            checkedChildren="启用"
            unCheckedChildren="禁用"
            checked={!v}
            onChange={(b) => onChangeStatus(r, b)}
          />
        )
      },
    },
    {
      key: 'required',
      title: '是否必填',
      render: (v: number, r: EnergyCfg.ResEnergyFormList) => {
        return (
          <Switch
            className="action-switch"
            checkedChildren="必填"
            unCheckedChildren="非必填"
            checked={!v}
            onChange={(b) => onChangeRequired(r, b)}
          />
        )
      },
    },
  ]
}
