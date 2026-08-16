export const API_DATABASE = [
  {
    id: "admin-api",
    name: "Admin API",
    description: "Controls backend feature flags, triggers stock syncs, and overrides orders.",
    category: "System Administration",
    recent: true,
    frontend: {
      title: "Website Pages calling this API:",
      items: [
        {
          name: "Admin Panel",
          description: ""
        }
      ]
    },
    backend: {
      title: "Microservices used:",
      services: [
        {
          name: "User Service",
          description: "Coordinates DB records for profile edits and permission roles."
        },
        {
          name: "Authentication Service",
          description: "Authenticates tokens, hashes credentials, and rotates secret keys."
        }
      ],
      databases: [
        {
          name: "Users DB",
          description: ""
        },
        {
          name: "System DB",
          description: "Main consolidated application database storing all product, order, payment, and user accounts data."
        }
      ],
      external: []
    }
  },
  {
    id: "analytics-api",
    name: "Analytics API",
    description: "Aggregates clickstream and traffic data",
    category: "Data & Telemetry",
    recent: true,
    frontend: {
      title: "Website Pages calling this API:",
      items: [
        {
          name: "Global Page Tracker",
          description: "Fires telemetry events on page view, scroll depth, and clicks."
        },
        {
          name: "Analytics Dashboard",
          description: "Visualizes real-time conversion funnels and user metrics."
        }
      ]
    },
    backend: {
      title: "Microservices used:",
      services: [
        {
          name: "Clickstream Service",
          description: "Ingests raw event logs and buffers messages into Kafka queues."
        },
        {
          name: "Metrics Aggregator Service",
          description: "Computes hourly active users and checkout conversion rates."
        }
      ],
      databases: [
        {
          name: "Analytics DB",
          description: "Columnar database for ultra-fast telemetry aggregation."
        },
        {
          name: "Cache DB (Redis)",
          description: "Holds active session counters and real-time dashboard state."
        }
      ],
      external: [
        {
          name: "Google Analytics API",
          description: "Pushes cross-domain tracking events and campaign attribution data."
        }
      ]
    }
  },
  {
    id: "cart-api",
    name: "Cart API",
    description: "Manages user baskets, persistent items, and discount coupons.",
    category: "E-Commerce Core",
    recent: true,
    frontend: {
      title: "Website Pages calling this API:",
      items: [
        {
          name: "Cart Drawer",
          description: "Slide-out basket UI for instant quantity adjustments."
        },
        {
          name: "Cart Page",
          description: "Full cart view with item summaries, coupon input, and price tallies."
        }
      ]
    },
    backend: {
      title: "Microservices used:",
      services: [
        {
          name: "Cart Service",
          description: "Persists user cart state and validates item availability."
        },
        {
          name: "Product Service",
          description: "Resolves warehouse quantities and queries elastic indices."
        }
      ],
      databases: [
        {
          name: "Cart DB (Redis)",
          description: "In-memory key-value store for ultra-low latency cart updates."
        },
        {
          name: "Products DB",
          description: ""
        }
      ],
      external: []
    }
  },
  {
    id: "checkout-api",
    name: "Checkout API",
    description: "Initiates cart validation, reservation locks, and starts invoice billing.",
    category: "E-Commerce Core",
    recent: true,
    frontend: {
      title: "Website Pages calling this API:",
      items: [
        {
          name: "Checkout",
          description: ""
        },
        {
          name: "Cart Page",
          description: "Item summaries, quantity controls, and total price tallies."
        },
        {
          name: "Checkout Page",
          description: "Form to enter card credentials, billing, and complete purchase."
        }
      ]
    },
    backend: {
      title: "Microservices used:",
      services: [
        {
          name: "Authentication Service",
          description: "Authenticates tokens, hashes credentials, and rotates secret keys."
        },
        {
          name: "Order Service",
          description: "Applies finite state machine transitions for order logs."
        },
        {
          name: "Payment Service",
          description: "Encrypts payloads and records billing audit ledgers."
        },
        {
          name: "User Service",
          description: "Coordinates DB records for profile edits and permission roles."
        },
        {
          name: "Product Service",
          description: "Resolves warehouse quantities and queries elastic indices."
        },
        {
          name: "Notification Service",
          description: "Subscribes to notifications topic and formats mail templates."
        },
        {
          name: "Shipping Service",
          description: "Contacts logistic carriers and books freight labels."
        },
        {
          name: "Inventory Service",
          description: "Locks items temporarily in warehouses during checks."
        }
      ],
      databases: [
        {
          name: "Users DB",
          description: ""
        },
        {
          name: "System DB",
          description: "Main consolidated application database storing all product, order, payment, and user accounts data."
        },
        {
          name: "Orders DB",
          description: ""
        },
        {
          name: "Payments DB",
          description: ""
        },
        {
          name: "Products DB",
          description: ""
        },
        {
          name: "Cache DB (Redis)",
          description: ""
        },
        {
          name: "Inventory DB",
          description: ""
        }
      ],
      external: [
        {
          name: "Stripe",
          description: "Card verification system and online banking API processor."
        },
        {
          name: "Razorpay",
          description: "APAC localization financial processor for card transactions."
        },
        {
          name: "AWS S3",
          description: "Secure cloud object storage storing image uploads and invoice PDFs."
        }
      ]
    }
  },
  {
    id: "email-delivery-api",
    name: "Email Delivery API",
    description: "Queues transactional notifications, templates, and SMTP dispatch.",
    category: "Notifications",
    recent: true,
    frontend: {
      title: "Website Pages calling this API:",
      items: [
        {
          name: "Contact Support Form",
          description: "Sends customer inquiry tickets directly to support desk."
        },
        {
          name: "Password Reset Page",
          description: "Triggers password reset verification magic links."
        }
      ]
    },
    backend: {
      title: "Microservices used:",
      services: [
        {
          name: "Notification Service",
          description: "Subscribes to notifications topic and formats mail templates."
        }
      ],
      databases: [
        {
          name: "Notification DB",
          description: "Logs dispatch timestamps and delivery statuses."
        }
      ],
      external: [
        {
          name: "SendGrid",
          description: "Transactional email delivery infrastructure."
        }
      ]
    }
  }
];
