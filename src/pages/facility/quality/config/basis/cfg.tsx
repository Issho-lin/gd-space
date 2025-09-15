import { Button, FuncButton, Form } from '@/components'
import { Radio, Row } from 'antd'
import styles from './cfg.module.less'
import { useCallback, useEffect, useState } from 'react'
import { useApi } from '@/hooks'
import type { QualityConfig } from '@/api/facility'
const Cfg: React.FC = () => {
  const {
    QualityCfg: { useQualityCfgBaseApi },
  } = useApi('Facility')
  const { config, fetchConfigApi, fetchEditConfigApi } = useQualityCfgBaseApi()
  const [initValues, setInitValues] = useState<QualityConfig.ResConfig>({
    bonusPointsLimit: 1,
    deductPointsLimit: 2,
  })
  const [editForm] = Form.useForm()
  const [isEdit, setIsEdit] = useState<boolean>(false)

  const onFormFinish = useCallback(() => {
    const params = editForm.getFieldsValue()
    fetchEditConfigApi.run(
      {
        id: config?.id,
        deductPointsLimit: params?.deductPointsLimit,
        bonusPointsLimit: params?.bonusPointsLimit,
      },
      () => {
        fetchConfigApi()
        setIsEdit(false)
      },
    )
  }, [fetchEditConfigApi, editForm, config, fetchConfigApi])
  const onSave = useCallback(() => {
    onFormFinish()
  }, [onFormFinish])
  const onCancel = useCallback(() => {
    setInitValues({
      bonusPointsLimit: config?.bonusPointsLimit,
      deductPointsLimit: config?.deductPointsLimit,
    })
    setIsEdit(false)
  }, [config])
  useEffect(() => {
    fetchConfigApi()
  }, [fetchConfigApi])
  useEffect(() => {
    editForm.setFieldsValue({
      bonusPointsLimit: config?.bonusPointsLimit,
      deductPointsLimit: config?.deductPointsLimit,
    })
    setInitValues({
      bonusPointsLimit: config?.bonusPointsLimit,
      deductPointsLimit: config?.deductPointsLimit,
    })
  }, [config, editForm])
  return (
    <div className={styles.basicMange}>
      <div className={styles.oparate}>
        {!isEdit && (
          <FuncButton
            code={['edit']}
            onClick={() => {
              setIsEdit(true)
            }}
          />
        )}
        {isEdit && (
          <FuncButton
            code={['save', 'abrogate']}
            render={{
              save: (
                <Button type="primary" onClick={onSave} icon="save" loading={fetchEditConfigApi.loading}>
                  保存
                </Button>
              ),
              abrogate: (
                <Button type="primary" onClick={onCancel} icon="save">
                  取消
                </Button>
              ),
            }}
          />
        )}
      </div>
      <Form form={editForm} onFinish={onFormFinish}>
        <Form.Item label="扣分上限" name="deductPointsLimit" required>
          <Row justify="start">
            <Radio.Group
              disabled={!isEdit}
              value={initValues.deductPointsLimit}
              onChange={(e) => setInitValues((p) => ({ ...p, deductPointsLimit: e.target.value }))}
            >
              <Radio value={1}>无上限</Radio>
              <Radio value={2}>指标分值</Radio>
            </Radio.Group>
            <p>说明：无上限指加分可超出定义的指标分值,指标分值指每个指标最大可加分值</p>
          </Row>
        </Form.Item>
        <Form.Item label="加分上限" name="bonusPointsLimit" required>
          <Row justify="start">
            <Radio.Group
              disabled={!isEdit}
              value={initValues.bonusPointsLimit}
              onChange={(e) => setInitValues((p) => ({ ...p, bonusPointsLimit: e.target.value }))}
            >
              <Radio value={1}>无上限</Radio>
              <Radio value={2}>指标分值</Radio>
            </Radio.Group>
            <p>说明：无上限指加分可超出定义的指标分值,指标分值指每个指标最大可加分值</p>
          </Row>
        </Form.Item>
      </Form>
    </div>
  )
}
export default Cfg
