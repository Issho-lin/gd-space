/*
 * @Author: linqibin
 * @Date: 2024-05-09 11:18:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-18 09:17:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { SelectWithCache } from '@components'
import { useProjectStore } from '@store/projects'
import { Divider, Row } from 'antd'
import { useTranslation } from 'react-i18next'

interface IProps {
  value?: number
  onChange: (v: number, name: string) => void
  divider?: boolean
  style?: React.CSSProperties
  extra?: React.ReactNode
}

const ProjectSelect: React.FC<IProps> = ({ value, onChange, divider = true, style, extra }) => {
  const { t } = useTranslation('energy')

  const projectOptions = useProjectStore((state) => state.projectList)

  return (
    <>
      <Row justify="space-between">
        <SelectWithCache
          options={projectOptions}
          placeholder={t('common.project_tips')}
          style={{ width: 240, ...style }}
          value={value}
          cacheKey="selectedCache-dispatch"
          onChange={(v, opt) => {
            // @ts-ignore
            onChange?.(v, opt?.label ?? opt?.children)
          }}
          initValue={true}
        />
        {extra}
      </Row>
      {divider && <Divider style={{ marginBottom: 0 }} />}
    </>
  )
}
export default ProjectSelect
