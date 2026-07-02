var APP_DATA = {
  "scenes": [
    {
      "id": "0-estar-comedor-cocina",
      "name": "Estar-Comedor-Cocina",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.3568030836123057,
          "pitch": 0.14082597692963716,
          "rotation": 0,
          "target": "2-dormitorio"
        },
        {
          "yaw": 0.5317995314548796,
          "pitch": 0.09758998922923112,
          "rotation": 0,
          "target": "1-balcon"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-balcon",
      "name": "Balcon",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.3739063314882412,
          "pitch": 0.055690647492149026,
          "rotation": 0,
          "target": "0-estar-comedor-cocina"
        },
        {
          "yaw": -2.6618220700347273,
          "pitch": 0.1316688636729033,
          "rotation": 0,
          "target": "2-dormitorio"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-dormitorio",
      "name": "Dormitorio",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.14633914497491318,
          "pitch": 0.18738199466412908,
          "rotation": 0,
          "target": "1-balcon"
        },
        {
          "yaw": 3.13557350909514,
          "pitch": 0.15392972294342755,
          "rotation": 0,
          "target": "0-estar-comedor-cocina"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "TIPOLOGIA 3 CHAQUIES",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
