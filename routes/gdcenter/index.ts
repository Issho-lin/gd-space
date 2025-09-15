const url = 'gdcenter'

export default [
  {
    path: '/gdcenter',
    children: [
      {
        path: '/gdcenter/IoT-model',
        component: `${url}/model/index`,
      },
      {
        path: '/gdcenter/product-manage',
        component: `${url}/product/index`,
      },
      {
        path: '/gdcenter/device-list',
        component: `${url}/device/list/index`,
      },
      {
        path: '/gdcenter/device-data',
        component: `${url}/device/data/index`,
      },
    ],
  },
]
