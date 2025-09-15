/*
 * @Author: linqibin
 * @Date: 2023-03-01 14:27:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-27 19:27:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useNetworkStore } from '@store/network'
import { message } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'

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

export default function useWeather() {
  const [cityCode, setCityCode] = useState<string>()
  const [weatherInfo, setWeatherInfo] = useState<string>()
  const [temperature, setTemperature] = useState()

  const network = useNetworkStore((state) => state.network)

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
          console.log(result)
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
          console.log(err)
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

  const weatherIcon = useMemo(() => {
    return weatherMap.find((item) => item.map.includes(weatherInfo || ''))?.icon
  }, [weatherInfo])

  useEffect(() => {
    if (network === 'private') {
      return
    }
    getAdcode()
  }, [getAdcode, network])

  useEffect(() => {
    if (cityCode) {
      getWeather()
    }
  }, [cityCode, getWeather])

  return {
    temperature,
    weatherIcon,
    weatherInfo,
    cityCode,
  }
}
