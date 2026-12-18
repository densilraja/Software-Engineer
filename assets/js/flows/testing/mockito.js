FLOWS["testing/mockito"] = {
  "title": "Stubbing and verifying with Mockito",
  "nodes": [
    {
      "id": "test",
      "label": "Test",
      "sub": "MockitoExtension",
      "icon": "🧪",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "sut",
      "label": "OrderService",
      "sub": "@InjectMocks",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "mock",
      "label": "PaymentClient",
      "sub": "@Mock",
      "icon": "🎭",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Stub → Act → Verify",
      "steps": [
        {
          "from": "test",
          "to": "mock",
          "label": "when().thenReturn()",
          "note": "Arrange: tell the mock what to return when charge() is invoked."
        },
        {
          "from": "test",
          "to": "sut",
          "label": "checkout(order)",
          "note": "Act: invoke the real method under test."
        },
        {
          "from": "sut",
          "to": "mock",
          "label": "charge(500)",
          "note": "OrderService calls the mock instead of hitting Stripe."
        },
        {
          "from": "test",
          "to": "mock",
          "label": "verify(times(1))",
          "kind": "ok",
          "note": "Assert: confirm charge() was called once with the captured amount."
        }
      ]
    }
  ]
};
