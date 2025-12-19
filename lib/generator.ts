import { Node, Edge } from 'reactflow';

export interface ArchitectureResult {
    nodes: Node[];
    edges: Edge[];
    stack: string[];
    schema: string;
    description: string;
    features: string[];
}

export function generateArchitecture(prompt: string): ArchitectureResult {
    const p = prompt.toLowerCase();

    const nodes: Node[] = [];
    const edges: Edge[] = [];
    const stack: string[] = ['Next.js', 'Tailwind CSS'];
    const features: string[] = [];
    let schema = '';
    let description = 'A robust, scalable full-stack architecture designed for high performance.';

    // --- Layout Helpers ---
    let clientY = 0;
    let gatewayY = 120;
    let serviceY = 280;
    let infraY = 450;
    let storageY = 600;

    let currentX = 0;
    const spacingX = 220;

    const addNode = (id: string, label: string, type: 'client' | 'service' | 'db' | 'infra' | 'external', x: number, y: number) => {
        const colors = {
            client: { bg: '#1e293b', border: '#3b82f6' },
            service: { bg: '#1e1b4b', border: '#6366f1' }, // Indigo
            db: { bg: '#0f172a', border: '#64748b' }, // Slate
            infra: { bg: '#3f0c1f', border: '#be123c' }, // Rose (Redis/Cache)
            external: { bg: '#14532d', border: '#22c55e' }, // Green (Stripe/External)
        };

        // Special overrides
        if (label.includes('Auth')) { colors.service.bg = '#4c1d95'; colors.service.border = '#8b5cf6'; } // Violet
        if (label.includes('AI') || label.includes('LLM')) { colors.service.bg = '#0f4c3a'; colors.service.border = '#14b8a6'; } // Teal
        if (label.includes('Queue') || label.includes('Bus')) { colors.infra.bg = '#4a044e'; colors.infra.border = '#d946ef'; } // Fuchsia

        nodes.push({
            id,
            data: { label },
            position: { x, y },
            style: {
                background: colors[type].bg,
                color: '#f8fafc',
                border: `1px solid ${colors[type].border}`,
                width: 180,
                fontSize: '12px',
                fontWeight: 500,
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
            },
        });
    };

    // --- Core Infrastructure ---

    // Client
    addNode('client', 'Client (Web/Mobile)', 'client', 250, clientY);

    // CDN / DNS
    addNode('cdn', 'CDN / DNS (Cloudflare)', 'infra', 250, 60);
    edges.push({ id: 'e-client-cdn', source: 'client', target: 'cdn' });

    // Gateway
    addNode('gateway', 'API Gateway / Load Balancer', 'infra', 250, gatewayY);
    edges.push({ id: 'e-cdn-gateway', source: 'cdn', target: 'gateway' });

    // --- Heuristics & Modules ---

    // 1. Authentication (Almost always needed, but check)
    if (!p.includes('no auth') && !p.includes('static')) {
        addNode('auth-service', 'Auth Service (NextAuth)', 'service', currentX, serviceY);
        edges.push({ id: 'e-gw-auth', source: 'gateway', target: 'auth-service' });

        addNode('auth-db', 'User DB (PostgreSQL)', 'db', currentX, storageY);
        edges.push({ id: 'e-auth-db', source: 'auth-service', target: 'auth-db' });

        stack.push('NextAuth.js', 'PostgreSQL');
        features.push('JWT Authentication', 'OAuth Providers');
        schema += `model User {\n  id        String   @id @default(cuid())\n  email     String   @unique\n  password  String?\n  image     String?\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n}\n\n`;
        currentX += spacingX;
    }

    // 2. Real-time / Collaboration
    if (p.includes('chat') || p.includes('live') || p.includes('real-time') || p.includes('collab') || p.includes('socket')) {
        addNode('ws-server', 'WebSocket Server (Socket.io)', 'service', currentX, serviceY);
        edges.push({ id: 'e-gw-ws', source: 'gateway', target: 'ws-server' });

        addNode('redis', 'Redis (Pub/Sub & Cache)', 'infra', currentX, infraY);
        edges.push({ id: 'e-ws-redis', source: 'ws-server', target: 'redis' });

        stack.push('Socket.io', 'Redis');
        features.push('Real-time Bi-directional Communication', 'Ephemeral State Management');
        currentX += spacingX;
    }

    // 3. AI / LLM / Vector
    if (p.includes('ai') || p.includes('llm') || p.includes('gpt') || p.includes('bot') || p.includes('smart')) {
        addNode('ai-service', 'AI Orchestrator (LangChain)', 'service', currentX, serviceY);
        edges.push({ id: 'e-gw-ai', source: 'gateway', target: 'ai-service' });

        addNode('vector-db', 'Vector DB (Pinecone)', 'db', currentX, storageY);
        edges.push({ id: 'e-ai-vector', source: 'ai-service', target: 'vector-db' });

        addNode('llm-api', 'LLM Provider (OpenAI/Anthropic)', 'external', currentX + 50, serviceY - 60);
        edges.push({ id: 'e-ai-llm', source: 'ai-service', target: 'llm-api', animated: true, style: { strokeDasharray: '5,5' } });

        stack.push('LangChain', 'Pinecone', 'OpenAI API');
        features.push('Semantic Search', 'RAG Pipeline', 'Generative Responses');
        schema += `model Document {\n  id        String   @id @default(cuid())\n  content   String\n  vectorId  String\n  metadata  Json?\n}\n\n`;
        currentX += spacingX;
    }

    // 4. E-commerce / Payments
    if (p.includes('shop') || p.includes('store') || p.includes('buy') || p.includes('pay') || p.includes('subscription')) {
        addNode('order-service', 'Order & Payment Service', 'service', currentX, serviceY);
        edges.push({ id: 'e-gw-order', source: 'gateway', target: 'order-service' });

        addNode('product-db', 'Product DB (SQL)', 'db', currentX, storageY);
        edges.push({ id: 'e-order-db', source: 'order-service', target: 'product-db' });

        addNode('stripe', 'Stripe / PayPal', 'external', currentX + 50, serviceY - 60);
        edges.push({ id: 'e-order-stripe', source: 'order-service', target: 'stripe', animated: true });

        stack.push('Stripe', 'Prisma');
        features.push('Payment Processing', 'Order Management', 'Inventory Tracking');
        schema += `model Product {\n  id          String   @id @default(cuid())\n  name        String\n  price       Decimal\n  stock       Int\n}\n\nmodel Order {\n  id          String   @id @default(cuid())\n  userId      String\n  total       Decimal\n  status      String\n  paymentIntent String\n}\n\n`;
        currentX += spacingX;
    }

    // 5. Media / Storage
    if (p.includes('video') || p.includes('image') || p.includes('upload') || p.includes('file') || p.includes('stream')) {
        addNode('media-service', 'Media Processing Service', 'service', currentX, serviceY);
        edges.push({ id: 'e-gw-media', source: 'gateway', target: 'media-service' });

        addNode('s3', 'Object Storage (S3)', 'db', currentX, storageY);
        edges.push({ id: 'e-media-s3', source: 'media-service', target: 's3' });

        // If video specifically
        if (p.includes('video') || p.includes('stream')) {
            addNode('transcoder', 'Transcoder (FFmpeg/AWS Media)', 'infra', currentX, infraY);
            edges.push({ id: 'e-media-trans', source: 'media-service', target: 'transcoder' });
        }

        stack.push('AWS S3', 'Sharp/FFmpeg');
        features.push('File Uploads', 'Media Optimization', 'CDN Delivery');
        schema += `model Media {\n  id        String   @id @default(cuid())\n  url       String\n  type      String\n  size      Int\n}\n\n`;
        currentX += spacingX;
    }

    // 6. Background Jobs / Queues (for heavy tasks)
    if (p.includes('process') || p.includes('analyze') || p.includes('report') || p.includes('notification') || p.includes('email')) {
        addNode('worker', 'Worker Service', 'service', currentX, serviceY);
        // Workers often don't connect directly to gateway, but consume from queue. 
        // But for visual simplicity let's connect to gateway or show queue trigger.

        addNode('queue', 'Message Queue (RabbitMQ/SQS)', 'infra', currentX, infraY - 50);
        edges.push({ id: 'e-gw-queue', source: 'gateway', target: 'queue' });
        edges.push({ id: 'e-queue-worker', source: 'queue', target: 'worker', animated: true });

        stack.push('BullMQ', 'Redis');
        features.push('Asynchronous Processing', 'Job Scheduling', 'Reliable Delivery');
        currentX += spacingX;
    }

    // Fallback if empty
    if (nodes.length <= 3) {
        addNode('api-service', 'Core REST/GraphQL API', 'service', 250, serviceY);
        edges.push({ id: 'e-gw-core', source: 'gateway', target: 'api-service' });

        addNode('main-db', 'Primary Database', 'db', 250, storageY);
        edges.push({ id: 'e-core-db', source: 'api-service', target: 'main-db' });

        stack.push('Node.js', 'PostgreSQL');
        schema += `// Basic schema\nmodel Item {\n  id    String @id\n  name  String\n}\n`;
    }

    // Center the graph somewhat
    const totalWidth = currentX;
    const offset = (totalWidth / 2) - 250;
    // This is a naive centering, but ReactFlow controls usually handle user panning.
    // We could adjust positions here if needed.

    return { nodes, edges, stack, schema, description, features };
}
