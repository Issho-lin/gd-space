import React, { useState, useMemo, useEffect, useCallback, useContext } from 'react'
import type { RadioChangeEvent } from 'antd'
import { Radio, Checkbox, Row, Col, InputNumber } from 'antd'
import GlobalContext from './GlobalContext'
import type { CheckboxValueType } from 'antd/es/checkbox/Group'
import { useTranslation } from 'react-i18next'
const RadioGroup = Radio.Group
const CheckboxGroup = Checkbox.Group
const radioStyle: React.CSSProperties = {
  marginBottom: 8,
  display: 'flex',
}
interface IP {
  value: string
  onChange: (v: string) => void
}
const MonthPane: React.FC<IP> = (props) => {
  const { t } = useTranslation('components')
  const { language } = useContext(GlobalContext)
  const { assign, everyTime, aTob, aStartTob } = language
  const { value, onChange } = props
  const [currentRadio, setCurrentRadio] = useState(1)
  const [from, setFrom] = useState(1)
  const [to, setTo] = useState(10)
  const [offsetFrom, setOffsetFrom] = useState(1)
  const [offset, setOffset] = useState(1)
  const [selected, setSelected] = useState(['1'])
  const isFirstRender = React.useRef<boolean>()
  if (isFirstRender.current !== false) {
    isFirstRender.current = true
  }
  useEffect(() => {
    if (value === '*') {
      setCurrentRadio(1)
    } else if (value.indexOf('-') > -1) {
      setCurrentRadio(2)
      const [defaultFrom, defaultTo] = value.split('-')
      setFrom(parseInt(defaultFrom, 10))
      setTo(parseInt(defaultTo, 10))
    } else if (value.indexOf('/') > -1) {
      setCurrentRadio(3)
      const [defaultOffsetFrom, defaultOffset] = value.split('/')
      setOffsetFrom(parseInt(defaultOffsetFrom, 10))
      setOffset(parseInt(defaultOffset, 10))
    } else {
      setCurrentRadio(4)
      setSelected(value ? value.split(',') : ['1'])
    }
  }, [value])
  useEffect(() => {
    if (!isFirstRender.current) {
      switch (currentRadio) {
        case 1:
          onChange('*')
          break
        case 2:
          onChange(`${from}-${to}`)
          break
        case 3:
          onChange(`${offsetFrom}/${offset}`)
          break
        case 4:
          onChange(selected.join(','))
          break
        default:
          break
      }
    }
  }, [currentRadio, from, to, offsetFrom, offset, selected, onChange])
  const onChangeRadio = useCallback((e: RadioChangeEvent) => {
    setCurrentRadio(e.target.value)
  }, [])
  const onChangeFrom = useCallback((v: number | null) => {
    setFrom(v || 1)
  }, [])
  const onChangeTo = useCallback((v: number | null) => {
    setTo(v || 1)
  }, [])
  const onChangeOffsetFrom = useCallback((v: number | null) => {
    setOffsetFrom(v || 1)
  }, [])
  const onChangeOffset = useCallback((v: number | null) => {
    setOffset(v || 1)
  }, [])
  const onChangeSelected = useCallback((v: CheckboxValueType[]) => {
    setSelected(v.length !== 0 ? (v as string[]) : ['1'])
  }, [])
  const checkList = useMemo(() => {
    const disabled = currentRadio !== 4
    const checks: any[] = []
    for (let i = 1; i < 13; i++) {
      checks.push(
        <Col key={i} span={4}>
          <Checkbox disabled={disabled} value={i.toString()}>
            {i}
          </Checkbox>
        </Col>,
      )
    }
    return checks
  }, [currentRadio])
  useEffect(() => {
    isFirstRender.current = false
  }, [])
  const aTobA = (
    <InputNumber
      disabled={currentRadio !== 2}
      min={1}
      max={12}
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
      disabled={currentRadio !== 2}
      min={1}
      max={12}
      value={to}
      size="small"
      onChange={onChangeTo}
      style={{
        width: 60,
      }}
    />
  )
  const aStartTobA = (
    <InputNumber
      disabled={currentRadio !== 3}
      min={1}
      max={12}
      value={offsetFrom}
      size="small"
      onChange={onChangeOffsetFrom}
      style={{
        width: 60,
      }}
    />
  )
  const aStartTobB = (
    <InputNumber
      disabled={currentRadio !== 3}
      min={1}
      max={12}
      value={offset}
      size="small"
      onChange={onChangeOffset}
      style={{
        width: 60,
      }}
    />
  )
  return (
    <>
      <RadioGroup name="radiogroup" value={currentRadio} onChange={onChangeRadio}>
        <Radio style={radioStyle} value={1}>
          {everyTime.month || t('$每一月$')}
        </Radio>

        <Radio style={radioStyle} value={2}>
          {aTob.month ? (
            aTob.month(aTobA, aTobB)
          ) : (
            <>
              {t('$从$')}
              {aTobA}
              &nbsp;-&nbsp;
              {aTobB}
              {t('$月，每月执行一次$')}
            </>
          )}
        </Radio>

        <Radio style={radioStyle} value={3}>
          {aStartTob.month ? (
            aStartTob.month(aStartTobA, aStartTobB)
          ) : (
            <>
              {t('$从$')}
              {aStartTobA}
              {t('$月开始， 每$')}
              {aStartTobB}
              {t('$月执行一次$')}
            </>
          )}
        </Radio>
        <Radio style={radioStyle} value={4}>
          {assign || t('$指定$')}
        </Radio>
      </RadioGroup>
      <Row>
        <CheckboxGroup value={selected} onChange={onChangeSelected}>
          <Row>{checkList}</Row>
        </CheckboxGroup>
      </Row>
    </>
  )
}
export default MonthPane
