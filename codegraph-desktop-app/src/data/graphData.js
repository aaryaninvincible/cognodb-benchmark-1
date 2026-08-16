// Architecture Datasets for CodeGraph Visualizer

export const DATASETS = {
  ecommerce: {
    id: "ecommerce",
    name: "E-Commerce System (Orders & Stock Mesh)",
    description: "Real-time Order Processing, Payment Gateway, Inventory Sync, and CognoDB Graph Database.",
    nodes: [
      {
        id: "fe-checkout",
        label: "CheckoutComponent.tsx",
        type: "frontend",
        category: "Frontend UI",
        file: "src/components/Checkout/CheckoutForm.tsx",
        description: "Renders user cart summary, payment options, and dispatches POST /api/v1/checkout.",
        blastRadius: 88,
        tags: ["React", "TypeScript", "UI Component"]
      },
      {
        id: "fe-admin-dashboard",
        label: "AdminDashboard.jsx",
        type: "frontend",
        category: "Frontend UI",
        file: "src/pages/Admin/Dashboard.jsx",
        description: "Controls backend feature flags, triggers stock syncs, overrides order statuses.",
        blastRadius: 64,
        tags: ["React", "Admin Panel"]
      },
      {
        id: "fe-cart-modal",
        label: "CartDrawer.tsx",
        type: "frontend",
        category: "Frontend UI",
        file: "src/components/Cart/CartDrawer.tsx",
        description: "Displays live cart updates and calculates discounts.",
        blastRadius: 45,
        tags: ["React", "State Management"]
      },
      {
        id: "api-checkout",
        label: "/api/v1/checkout",
        type: "api",
        category: "REST API Endpoint",
        file: "src/routes/checkout.route.ts",
        method: "POST",
        description: "Processes incoming customer cart orders, checks stock, and invokes Payment Service.",
        blastRadius: 96,
        tags: ["Critical API", "Payment", "Order Pipeline"],
        requestSchema: {
          cart_id: "string (UUID)",
          items: "Array<{ sku: string, qty: number }>",
          payment_token: "string (Stripe token)",
          shipping_address: "Object"
        }
      },
      {
        id: "api-admin-sync",
        label: "/api/v1/admin/stock-sync",
        type: "api",
        category: "REST API Endpoint",
        file: "src/routes/admin.route.ts",
        method: "POST",
        description: "Admin Endpoint: Controls backend feature flags, triggers stock syncs, overrides orders.",
        blastRadius: 72,
        tags: ["Admin API", "Stock Sync"],
        requestSchema: {
          warehouse_id: "string",
          force_override: "boolean"
        }
      },
      {
        id: "api-analytics",
        label: "/api/v1/analytics/events",
        type: "api",
        category: "REST API Endpoint",
        file: "src/routes/analytics.route.ts",
        method: "GET",
        description: "Analytics API: Aggregates clickstream, checkout funnel metrics and traffic data.",
        blastRadius: 35,
        tags: ["Analytics API", "Reporting"]
      },
      {
        id: "api-inventory-check",
        label: "/api/v1/inventory/check",
        type: "api",
        category: "REST API Endpoint",
        file: "src/routes/inventory.route.ts",
        method: "POST",
        description: "High-frequency stock reservation endpoint checked during cart updates.",
        blastRadius: 82,
        tags: ["Inventory API", "Realtime"]
      },
      {
        id: "be-order-controller",
        label: "OrderController.ts",
        type: "backend",
        category: "Backend Controller",
        file: "src/controllers/OrderController.ts",
        description: "Handles transaction isolation, inventory locks, and dispatches CognoDB event streams.",
        blastRadius: 92,
        tags: ["Express", "Node.js", "Controller"]
      },
      {
        id: "be-payment-service",
        label: "PaymentGateway.ts",
        type: "backend",
        category: "Microservice Service",
        file: "src/services/PaymentGateway.ts",
        description: "Communicates with Stripe & PayPal APIs, handles webhooks and refund callbacks.",
        blastRadius: 90,
        tags: ["Payment", "Stripe SDK"]
      },
      {
        id: "be-stock-sync-worker",
        label: "StockSyncWorker.js",
        type: "backend",
        category: "Background Worker",
        file: "src/workers/StockSyncWorker.js",
        description: "Polls CognoDB node events, syncs ERP warehouse inventory every 5 seconds.",
        blastRadius: 60,
        tags: ["Worker", "Queue Processor"]
      },
      {
        id: "db-cognodb-orders",
        label: "CognoDB: Orders Graph",
        type: "database",
        category: "CognoDB Graph Node",
        file: "cognodb://collections/orders",
        description: "Stores order-to-customer graph relationships, order items, status transitions.",
        blastRadius: 98,
        tags: ["CognoDB Cloud", "Graph DB", "Orders Node"]
      },
      {
        id: "db-cognodb-stock",
        label: "CognoDB: Stock Graph",
        type: "database",
        category: "CognoDB Graph Node",
        file: "cognodb://collections/inventory",
        description: "Stores real-time stock levels, warehouse nodes, and product dependency graphs.",
        blastRadius: 85,
        tags: ["CognoDB Cloud", "Graph DB", "Inventory Node"]
      },
      {
        id: "ext-stripe-api",
        label: "Stripe Payment Gateway",
        type: "external",
        category: "External Third-Party Service",
        file: "https://api.stripe.com/v1",
        description: "External API for credit card authorization, tokenization, and payout capture.",
        blastRadius: 75,
        tags: ["External API", "Stripe"]
      }
    ],
    edges: [
      { source: "fe-checkout", target: "api-checkout", label: "calls POST", protocol: "HTTP/2" },
      { source: "fe-cart-modal", target: "api-inventory-check", label: "polls stock", protocol: "REST" },
      { source: "fe-admin-dashboard", target: "api-admin-sync", label: "triggers sync", protocol: "HTTP/2" },
      { source: "fe-checkout", target: "api-analytics", label: "logs event", protocol: "Beacon API" },
      { source: "api-checkout", target: "be-order-controller", label: "invokes", protocol: "Internal RPC" },
      { source: "api-inventory-check", target: "db-cognodb-stock", label: "queries stock", protocol: "CognoDB Driver" },
      { source: "api-admin-sync", target: "be-stock-sync-worker", label: "enqueues task", protocol: "Redis MQ" },
      { source: "be-order-controller", target: "be-payment-service", label: "authorizes charge", protocol: "gRPC" },
      { source: "be-order-controller", target: "db-cognodb-orders", label: "writes graph node", protocol: "CognoDB Cypher" },
      { source: "be-payment-service", target: "ext-stripe-api", label: "POST /v1/charges", protocol: "HTTPS" },
      { source: "be-stock-sync-worker", target: "db-cognodb-stock", label: "updates quantity", protocol: "CognoDB Batch" },
      { source: "be-stock-sync-worker", target: "db-cognodb-orders", label: "verifies reservation", protocol: "CognoDB Cypher" }
    ]
  },
  banking: {
    id: "banking",
    name: "FinTech Core Banking & Payments",
    description: "Account balances, Wire transfers, Fraud detection engine, and CognoDB audit trail.",
    nodes: [
      {
        id: "fe-banking-app",
        label: "MobileWebBanking.tsx",
        type: "frontend",
        category: "Frontend App",
        file: "apps/web/src/BankingPortal.tsx",
        description: "User dashboard showing account ledgers, quick transfers, and KYC verification.",
        blastRadius: 90,
        tags: ["React", "PWA"]
      },
      {
        id: "api-wire-transfer",
        label: "/api/v2/transfers/wire",
        type: "api",
        category: "REST API",
        file: "services/transfer-api/routes.go",
        method: "POST",
        description: "Initiates real-time ACH / FedWire transfer between accounts.",
        blastRadius: 99,
        tags: ["Go", "FedWire", "Critical"]
      },
      {
        id: "be-fraud-engine",
        label: "FraudDetectionWorker.py",
        type: "backend",
        category: "AI Service",
        file: "ml/fraud_detector.py",
        description: "Evaluates transfer velocity and anomaly scores in under 15ms.",
        blastRadius: 85,
        tags: ["Python", "TensorFlow"]
      },
      {
        id: "db-cognodb-ledger",
        label: "CognoDB: Ledger Graph",
        type: "database",
        category: "Graph DB",
        file: "cognodb://nodes/ledger",
        description: "Immutable transaction graph recording transfer lineages and account nodes.",
        blastRadius: 100,
        tags: ["CognoDB Cloud", "Ledger"]
      }
    ],
    edges: [
      { source: "fe-banking-app", target: "api-wire-transfer", label: "initiates transfer", protocol: "HTTPS" },
      { source: "api-wire-transfer", target: "be-fraud-engine", label: "evaluates risk", protocol: "gRPC" },
      { source: "api-wire-transfer", target: "db-cognodb-ledger", label: "commits transaction", protocol: "CognoDB ACID" }
    ]
  }
};

export const SAMPLE_AI_QUERIES = [
  "What frontend components depend on Checkout API?",
  "Show the blast radius if stock_quantity field changes in CognoDB.",
  "Which endpoints invoke Payment Gateway microservice?",
  "List all CognoDB graph collections connected to Admin API.",
  "Find single point of failure endpoints in the architecture."
];
