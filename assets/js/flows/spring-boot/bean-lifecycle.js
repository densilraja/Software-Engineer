FLOWS["spring-boot/bean-lifecycle"] = {
  "title": "One bean's life: the menu PriceCache, from constructor to @PreDestroy",
  "nodes": [
    {
      "id": "ctx",
      "label": "Container",
      "sub": "ApplicationContext",
      "icon": "🫙",
      "w": 170,
      "x": 110,
      "y": 260
    },
    {
      "id": "ctor",
      "label": "1. Constructor",
      "sub": "instantiate",
      "icon": "🔨",
      "w": 160,
      "x": 360,
      "y": 70
    },
    {
      "id": "inject",
      "label": "2. Inject",
      "sub": "dependencies",
      "icon": "💉",
      "w": 160,
      "x": 600,
      "y": 70
    },
    {
      "id": "bpp1",
      "label": "3. BPP before",
      "sub": "aware callbacks",
      "icon": "🪝",
      "w": 160,
      "x": 850,
      "y": 70
    },
    {
      "id": "init",
      "label": "4. @PostConstruct",
      "sub": "warm cache",
      "icon": "🔥",
      "w": 170,
      "x": 850,
      "y": 260
    },
    {
      "id": "bpp2",
      "label": "5. BPP after",
      "sub": "wrap in proxy",
      "icon": "🎭",
      "w": 160,
      "x": 600,
      "y": 260
    },
    {
      "id": "ready",
      "label": "6. Ready",
      "sub": "serving requests",
      "icon": "✅",
      "w": 160,
      "x": 360,
      "y": 260
    },
    {
      "id": "destroy",
      "label": "7. @PreDestroy",
      "sub": "flush, close",
      "icon": "🧹",
      "w": 160,
      "x": 360,
      "y": 450
    },
    {
      "id": "proto",
      "label": "Prototype",
      "sub": "new per request",
      "icon": "🧬",
      "w": 160,
      "x": 850,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Singleton lifecycle",
      "steps": [
        {
          "from": "ctx",
          "to": "ctor",
          "label": "new PriceCache()",
          "note": "The container calls the constructor (with constructor-injected deps).",
          "vars": {
            "PriceCache": "created (empty)"
          }
        },
        {
          "from": "ctor",
          "to": "inject",
          "label": "set remaining deps",
          "note": "Setter/field injection happens next."
        },
        {
          "from": "inject",
          "to": "bpp1",
          "label": "postProcessBeforeInitialization",
          "note": "Aware interfaces and before-init processors run."
        },
        {
          "from": "bpp1",
          "to": "init",
          "label": "@PostConstruct",
          "kind": "ok",
          "note": "Your init code runs once dependencies are ready.",
          "code": "@PostConstruct void warmUp() { cache.putAll(loadFromDb()); }",
          "vars": {
            "Prices_loaded": "Chicken Biryani ₹299 + 1,200 items"
          }
        },
        {
          "from": "init",
          "to": "bpp2",
          "label": "postProcessAfterInitialization",
          "note": "If the bean has @Transactional/@Cacheable, a proxy wraps it here.",
          "vars": {
            "Proxy": "added for @Cacheable"
          }
        },
        {
          "from": "bpp2",
          "to": "ready",
          "label": "register proxy",
          "kind": "ok",
          "note": "Other beans receive the proxy, not the raw object.",
          "vars": {
            "State": "ready"
          }
        },
        {
          "from": "ctx",
          "to": "destroy",
          "label": "context.close()",
          "kind": "warn",
          "note": "On shutdown, @PreDestroy methods run for singletons.",
          "vars": {
            "State": "destroyed on shutdown"
          }
        }
      ]
    },
    {
      "name": "Prototype scope",
      "steps": [
        {
          "from": "ctx",
          "to": "proto",
          "label": "getBean() #1 → new",
          "note": "Each request for a prototype bean creates a fresh instance.",
          "vars": {
            "Cart_instances": "1"
          }
        },
        {
          "from": "ctx",
          "to": "proto",
          "label": "getBean() #2 → new",
          "note": "Another new instance with its own state.",
          "vars": {
            "Cart_instances": "2"
          }
        },
        {
          "at": "proto",
          "label": "no @PreDestroy",
          "kind": "warn",
          "note": "Spring doesn't track prototypes after handing them out; you must clean them up."
        }
      ]
    }
  ]
};
