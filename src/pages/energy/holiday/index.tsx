/*
 * @Author: linqibin
 * @Date: 2024-04-29 14:31:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 17:32:54
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import DefineCalendar from './Calendar'
import { Button, FuncButton, NewTitle } from '@components'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Log from './log'
import dayjs from 'dayjs'
import { useApi } from '@hooks'
import { useWidgetStore } from '@store/widget'
import { useUserStore } from '@store/user'

const HolidaySetting: React.FC = () => {
  const { useHolidayApi } = useApi('EnergyHoliday')
  const {
    getHoliday,
    holidayMap,
    saveHoliday,
    saveLoading,
    setHolidaySync,
    setSyncLoading,
    getHolidayIsSync,
    syncInfo,
  } = useHolidayApi()

  const [year, setYear] = useState(dayjs().get('y'))

  useEffect(() => {
    getHoliday({ date: `${year}` })
  }, [getHoliday, year])

  useEffect(() => {
    getHolidayIsSync()
  }, [getHolidayIsSync])

  const [isEdit, setIsEdit] = useState(false)

  const onEdit = () => {
    setIsEdit(true)
  }

  const [showLog, setShowLog] = useState(false)

  const onLog = (type: string) => {
    if (type === 'log') {
      setShowLog(true)
    }
  }

  const [dataMap, setDataMap] = useState<typeof holidayMap>(new Map())

  useEffect(() => {
    setDataMap(holidayMap)
  }, [holidayMap])

  const onChangeHoliday = useCallback((key, value) => {
    console.log(key, value)
    setDataMap((map) => {
      const pre = map?.get(key)
      if (pre) {
        pre.dateType = value
        map?.set(key, { ...pre })
      } else {
        map?.set(key, { calendarTime: key, dateType: value })
      }
      console.log(map)
      return new Map(map)
    })
  }, [])

  const params = useMemo(() => {
    if (!dataMap) {
      return []
    }
    return [...dataMap.values()]
  }, [dataMap])

  const onSave = () => {
    console.log(params)
    saveHoliday(params, () => {
      setIsEdit(false)
    })
  }

  const onSync = (v) => {
    setHolidaySync({ isSync: +v }, getHolidayIsSync)
  }

  const widgets = useWidgetStore((state) => state.widgets)
  const userType = useUserStore((state) => state.userType)

  const disabledSync = useMemo(() => {
    return +userType !== 0 && !widgets.some((item) => item.resCode === 'edit')
  }, [userType, widgets])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['log', 'edit']}
            onClick={onLog}
            render={{
              edit: (
                <>
                  {isEdit ? (
                    <Button type="primary" icon="save" loading={saveLoading} onClick={onSave}>
                      保存
                    </Button>
                  ) : (
                    <Button type="primary" icon="edit" onClick={onEdit}>
                      编辑
                    </Button>
                  )}
                </>
              ),
            }}
          />
        }
      />
      <DefineCalendar
        isEdit={isEdit}
        year={year}
        onChangeYear={setYear}
        holidayMap={dataMap}
        onChange={onChangeHoliday}
        onSync={onSync}
        isSync={!!syncInfo?.isSync}
        syncLoading={setSyncLoading}
        disabledSync={disabledSync}
      />
      <Log visible={showLog} onClose={() => setShowLog(false)} businessId={syncInfo?.tenantId} />
    </Main>
  )
}
export default HolidaySetting
