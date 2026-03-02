var APP_DATA = {
  "scenes": [
    {
      "id": "0-spa",
      "name": "SPA",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.26692366020725977,
          "pitch": -0.05954412406968501,
          "rotation": 0,
          "target": "3-reception-bar"
        },
        {
          "yaw": 0.8116682175365177,
          "pitch": 0.12452507810357716,
          "rotation": 0,
          "target": "3-reception-bar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-corridor",
      "name": "CORRIDOR",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2599180821480807
      },
      "linkHotspots": [
        {
          "yaw": 0.39867394560808656,
          "pitch": 0.021713827014806952,
          "rotation": 0,
          "target": "3-reception-bar"
        },
        {
          "yaw": 1.8203854517864695,
          "pitch": -0.0026180633855759083,
          "rotation": 0,
          "target": "4-reception-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-pool-view",
      "name": "POOL VIEW",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.05884526638787513,
          "pitch": -0.04701437428842681,
          "rotation": 0,
          "target": "0-spa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-reception-bar",
      "name": "RECEPTION BAR",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4898274513190284,
          "pitch": 0.03118139161121647,
          "rotation": 0,
          "target": "1-corridor"
        },
        {
          "yaw": 0.8875151761303286,
          "pitch": -0.07055208643680011,
          "rotation": 0,
          "target": "0-spa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-reception-entrance",
      "name": "RECEPTION ENTRANCE",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.27012495089826416,
          "pitch": 1.1708724656500635e-8,
          "rotation": 0,
          "target": "1-corridor"
        },
        {
          "yaw": 1.2025568607631332,
          "pitch": -0.0317105684736223,
          "rotation": 0,
          "target": "1-corridor"
        },
        {
          "yaw": 2.7899842774272106,
          "pitch": 0.1491649663616954,
          "rotation": 0,
          "target": "1-corridor"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Real Estate View",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
