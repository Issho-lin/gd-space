import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input, Select } from 'antd'
import { Regs } from '@/utils/check'
import styles from './index.module.less'
import { PLAN_STATUS_OPTIONS } from '../const'
interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const Filter: React.FC<IP> = ({ form, onSearch }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form} className={styles.form}>
        <Form.Item
          name="planName"
          rules={[
            { max: 30, message: '不超过30个字符' },
            { pattern: Regs.cnEnNum, message: '支持中英文及数字' },
          ]}
        >
          <Input autoComplete="off" placeholder="请输入巡检计划名称" style={{ width: 190 }} />
        </Form.Item>
        <Form.Item name="planStatus">
          <Select
            placeholder="请选择巡检计划状态"
            style={{ width: 190 }}
            options={PLAN_STATUS_OPTIONS}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default Filter
