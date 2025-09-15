import React, { useState, useEffect, useCallback, useContext } from 'react'
import type { RadioChangeEvent } from 'antd'
import { Radio, InputNumber } from 'antd'
import GlobalContext from './GlobalContext'
// import type { CheckboxValueType } from 'antd/es/checkbox/Group'
import { useTranslation } from 'react-i18next'
const RadioGroup = Radio.Group
// const CheckboxGroup = Checkbox.Group

const radioStyle: React.CSSProperties = {
  marginBottom: 8,
  display: 'flex',
}
interface IP {
  value: string
  onChange: (v: string) => void
}
const YearPane: React.FC<IP> = (props) => {
  const { t } = useTranslation('components')
  const { language, minYear, maxYear } = useContext(GlobalContext)
  const { donTAssign, everyTime, aTob } = language

  // 初始年
  const startY = minYear || new Date().getFullYear()
  // 结束年
  const endY = maxYear || startY + 2
  const { value, onChange } = props
  const [currentRadio, setCurrentRadio] = useState(1)
  const [from, setFrom] = useState(startY)
  const [to, setTo] = useState(endY)
  const [offsetFrom, setOffsetFrom] = useState(startY)
  const [offset, setOffset] = useState(1)
  // const [selected, setSelected] = useState<string[]>([`${startY}`])

  const isFirstRender = React.useRef<boolean>()
  if (isFirstRender.current !== false) {
    isFirstRender.current = true
  }
  // console.log(value)
  useEffect(() => {
    console.log('year---', value)
    if (value === '*') {
      setCurrentRadio(1)
    } else if (value === '') {
      setCurrentRadio(2)
    } else if (value.indexOf('-') > -1) {
      setCurrentRadio(3)
      const [defaultFrom, defaultTo] = value.split('-')
      setFrom(parseInt(defaultFrom, 10))
      setTo(parseInt(defaultTo, 10))
    } else if (value.indexOf('/') > -1) {
      setCurrentRadio(4)
      const [defaultOffsetFrom, defaultOffset] = value.split('/')
      setOffsetFrom(parseInt(defaultOffsetFrom, 10))
      setOffset(parseInt(defaultOffset, 10))
    } else {
      setCurrentRadio(5)
      // setSelected(value ? value.split(',') : [`${startY}`])
    }
  }, [value])
  useEffect(() => {
    if (!isFirstRender.current) {
      switch (currentRadio) {
        case 1:
          onChange('*')
          break
        case 2:
          onChange('')
          break
        case 3:
          onChange(`${from}-${to}`)
          break
        case 4:
          onChange(`${offsetFrom}/${offset}`)
          break
        case 5:
          // onChange(selected.join(','))
          break
        default:
          break
      }
    }
  }, [currentRadio, from, to, offsetFrom, offset, onChange])
  const onChangeRadio = useCallback((e: RadioChangeEvent) => {
    setCurrentRadio(e.target.value)
  }, [])
  const onChangeFrom = useCallback(
    (v: number | null) => {
      setFrom(v || startY)
    },
    [startY],
  )
  const onChangeTo = useCallback(
    (v: number | null) => {
      setTo(v || endY)
    },
    [endY],
  )

  // const onChangeOffsetFrom = useCallback(
  //   (v: number | null) => {
  //     setOffsetFrom(v || startY)
  //   },
  //   [startY],
  // )

  // const onChangeOffset = useCallback((v: number | null) => {
  //   setOffset(v || 1)
  // }, [])

  useEffect(() => {
    isFirstRender.current = false
  }, [])
  const aTobA = (
    <InputNumber
      disabled={currentRadio !== 3}
      min={startY}
      max={endY}
      value={from}
      size="small"
      onChange={onChangeFrom}
      style={{
        width: 60,
      }}
    />
  )
  const aTobB = (
    <InputNumber
      disabled={currentRadio !== 3}
      min={startY}
      max={endY}
      value={to}
      size="small"
      onChange={onChangeTo}
      style={{
        width: 60,
      }}
    />
  )

  // const aStartTobA = (
  //   <InputNumber
  //     disabled={currentRadio !== 4}
  //     min={startY}
  //     max={endY}
  //     value={offsetFrom}
  //     size="small"
  //     onChange={onChangeOffsetFrom}
  //     style={{ width: 80 }}
  //   />
  // )
  // const aStartTobB = (
  //   <InputNumber
  //     disabled={currentRadio !== 4}
  //     min={1}
  //     max={10}
  //     value={offset}
  //     size="small"
  //     onChange={onChangeOffset}
  //     style={{ width: 80 }}
  //   />
  // )

  return (
    <RadioGroup name="radiogroup" value={currentRadio} onChange={onChangeRadio}>
      <Radio style={radioStyle} value={1}>
        {everyTime.year || t('$每年$')}
      </Radio>

      <Radio style={radioStyle} value={2}>
        {donTAssign || t('$不指定$')}
      </Radio>

      <Radio style={radioStyle} value={3}>
        {aTob.year ? (
          aTob.year(aTobA, aTobB)
        ) : (
          <>
            {t('$从$')}
            {aTobA}
            &nbsp;-&nbsp;
            {aTobB}
            {t('$年，每年执行一次$')}
          </>
        )}
      </Radio>

      {/* <Radio style={radioStyle} value={4}>
        {aStartTob.year ? (
          aStartTob.year(aStartTobA, aStartTobB)
        ) : (
          <>
            从&nbsp;
            {aStartTobA}
            &nbsp;年开始， 每&nbsp;
            {aStartTobB}
            &nbsp;年执行一次
          </>
        )}
       </Radio> */}

      {/* <Radio style={radioStyle} value={5}>
        {assign || '指定'}
        <br />
        <CheckboxGroup value={selected} onChange={onChangeSelected}>
          <Row> {checkList}</Row>
        </CheckboxGroup>
       </Radio> */}
    </RadioGroup>
  )
}
export default YearPane
