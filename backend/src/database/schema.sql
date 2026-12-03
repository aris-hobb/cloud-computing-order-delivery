CREATE TABLE IF NOT EXISTS orders (
    id            UUID PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    items         JSONB        NOT NULL,
    total         INTEGER      NOT NULL,
    status        VARCHAR(30)  NOT NULL DEFAULT 'Sedang Disiapkan'
                    CHECK (status IN ('Sedang Disiapkan', 'Diantar', 'Selesai')),
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);