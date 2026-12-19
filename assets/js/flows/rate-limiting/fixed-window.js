FLOWS["rate-limiting/fixed-window"] = {
  "title": "OTP limit of 5 per minute, and the edge of the minute trick",
  "nodes": [
    {
      "id": "client",
      "label": "phone 98xxxx",
      "sub": "OTP requests",
      "icon": "📱",
      "x": 110,
      "y": 250
    },
    {
      "id": "srv",
      "label": "otp-service",
      "icon": "⚙️",
      "x": 360,
      "y": 250
    },
    {
      "id": "w1",
      "label": "rl:98xx:21:00",
      "sub": "counter",
      "icon": "🔢",
      "x": 680,
      "y": 110
    },
    {
      "id": "w2",
      "label": "rl:98xx:21:01",
      "sub": "counter",
      "icon": "🔢",
      "x": 680,
      "y": 390
    },
    {
      "id": "ok",
      "label": "Allowed",
      "sub": "200 in ~1s!",
      "icon": "⚠️",
      "x": 900,
      "y": 250,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Normal",
      "steps": [
        {
          "from": "client",
          "to": "srv",
          "label": "POST /otp",
          "note": "Ravi asks for a login OTP.",
          "vars": {
            "Window": "21:00",
            "Count": "0"
          }
        },
        {
          "from": "srv",
          "to": "w1",
          "label": "INCR rl:98xx:21:00, 3",
          "note": "One counter per phone per minute, with a 60 s TTL.",
          "vars": {
            "Count": "3"
          },
          "code": "INCR rl:K:12:00\nEXPIRE rl:K:12:00 60"
        },
        {
          "from": "w1",
          "to": "srv",
          "label": "3 <= 5, allow",
          "note": "OTP sent.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Edge burst",
      "steps": [
        {
          "from": "client",
          "to": "w1",
          "label": "5 requests at 21:00:59",
          "note": "An attacker sends 5 at the end of the minute. All allowed.",
          "vars": {
            "Window": "21:00",
            "Count": "5"
          }
        },
        {
          "from": "client",
          "to": "w2",
          "label": "5 more at 21:01:00",
          "note": "New minute, new counter, all allowed again.",
          "vars": {
            "Window": "21:01",
            "Count": "5"
          }
        },
        {
          "from": "w2",
          "to": "ok",
          "label": "10 OTPs in 2 seconds",
          "note": "Twice the intended rate. Sliding windows fix this.",
          "kind": "warn"
        }
      ]
    }
  ]
};
