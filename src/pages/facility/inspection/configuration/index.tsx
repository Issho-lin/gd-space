/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 17:25:50
 * @Description: 巡检基础配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Tabs } from 'antd'
import { createContext, useEffect, useState } from 'react'
import ItemType from './itemType'
import CloseType from './closeType'
import Handler from './handler'
import styles from './index.module.less'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

interface IProps {
  projectOptions?: OptionsType[]
}

export const DefaultValuesContext = createContext<IProps>({})
const Configuration: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const [active, setActive] = useState('inspection')
  const items = [
    {
      key: 'inspection',
      label: '巡检项类型',
      children: <ItemType />,
    },
    {
      key: 'close',
      label: '关闭类型',
      children: <CloseType />,
    },
    {
      key: 'handler',
      label: '流程处理人',
      children: <Handler />,
    },
  ]
  return (
    <Main>
      <DefaultValuesContext.Provider value={{ projectOptions }}>
        <Tabs className={styles.tabs} activeKey={active} onChange={setActive}>
          {items.map((item) => (
            <Tabs.TabPane key={item.key} tab={item.label}>
              {active === item.key && item.children}
            </Tabs.TabPane>
          ))}
        </Tabs>
      </DefaultValuesContext.Provider>
    </Main>
  )
}

export default Configuration
