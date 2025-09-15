import { Divider } from 'antd'
import React, { useMemo, createContext, useState, useImperativeHandle } from 'react'
import EnergyLine from './line'
import dayjs, { Dayjs } from 'dayjs'
import styles from './edit.module.less'
import EditProperty from './edit-property'
import EditCalculate from './edit-calculate'
import { EnergyGraph } from '@/api/energy'
import { useLocation } from 'react-router-dom'

interface IProps {
  canEdit?: boolean
  setCanEdit?: (can: boolean) => void
}
export const DefaultValuesContext = createContext<IProps>({})
interface IP {
  subitemId?: string
  onUpdata: VoidFunction
  treeList: EnergyGraph.ResGraphModelTreeData[]
  queryDate: Dayjs | null
}
export interface EditRef {
  canEdit?: boolean
}
const editForm: React.ForwardRefRenderFunction<EditRef, IP> = (
  { subitemId, onUpdata, treeList, queryDate },
  ref,
) => {
  const location = useLocation()
  const subItemData = useMemo(() => {
    return treeList.find((v) => v.id === subitemId)
  }, [treeList, subitemId])

  const [canEdit, setCanEdit] = useState(false)

  useImperativeHandle(ref, () => ({
    canEdit,
  }))
  return (
    <DefaultValuesContext.Provider value={{ canEdit, setCanEdit }}>
      <div className={styles.container} id="edit-model">
        <EditProperty id={subitemId} onUpdata={onUpdata} />
        <Divider />
        <EditCalculate id={subitemId} onUpdata={onUpdata} treeList={treeList} />

        <Divider />
        {location.state.isPreview && (
          <>
            <div className={styles.box}>
              <div className={styles.header}>
                <div className={styles.title}>损耗信息</div>
              </div>
              <div>损耗周期:{dayjs(queryDate).format('YYYY年MM月DD日')}</div>
              <div>损耗比例:{subItemData?.lossRate}</div>
              <div>损耗量:{subItemData?.lossValue}</div>
            </div>
            <Divider />
            <div className={styles.box}>
              <div className={styles.header}>
                <div className={styles.title}>最近7天的用能数据</div>
              </div>
              <EnergyLine queryDate={queryDate} subItemId={subitemId} />
            </div>
          </>
        )}
      </div>
    </DefaultValuesContext.Provider>
  )
}
export default React.forwardRef(editForm)
