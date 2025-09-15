/*
 * @Author: liuyue
 * @Date: 2022-05-27 09:20:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:35:00
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { message } from 'antd'
import styles from './weather.vw.module.less'
import cx from 'classnames'
import { Svg } from '@/components'

const sunny = ['晴']
const cloudy = ['多云', '阴']
const rain = [
  '阵雨',
  '小雨',
  '中雨',
  '大雨',
  '暴雨',
  '大暴雨',
  '特大暴雨',
  '冻雨',
  '小雨-中雨',
  '中雨-大雨',
  '大雨-暴雨',
  '大暴雨-特大暴雨',
]
const thunderShower = ['雷阵雨', '雷阵雨并伴有冰雹']
const sleet = ['雨夹雪']
const snow = ['阵雪', '小雪', '中雪', '大雪', '暴雪', '小雪-中雪', '中雪-大雪', '大雪-暴雪']
const fog = ['雾', '轻雾']
const flyAsh = ['沙尘暴', '浮尘', '扬沙', '强沙尘暴', '飑', '龙卷风', '弱高吹雪', '轻雾', '霾']

const weatherMap = [
  {
    map: sunny,
    // icon: require('@/assets/img/weather/sunny.png'),
    icon: 'sunny',
  },
  {
    map: cloudy,
    // icon: require('@/assets/img/weather/cloudy.png'),
    icon: 'cloudy',
  },
  {
    map: rain,
    // icon: require('@/assets/img/weather/rain.png'),
    icon: 'rain',
  },
  {
    map: thunderShower,
    // icon: require('@/assets/img/weather/thunderShower.png'),
    icon: 'thunderShower',
  },
  {
    map: sleet,
    // icon: require('@/assets/img/weather/sleet.png'),
    icon: 'sleet',
  },
  {
    map: snow,
    // icon: require('@/assets/img/weather/snow.png'),
    icon: 'snow',
  },
  {
    map: fog,
    // icon: require('@/assets/img/weather/fog.png'),
    icon: 'fog',
  },
  {
    map: flyAsh,
    // icon: require('@/assets/img/weather/flyAsh.png'),
    icon: 'flyAsh',
  },
]

const Weather: React.FC = () => {
  const [cityCode, setCityCode] = useState<string>()
  const [weatherInfo, setWeatherInfo] = useState<string>()
  const [temperature, setTemperature] = useState()

  const getAdcode = useCallback(() => {
    return AMap.plugin(['AMap.Geolocation'], function () {
      const geolocation = new AMap.Geolocation({
        enableHighAccuracy: true,
        timeout: 10000,
      })

      geolocation.getCityInfo((status: string, result: any) => {
        if (
          status === 'complete' &&
          result &&
          (result?.city || result?.citycode || result?.adcode)
        ) {
          console.log(result.city, 'city')
          // setCityCode('北京市')
          setCityCode(result.city || result.citycode || result.adcode)
        } else {
          setCityCode('深圳市')
          // message.info('定位失败')
        }
      })
    })
  }, [])

  const getWeather = useCallback(() => {
    if (cityCode) {
      return AMap.plugin(['AMap.Weather'], function () {
        const weather = new AMap.Weather()

        weather.getLive(cityCode, function (err, data: any) {
          if (!err) {
            setWeatherInfo(data?.weather)
            setTemperature(data.temperature)
          } else {
            message.info('查询天气失败')
          }
        })
      })
    }
  }, [cityCode])

  const iconUrl = useMemo(() => {
    return weatherMap.filter((item) => item.map.includes(weatherInfo || ''))[0]?.icon
  }, [weatherInfo])

  useEffect(() => {
    getAdcode()
  }, [getAdcode])

  useEffect(() => {
    if (cityCode) {
      getWeather()
    }
  }, [cityCode, getWeather])

  return (
    <div className={styles.weather}>
      <div className={styles.bg} />
      <span style={{ fontWeight: '600' }} className={cx(styles.item, styles.temperature)}>
        {' '}
        {temperature} <span>。</span>
      </span>

      <span className={styles.item}>{weatherInfo}</span>
      {/* {!!iconUrl && <img src={iconUrl} className={styles.item} width={40} height={40} />} */}
      {!!iconUrl && <Svg name={iconUrl} className={cx(styles.item, styles.icon)} />}
    </div>
  )
}

export default Weather
