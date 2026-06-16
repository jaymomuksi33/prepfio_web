self.__SERVER_FILES_MANIFEST={
  "version": 1,
  "config": {
    "env": {},
    "webpack": null,
    "typescript": {
      "ignoreBuildErrors": false
    },
    "typedRoutes": false,
    "distDir": ".next-verify-live",
    "cleanDistDir": true,
    "assetPrefix": "",
    "cacheMaxMemorySize": 52428800,
    "configOrigin": "next.config.ts",
    "useFileSystemPublicRoutes": true,
    "generateEtags": true,
    "pageExtensions": [
      "tsx",
      "ts",
      "jsx",
      "js"
    ],
    "poweredByHeader": true,
    "compress": true,
    "images": {
      "deviceSizes": [
        320,
        480,
        640,
        768,
        1024,
        1280,
        1920
      ],
      "imageSizes": [
        16,
        32,
        48,
        64,
        96,
        128,
        192,
        256,
        320,
        384,
        512
      ],
      "path": "/_next/image",
      "loader": "default",
      "loaderFile": "",
      "domains": [],
      "disableStaticImages": false,
      "minimumCacheTTL": 31536000,
      "formats": [
        "image/avif",
        "image/webp"
      ],
      "maximumRedirects": 3,
      "maximumResponseBody": 50000000,
      "dangerouslyAllowLocalIP": false,
      "dangerouslyAllowSVG": false,
      "contentSecurityPolicy": "script-src 'none'; frame-src 'none'; sandbox;",
      "contentDispositionType": "attachment",
      "localPatterns": [
        {
          "pathname": "**",
          "search": ""
        }
      ],
      "remotePatterns": [
        {
          "protocol": "https",
          "hostname": "cdn.testavia.com"
        },
        {
          "protocol": "https",
          "hostname": "cms.testavia.com"
        },
        {
          "protocol": "http",
          "hostname": "testavia-cms-app.test"
        },
        {
          "protocol": "https",
          "hostname": "testavia-cms-app.test"
        }
      ],
      "qualities": [
        75,
        80,
        90
      ],
      "unoptimized": false,
      "customCacheHandler": false
    },
    "devIndicators": {
      "position": "bottom-left"
    },
    "onDemandEntries": {
      "maxInactiveAge": 60000,
      "pagesBufferLength": 5
    },
    "basePath": "",
    "sassOptions": {},
    "trailingSlash": false,
    "i18n": null,
    "productionBrowserSourceMaps": false,
    "excludeDefaultMomentLocales": true,
    "reactProductionProfiling": false,
    "reactStrictMode": null,
    "reactMaxHeadersLength": 6000,
    "httpAgentOptions": {
      "keepAlive": true
    },
    "logging": {
      "serverFunctions": true,
      "browserToTerminal": "warn"
    },
    "compiler": {
      "removeConsole": {
        "exclude": [
          "error",
          "warn"
        ]
      }
    },
    "expireTime": 31536000,
    "staticPageGenerationTimeout": 60,
    "modularizeImports": {
      "@mui/icons-material": {
        "transform": "@mui/icons-material/{{member}}"
      },
      "lodash": {
        "transform": "lodash/{{member}}"
      }
    },
    "outputFileTracingRoot": "/var/www/testavia-cms-web",
    "allowedDevOrigins": [
      "http://localhost:4062",
      "http://testavia-cms-web.test"
    ],
    "enablePrerenderSourceMaps": true,
    "cacheComponents": true,
    "cacheLife": {
      "default": {
        "stale": 300,
        "revalidate": 900,
        "expire": 4294967294
      },
      "seconds": {
        "stale": 30,
        "revalidate": 1,
        "expire": 60
      },
      "minutes": {
        "stale": 300,
        "revalidate": 60,
        "expire": 3600
      },
      "hours": {
        "stale": 300,
        "revalidate": 3600,
        "expire": 86400
      },
      "days": {
        "stale": 300,
        "revalidate": 86400,
        "expire": 604800
      },
      "weeks": {
        "stale": 300,
        "revalidate": 604800,
        "expire": 2592000
      },
      "max": {
        "stale": 300,
        "revalidate": 2592000,
        "expire": 31536000
      }
    },
    "cacheHandlers": {},
    "experimental": {
      "appNewScrollHandler": false,
      "useSkewCookie": false,
      "cssChunking": true,
      "multiZoneDraftMode": false,
      "appNavFailHandling": false,
      "prerenderEarlyExit": true,
      "serverMinification": true,
      "linkNoTouchStart": false,
      "caseSensitiveRoutes": false,
      "cachedNavigations": false,
      "partialFallbacks": false,
      "dynamicOnHover": false,
      "varyParams": false,
      "prefetchInlining": false,
      "preloadEntriesOnStart": true,
      "clientRouterFilter": true,
      "clientRouterFilterRedirects": false,
      "fetchCacheKeyPrefix": "",
      "proxyPrefetch": "flexible",
      "optimisticClientCache": true,
      "manualClientBasePath": false,
      "cpus": 13,
      "memoryBasedWorkersCount": false,
      "imgOptConcurrency": null,
      "imgOptTimeoutInSeconds": 7,
      "imgOptMaxInputPixels": 268402689,
      "imgOptSequentialRead": null,
      "imgOptSkipMetadata": null,
      "isrFlushToDisk": true,
      "workerThreads": false,
      "optimizeCss": false,
      "nextScriptWorkers": false,
      "scrollRestoration": false,
      "externalDir": false,
      "disableOptimizedLoading": false,
      "gzipSize": true,
      "craCompat": false,
      "esmExternals": true,
      "fullySpecified": false,
      "swcTraceProfiling": false,
      "forceSwcTransforms": false,
      "largePageDataBytes": 128000,
      "typedEnv": false,
      "parallelServerCompiles": false,
      "parallelServerBuildTraces": false,
      "ppr": true,
      "authInterrupts": false,
      "webpackMemoryOptimizations": false,
      "optimizeServerReact": true,
      "strictRouteTypes": false,
      "viewTransition": false,
      "removeUncaughtErrorAndRejectionListeners": false,
      "validateRSCRequestHeaders": false,
      "staleTimes": {
        "dynamic": 0,
        "static": 300
      },
      "reactDebugChannel": true,
      "serverComponentsHmrCache": true,
      "staticGenerationMaxConcurrency": 8,
      "staticGenerationMinPagesPerWorker": 25,
      "transitionIndicator": false,
      "gestureTransition": false,
      "inlineCss": true,
      "useCache": true,
      "globalNotFound": false,
      "browserDebugInfoInTerminal": "warn",
      "lockDistDir": true,
      "proxyClientMaxBodySize": 10485760,
      "hideLogsAfterAbort": false,
      "mcpServer": true,
      "turbopackFileSystemCacheForDev": true,
      "turbopackFileSystemCacheForBuild": false,
      "turbopackInferModuleSideEffects": true,
      "turbopackPluginRuntimeStrategy": "childProcesses",
      "serverActions": {
        "bodySizeLimit": "10mb"
      },
      "webVitalsAttribution": [
        "FCP",
        "LCP",
        "CLS",
        "TTFB",
        "INP"
      ],
      "optimizePackageImports": [
        "lucide-react",
        "date-fns",
        "lodash-es",
        "ramda",
        "antd",
        "react-bootstrap",
        "ahooks",
        "@ant-design/icons",
        "@headlessui/react",
        "@headlessui-float/react",
        "@heroicons/react/20/solid",
        "@heroicons/react/24/solid",
        "@heroicons/react/24/outline",
        "@visx/visx",
        "@tremor/react",
        "rxjs",
        "@mui/material",
        "@mui/icons-material",
        "recharts",
        "react-use",
        "effect",
        "@effect/schema",
        "@effect/platform",
        "@effect/platform-node",
        "@effect/platform-browser",
        "@effect/platform-bun",
        "@effect/sql",
        "@effect/sql-mssql",
        "@effect/sql-mysql2",
        "@effect/sql-pg",
        "@effect/sql-sqlite-node",
        "@effect/sql-sqlite-bun",
        "@effect/sql-sqlite-wasm",
        "@effect/sql-sqlite-react-native",
        "@effect/rpc",
        "@effect/rpc-http",
        "@effect/typeclass",
        "@effect/experimental",
        "@effect/opentelemetry",
        "@material-ui/core",
        "@material-ui/icons",
        "@tabler/icons-react",
        "mui-core",
        "react-icons/ai",
        "react-icons/bi",
        "react-icons/bs",
        "react-icons/cg",
        "react-icons/ci",
        "react-icons/di",
        "react-icons/fa",
        "react-icons/fa6",
        "react-icons/fc",
        "react-icons/fi",
        "react-icons/gi",
        "react-icons/go",
        "react-icons/gr",
        "react-icons/hi",
        "react-icons/hi2",
        "react-icons/im",
        "react-icons/io",
        "react-icons/io5",
        "react-icons/lia",
        "react-icons/lib",
        "react-icons/lu",
        "react-icons/md",
        "react-icons/pi",
        "react-icons/ri",
        "react-icons/rx",
        "react-icons/si",
        "react-icons/sl",
        "react-icons/tb",
        "react-icons/tfi",
        "react-icons/ti",
        "react-icons/vsc",
        "react-icons/wi"
      ],
      "trustHostHeader": false,
      "isExperimentalCompile": false
    },
    "htmlLimitedBots": "[\\w-]+-Google|Google-[\\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight",
    "bundlePagesRouterDependencies": false,
    "configFileName": "next.config.ts",
    "serverExternalPackages": [
      "redis"
    ],
    "turbopack": {
      "root": "/var/www/testavia-cms-web"
    },
    "distDirRoot": ".next-verify-live",
    "_originalRedirects": [
      {
        "source": "/exams",
        "destination": "/courses",
        "permanent": true
      },
      {
        "source": "/exams/nclex",
        "destination": "/nclex",
        "permanent": true
      },
      {
        "source": "/exams/nclex/rn",
        "destination": "/nclex-rn",
        "permanent": true
      },
      {
        "source": "/exams/nclex/pn",
        "destination": "/nclex-pn",
        "permanent": true
      },
      {
        "source": "/exams/teas",
        "destination": "/pre-nursing/teas-7",
        "permanent": true
      },
      {
        "source": "/exams/hesi",
        "destination": "/pre-nursing",
        "permanent": true
      },
      {
        "source": "/exams/hesi/a2",
        "destination": "/pre-nursing/hesi-a2",
        "permanent": true
      },
      {
        "source": "/exams/hesi/exit",
        "destination": "/nursing-school",
        "permanent": true
      },
      {
        "source": "/exams/ccrn",
        "destination": "/ccrn",
        "permanent": true
      },
      {
        "source": "/exams/fnp",
        "destination": "/nurse-practitioner/fnp",
        "permanent": true
      },
      {
        "source": "/exams/fnp/aanp",
        "destination": "/nurse-practitioner/fnp",
        "permanent": true
      },
      {
        "source": "/exams/fnp/ancc",
        "destination": "/nurse-practitioner/fnp",
        "permanent": true
      },
      {
        "source": "/exams/agnp",
        "destination": "/nurse-practitioner/agnp",
        "permanent": true
      },
      {
        "source": "/exams/pmhnp",
        "destination": "/nurse-practitioner/pmhnp",
        "permanent": true
      }
    ]
  },
  "appDir": "/var/www/testavia-cms-web",
  "relativeAppDir": "",
  "files": [
    ".next-verify-live/routes-manifest.json",
    ".next-verify-live/server/pages-manifest.json",
    ".next-verify-live/build-manifest.json",
    ".next-verify-live/prerender-manifest.json",
    ".next-verify-live/server/functions-config-manifest.json",
    ".next-verify-live/server/middleware-manifest.json",
    ".next-verify-live/server/middleware-build-manifest.js",
    ".next-verify-live/server/app-paths-manifest.json",
    ".next-verify-live/app-path-routes-manifest.json",
    ".next-verify-live/server/server-reference-manifest.js",
    ".next-verify-live/server/server-reference-manifest.json",
    ".next-verify-live/server/prefetch-hints.json",
    ".next-verify-live/BUILD_ID",
    ".next-verify-live/server/next-font-manifest.js",
    ".next-verify-live/server/next-font-manifest.json",
    ".next-verify-live/required-server-files.json"
  ],
  "ignore": []
}