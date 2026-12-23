export interface EngineeringDecision {
  title: string;
  detail: string;
  metric?: string;
}

export interface BenchmarkRow {
  label: string;
  value: string;
  note?: string;
}

export interface KeySourceFile {
  label: string;
  url: string;
}

export interface ProjectCaseStudy {
  slug: 'engram' | 'secure-file-share' | 'fairnet' | 'foobar' | 'zuma-ai';
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  headlineMetric: string;
  repoUrl: string;
  summary: string;
  problem: string;
  solution: string;
  architectureCaption: string;
  decisions: EngineeringDecision[];
  metrics: { label: string; value: string }[];
  visualProof: {
    title: string;
    subtitle: string;
    tableHeaders?: [string, string, string];
    rows?: BenchmarkRow[];
    snippetTitle?: string;
    snippet?: string;
    screenshotPath: string;
  };
  techStack: string[];
  keyFiles: KeySourceFile[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'engram',
    title: 'Engram — High-Performance Embedded Vector Database',
    shortTitle: 'Engram',
    category: 'Systems & Local AI',
    tagline:
      'Zero-dependency C++17 similarity search engine with AVX2/FMA SIMD vectorization, custom 32-byte alignment, and pybind11 bindings for local RAG.',
    headlineMetric: '314.2× faster · 0.0034s / 100k vectors',
    repoUrl: 'https://github.com/evyatarpaz/Engram',
    summary:
      'Embedded C++17 vector database exposed to Python via pybind11, achieving a 314.2× speedup over pure-Python linear scan on 100,000 128-dim vectors and powering an offline PDF RAG chat app.',
    problem:
      'Local and offline RAG pipelines either pay the operational overhead and network latency of client-server vector databases or suffer from slow pure-Python similarity scans over tens of thousands of dense embeddings.',
    solution:
      'Built an embedded, zero-external-dependency C++17 VectorIndex engine backed by a flat contiguous 32-byte aligned buffer, AVX2/FMA SIMD distance kernels, and binary disk persistence. Exposed it directly to Python via pybind11 and integrated it with sentence-transformers (all-MiniLM-L6-v2), pypdf, Ollama (llama3), and Streamlit for local PDF Q&A.',
    architectureCaption:
      'Layered flow from the Python RAG application through pybind11 marshaling into the AVX2-vectorized C++17 VectorIndex engine and 32-byte aligned contiguous memory buffer.',
    decisions: [
      {
        title: 'AVX2 + FMA SIMD Distance Kernel',
        detail:
          'calculate_squared_distance processes 8 float32 values per iteration using _mm256_fmadd_ps and returns squared Euclidean distance—skipping sqrt because monotonic ranking is preserved while avoiding expensive floating-point instructions.',
        metric: '8 floats / instruction',
      },
      {
        title: 'Custom 32-Byte AlignedAllocator & Dimension Padding',
        detail:
          'Implemented AlignedAllocator<T, 32> wrapping _mm_malloc/_mm_free (with GCC 15-compatible rebind and equality operators) and padded dimensions to multiples of 8 via (_dimension + 7) & ~7 with zero-padding so every _mm256_load_ps is aligned and in-bounds.',
        metric: '32-byte L1 alignment',
      },
      {
        title: 'Bounded Max-Heap Top-K & O(1) Swap-and-Pop Delete',
        detail:
          'search() maintains a bounded std::priority_queue for O(N log k) top-k retrieval without sorting all N distances. delete_vector() overwrites the target slot with the final padded vector and resizes down in O(1) without shifting memory.',
        metric: 'O(N log k) / O(1)',
      },
      {
        title: 'Direct Binary Persistence',
        detail:
          'save_index() and load_index() serialize _dimension, _padded_dimension, _count, and the raw padded float buffer directly to disk for fast offline reload without re-embedding documents.',
        metric: 'Raw binary format',
      },
    ],
    metrics: [
      { label: 'Engram (C++17 AVX2)', value: '0.0034s' },
      { label: 'Python Baseline', value: '1.0625s' },
      { label: 'Reported Speedup', value: '314.2×' },
      { label: 'Benchmark Scale', value: '100k × 128d' },
    ],
    visualProof: {
      title: 'Benchmark Results (tests/benchmark.py)',
      subtitle:
        'Single k-NN query over 100,000 random 128-dimensional vectors, verified alongside C++ unit tests in tests/test_core.cpp.',
      tableHeaders: ['Implementation', 'Query Time', 'Speedup'],
      rows: [
        { label: 'Python (NumPy/List)', value: '1.0625s', note: '1× baseline' },
        { label: 'Engram (C++17 AVX2 + FMA)', value: '0.0034s', note: '314.2× faster' },
      ],
      snippetTitle: 'Python API usage (from README.md)',
      snippet: `import engram

db = engram.VectorIndex(384)        # all-MiniLM-L6-v2 embeddings
db.add_vector(embedding)            # contiguous 32-byte aligned storage
results = db.search(query_vec, k=5) # O(N log k) max-heap top-k
db.save_index("data/book.bin")      # binary persistence`,
      screenshotPath: '/images/projects/engram.png',
    },
    techStack: [
      'C++17',
      'AVX2 & FMA SIMD',
      'STL',
      'pybind11 v2.11.1',
      'CMake 3.10+',
      'Python 3.8+',
      'NumPy',
      'Streamlit',
      'sentence-transformers',
      'pypdf',
      'Ollama (llama3)',
    ],
    keyFiles: [
      { label: 'include/VectorIndex.h', url: 'https://github.com/evyatarpaz/Engram/blob/main/include/VectorIndex.h' },
      { label: 'src/VectorIndex.cpp', url: 'https://github.com/evyatarpaz/Engram/blob/main/src/VectorIndex.cpp' },
      { label: 'src/engram_bindings.cpp', url: 'https://github.com/evyatarpaz/Engram/blob/main/src/engram_bindings.cpp' },
      { label: 'CmakeLists.txt', url: 'https://github.com/evyatarpaz/Engram/blob/main/CmakeLists.txt' },
      { label: 'app.py', url: 'https://github.com/evyatarpaz/Engram/blob/main/app.py' },
      { label: 'ingest_pdf.py', url: 'https://github.com/evyatarpaz/Engram/blob/main/ingest_pdf.py' },
      { label: 'tests/test_core.cpp', url: 'https://github.com/evyatarpaz/Engram/blob/main/tests/test_core.cpp' },
      { label: 'tests/benchmark.py', url: 'https://github.com/evyatarpaz/Engram/blob/main/tests/benchmark.py' },
    ],
  },
  {
    slug: 'secure-file-share',
    title: 'Secure One-Time File Share — Serverless AWS Platform',
    shortTitle: 'Secure File Share',
    category: 'Cloud, Serverless & Security',
    tagline:
      'Ephemeral, single-use file sharing on AWS provisioned declaratively via Terraform with zero-byte-proxy presigned S3 URLs and atomic DynamoDB locking.',
    headlineMetric: 'Zero-byte-proxy · Atomic single-use',
    repoUrl: 'https://github.com/evyatarpaz/Secure-File-Share-Service',
    summary:
      'Serverless AWS file-sharing platform provisioned with Terraform (AWS provider v6.22.1) featuring direct-to-S3 presigned URLs, atomic DynamoDB single-download enforcement, least-privilege IAM, and 24-hour S3 auto-expiration.',
    problem:
      'Sharing sensitive files over email or persistent cloud drives leaves long-lived copies across inboxes, application servers, and storage buckets. Naive server-side downloads also bottleneck API gateways and risk race-condition replays when links are fetched concurrently.',
    solution:
      'Architected a fully serverless, zero-byte-proxy platform on AWS using Terraform. File bytes upload and download directly between the browser and S3 via short-lived (300s) presigned URLs, while DynamoDB conditional writes atomically invalidate each link on first redemption and S3 lifecycle rules expire objects after 24 hours.',
    architectureCaption:
      'Separate static delivery (CloudFront + S3 website), control plane (API Gateway + Python 3.12 Lambdas + DynamoDB), and zero-byte-proxy data plane (direct browser-to-S3 presigned URLs).',
    decisions: [
      {
        title: 'Atomic Single-Use Enforcement via DynamoDB',
        detail:
          'GenerateDownloadLink runs an atomic conditional update (SET #s = "DOWNLOADED" WHERE #s = "ACTIVE", ReturnValues="ALL_NEW"). Concurrent redemption attempts fail with ConditionalCheckFailedException and return 403 Forbidden without race conditions.',
        metric: 'Atomic ACTIVE → DOWNLOADED',
      },
      {
        title: 'Zero-Byte-Proxy Presigned Data Plane',
        detail:
          'Upload and download Lambdas never handle file payloads. They enforce MAX_SIZE_BYTES (10 MB default) and issue 5-minute (300s) presigned S3 put_object / get_object URLs with ResponseContentDisposition and ResponseContentType overrides.',
        metric: '300s TTL · 10 MB max',
      },
      {
        title: 'Least-Privilege IAM Separation',
        detail:
          'Two isolated IAM roles enforce strict boundaries: upload_role permits only s3:PutObject and dynamodb:PutItem, while download_role permits only s3:GetObject, dynamodb:UpdateItem, and dynamodb:GetItem (plus CloudWatch Logs).',
        metric: 'Isolated R/W IAM roles',
      },
      {
        title: 'Abuse Controls & Declarative IaC',
        detail:
          'API Gateway enforces prod throttling (rate=5 req/s, burst=4) against Denial-of-Wallet spikes. DynamoDB uses PAY_PER_REQUEST billing, S3 enforces 1-day lifecycle expiration, CloudFront redirects to HTTPS, and Terraform templatefile() injects the live API URL into the frontend.',
        metric: 'rate=5 / burst=4 · 24h TTL',
      },
    ],
    metrics: [
      { label: 'Presigned URL TTL', value: '300s' },
      { label: 'Max Upload Size', value: '10 MB' },
      { label: 'S3 Lifecycle Expiry', value: '24 hrs' },
      { label: 'API Throttle (prod)', value: '5 r/s · b4' },
    ],
    visualProof: {
      title: 'API & Atomic State-Transition Contract',
      subtitle:
        'Control-plane endpoints and DynamoDB conditional state machine defined in backend/upload_handler/app.py and backend/download_handler/app.py.',
      tableHeaders: ['Operation', 'Endpoint / Rule', 'Behavior'],
      rows: [
        { label: 'Initiate Upload', value: 'POST /files', note: 'Writes status=ACTIVE, returns 300s PUT URL' },
        { label: 'First Download', value: 'GET /files?file_id=…', note: 'Atomic ACTIVE → DOWNLOADED, returns 300s GET URL' },
        { label: 'Replay / Race', value: 'GET /files?file_id=…', note: 'ConditionalCheckFailedException → 403 Forbidden' },
        { label: 'Auto-Expiration', value: 'S3 Lifecycle Rule', note: 'Objects expire automatically after 1 day' },
      ],
      snippetTitle: 'Atomic conditional write logic (download_handler)',
      snippet: `table.update_item(
    Key={'file_id': file_id},
    UpdateExpression='SET #s = :downloaded',
    ConditionExpression='#s = :active',
    ExpressionAttributeNames={'#s': 'status'},
    ExpressionAttributeValues={':active': 'ACTIVE', ':downloaded': 'DOWNLOADED'},
    ReturnValues='ALL_NEW',
)`,
      screenshotPath: '/images/projects/secure-file-share.png',
    },
    techStack: [
      'AWS S3',
      'AWS Lambda',
      'AWS API Gateway',
      'AWS DynamoDB',
      'AWS CloudFront',
      'AWS IAM',
      'CloudWatch Logs',
      'Terraform (aws v6.22.1)',
      'Python 3.12',
      'boto3',
      'Vanilla HTML/CSS/JS',
    ],
    keyFiles: [
      { label: 'backend/upload_handler/app.py', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/backend/upload_handler/app.py' },
      { label: 'backend/download_handler/app.py', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/backend/download_handler/app.py' },
      { label: 'infrastructure/main.tf', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/infrastructure/main.tf' },
      { label: 'infrastructure/api.tf', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/infrastructure/api.tf' },
      { label: 'infrastructure/iam.tf', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/infrastructure/iam.tf' },
      { label: 'infrastructure/cloudfront.tf', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/infrastructure/cloudfront.tf' },
      { label: 'infrastructure/frontend.tf', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/infrastructure/frontend.tf' },
      { label: 'frontend/index.html.tpl', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/frontend/index.html.tpl' },
      { label: 'frontend/script.js', url: 'https://github.com/evyatarpaz/Secure-File-Share-Service/blob/main/frontend/script.js' },
    ],
  },
  {
    slug: 'fairnet',
    title: 'FairNet — Fair Integral Network Flow Planner & Analyzer',
    shortTitle: 'FairNet',
    category: 'Distributed Systems & Graph Optimization',
    tagline:
      'Three-tier polyglot platform for designing directed capacity networks, computing Maximum & Fair Integral Flows, and visualizing edge utilization.',
    headlineMetric: '3-tier polyglot · Optimization engine',
    repoUrl: 'https://github.com/evyatarpaz/FairNet',
    summary:
      'End-to-end visual analyzer combining a React 19 + XYFlow graph editor, Node/Express 5 + MongoDB API (JWT & Google OAuth), and a decoupled Python microservice computing Maximum Flow, Fair Integral Flow, and Guaranteed Fair Flow.',
    problem:
      'Classical Maximum Flow optimizes aggregate throughput without regard to equity—often saturating convenient routes while starving critical edges in power grids, data centers, or crowd evacuation networks.',
    solution:
      'Built a three-tier platform where users interactively design directed capacity graphs, mark critical edges, and invoke a dedicated Python optimization engine to compute Maximum Flow, Fair Integral Flow, and Guaranteed Minimum-Percentage Fair Flow—persisting history and rendering utilization-scaled visual analytics.',
    architectureCaption:
      'React 19 + XYFlow client communicates via REST/JSON with the Express 5 + MongoDB orchestration API, which delegates CPU-bound integral flow optimization to the Python microservice on port 5001.',
    decisions: [
      {
        title: 'Decoupled 3-Tier Polyglot Architecture',
        detail:
          'Separated interactive graph state (React 19 + Vite 7 + @xyflow/react + localStorage snapshots), auth/persistence (Express 5 + Mongoose 8.13 + MongoDB 6.19 with JWT & Google OAuth 2.0), and CPU-bound optimization (Python microservice on SERVICE_URL, default port 5001).',
        metric: '3 decoupled tiers',
      },
      {
        title: 'Modular Multi-Phase Fair Flow Pipeline',
        detail:
          'Organized Service/algorithms/ into focused modules: auxiliary_network.py, bound_tightening.py, dual_chain.py, f_dec_min_checker.py, flow_with_lower_bounds.py, newton_dinkelbach.py, and slack_compactor.py—orchestrated by core/algorithm_controller.py.',
        metric: '7 algorithm modules',
      },
      {
        title: 'Utilization & Critical-Edge Visualization UX',
        detail:
          'ResultsGraph.jsx encodes realized utilization with scaled stroke widths and colors, isolates critical highlights strictly to isCritical edges, applies auto-fit scaling for large layouts, and runs perpendicular offset retries to avoid label collisions.',
        metric: 'Collision-aware SVG',
      },
      {
        title: 'Comprehensive Verification & Domain Demos',
        detail:
          'Service/tests/ covers phase 1–3 components, convergence, API contracts, max-flow/min-cost-flow/fair-flow reductions, and guaranteed smoke tests via run_tests.py. Includes built-in scenarios for Data Center, Power Grid, and Stadium Crowd routing.',
        metric: 'Phase 1–3 + contract tests',
      },
    ],
    metrics: [
      { label: 'Service Tiers', value: '3 (UI/API/Py)' },
      { label: 'Flow Modes', value: '3 Algorithms' },
      { label: 'Core Solver Modules', value: '7 Modules' },
      { label: 'Built-In Scenarios', value: '3 Domains' },
    ],
    visualProof: {
      title: 'API Flow Endpoints & Payload Contract',
      subtitle:
        'Verified REST endpoints and optimization output fields documented in FairNet README.md and Service/api/.',
      tableHeaders: ['Endpoint', 'Mode', 'Returned Metrics'],
      rows: [
        { label: 'POST /api/flow/maxflow', value: 'Maximum Flow', note: 'maxFlowValue + per-edge realized flows[]' },
        { label: 'POST /api/flow/fairflow', value: 'Fair Integral Flow', note: 'fairFlowValue, efficiency %, spread' },
        { label: 'POST /api/flow/fairflow/guaranteed', value: 'Guaranteed Min %', note: 'fairnessMetrics.guaranteedPct' },
      ],
      snippetTitle: 'localStorage snapshot keys & 3-tier API flow',
      snippet: `// Cached client keys for instant draft & Results rendering
fairnet_graph_draft    // nodes, edges, capacities, isCritical flags
fairnet_results_last   // latest computed Max / Fair Flow payload
fairnet_history_cache  // user's saved graph summaries from MongoDB`,
      screenshotPath: '/images/projects/fairnet.png',
    },
    techStack: [
      'React 19.1',
      'Vite 7.1',
      '@xyflow/react 12.8',
      'Node.js (ESM)',
      'Express 5.1',
      'MongoDB 6.19',
      'Mongoose 8.13',
      'Python 3',
      'JWT & Google OAuth 2.0',
      'Nodemailer',
    ],
    keyFiles: [
      { label: 'Service/fair_flow_algorithm_server.py', url: 'https://github.com/evyatarpaz/FairNet/blob/main/Service/fair_flow_algorithm_server.py' },
      { label: 'Service/core/algorithm_controller.py', url: 'https://github.com/evyatarpaz/FairNet/blob/main/Service/core/algorithm_controller.py' },
      { label: 'Service/algorithms/newton_dinkelbach.py', url: 'https://github.com/evyatarpaz/FairNet/blob/main/Service/algorithms/newton_dinkelbach.py' },
      { label: 'Service/algorithms/dual_chain.py', url: 'https://github.com/evyatarpaz/FairNet/blob/main/Service/algorithms/dual_chain.py' },
      { label: 'Service/algorithms/slack_compactor.py', url: 'https://github.com/evyatarpaz/FairNet/blob/main/Service/algorithms/slack_compactor.py' },
      { label: 'Server/app.js', url: 'https://github.com/evyatarpaz/FairNet/blob/main/Server/app.js' },
      { label: 'Front/my-app/src/pages/PlanPage.jsx', url: 'https://github.com/evyatarpaz/FairNet/blob/main/Front/my-app/src/pages/PlanPage.jsx' },
      { label: 'Front/my-app/src/pages/ResultsPage.jsx', url: 'https://github.com/evyatarpaz/FairNet/blob/main/Front/my-app/src/pages/ResultsPage.jsx' },
    ],
  },
  {
    slug: 'foobar',
    title: 'FooBar — Multi-Platform Social Network & C++ TCP Bloom Filter',
    shortTitle: 'FooBar',
    category: 'Full-Stack, Mobile & C++ Microservices',
    tagline:
      'Four-submodule social platform combining React web and native Android MVVM clients with a Node/MongoDB API and a multithreaded C++14 TCP Bloom Filter server.',
    headlineMetric: '4 submodules · C++14 TCP service',
    repoUrl: 'https://github.com/evyatarpaz/social-network-FooBar',
    summary:
      'Full-stack social network organized across four Git submodules: a Dockerized multithreaded C++14 TCP Bloom Filter microservice for malicious URL checking, Express + MongoDB REST API, React 18 web client, and offline-capable native Android app.',
    problem:
      'Modern social platforms must serve consistent experiences across web and mobile clients while preventing malicious or blacklisted URLs from propagating inside user posts—without coupling CPU-sensitive URL filtering tightly inside the Node.js event loop.',
    solution:
      'Split the system into four modular Git submodules. A standalone C++14 TCP server (port 5555) maintains a Bloom Filter bit array and accepts concurrent client connections via std::thread. The Node.js/Express MVC API (port 8080) communicates with it over raw TCP sockets (net.Socket), persisting social data in MongoDB and serving both React 18 and native Java 8 Android (MVVM + Room) clients.',
    architectureCaption:
      'React Web and native Android (Room + Retrofit) clients communicate via HTTP/JWT with Express MVC (:8080), which persists to MongoDB and validates URLs over raw TCP (:5555) against the Dockerized C++14 Bloom Filter.',
    decisions: [
      {
        title: 'Multithreaded C++14 TCP Bloom Filter Microservice',
        detail:
          'Listens on port 5555 and spawns a detached std::thread per incoming client socket (src/Tcp.cpp). Refactored around the Command pattern (ICommand: AddAddress, CheckAddress) with decoupled HashCode and InputManagement modules.',
        metric: 'std::thread per client',
      },
      {
        title: 'Raw TCP IPC from Node.js to C++',
        detail:
          'On startup, FooBar-Server/app.js opens a raw net.Socket to IP_ADDRESS_TCP:PORT_TCP, sends TCP_INIT to size the Bloom Filter and hash functions, loads blacklisted URLs from config, and checks post URLs over TCP before acceptance.',
        metric: 'Raw net.Socket (:5555)',
      },
      {
        title: 'Containerization, GoogleTest & CI/CD',
        detail:
          'FooBar-BloomFilter includes GoogleTest suites (bloom_filter_test.cpp, hash_code_test.cpp), a Dockerfile building inside gcc:latest, and GitHub Actions workflows automating CMake builds, tests, Docker image builds, and DockerHub publishing.',
        metric: 'Docker + GitHub Actions',
      },
      {
        title: 'Offline-First Android MVVM Client & React Web App',
        detail:
          'FooBar-Android-App (Java 8, SDK 34) pairs Retrofit 2.9 + Gson networking with Room 2.6 SQLite caching (AppDB, DAOs, custom TypeConverters), ViewBinding, and dark mode alongside the React 18 + Bootstrap 5 web client.',
        metric: 'Web + Android (Room)',
      },
    ],
    metrics: [
      { label: 'Git Submodules', value: '4 Repos' },
      { label: 'API Port (HTTP/JWT)', value: ':8080' },
      { label: 'BloomFilter Port (TCP)', value: ':5555' },
      { label: 'Android Target SDK', value: 'SDK 34' },
    ],
    visualProof: {
      title: 'Submodule Architecture & Protocol Map',
      subtitle:
        'Verified communication boundaries across the four repositories inside social-network-FooBar.',
      tableHeaders: ['Submodule', 'Protocol / Port', 'Core Stack'],
      rows: [
        { label: 'FooBar-BloomFilter', value: 'Raw TCP :5555', note: 'C++14, std::thread, CMake, GoogleTest, Docker' },
        { label: 'FooBar-Server', value: 'HTTP/REST :8080', note: 'Node.js, Express 4.18, Mongoose 8.2, JWT' },
        { label: 'FooBar-Web', value: 'HTTP + JSON', note: 'React 18.2, Router 6.22, Bootstrap 5.3' },
        { label: 'FooBar-Android-App', value: 'Retrofit + Room', note: 'Java 8, MVVM, Room 2.6, SwipeRefresh' },
      ],
      snippetTitle: 'Per-client TCP dispatch (FooBar-BloomFilter/src/Tcp.cpp)',
      snippet: `// Accept incoming connection from FooBar-Server and dispatch thread
thread clientThread(handleClient, client_sock);
clientThread.detach();`,
      screenshotPath: '/images/projects/foobar.png',
    },
    techStack: [
      'C++14',
      'POSIX TCP Sockets',
      'std::thread',
      'CMake',
      'GoogleTest',
      'Docker',
      'GitHub Actions',
      'Node.js',
      'Express 4.18',
      'MongoDB 6.3',
      'JWT',
      'React 18.2',
      'Java 8 (Android SDK 34)',
      'Room 2.6',
      'Retrofit 2.9',
    ],
    keyFiles: [
      { label: 'FooBar-BloomFilter/src/Tcp.cpp', url: 'https://github.com/evyatarpaz/bloomfilter-TCP-service/blob/main/src/Tcp.cpp' },
      { label: 'FooBar-BloomFilter/src/BloomFilter.cpp', url: 'https://github.com/evyatarpaz/bloomfilter-TCP-service/blob/main/src/BloomFilter.cpp' },
      { label: 'FooBar-BloomFilter/src/App.cpp', url: 'https://github.com/evyatarpaz/bloomfilter-TCP-service/blob/main/src/App.cpp' },
      { label: 'FooBar-BloomFilter/Dockerfile', url: 'https://github.com/evyatarpaz/bloomfilter-TCP-service/blob/main/Dockerfile' },
      { label: 'FooBar-Server/app.js', url: 'https://github.com/evyatarpaz/Foobar-server-Social-Media-Platform/blob/main/app.js' },
      { label: 'FooBar-Server/services/posts.js', url: 'https://github.com/evyatarpaz/Foobar-server-Social-Media-Platform/blob/main/services/posts.js' },
      { label: 'FooBar-Web/src/PostFeed/FeedPage/FeedPage.js', url: 'https://github.com/evyatarpaz/foobar-web-Social-Media-Platform/blob/main/src/PostFeed/FeedPage/FeedPage.js' },
      { label: 'FooBar-Android-App/.../db/database/AppDB.java', url: 'https://github.com/evyatarpaz/Foobar-android-Social-Media-Platform/blob/main/app/src/main/java/com/example/foobarpart2/db/database/AppDB.java' },
    ],
  },
  {
    slug: 'zuma-ai',
    title: 'Zuma AI Agents — Search, Stochastic Planning & Q-Learning',
    shortTitle: 'Zuma AI Agents',
    category: 'AI, Search & Reinforcement Learning',
    tagline:
      'Three-stage progression of autonomous Python agents evolving from deterministic A*/GBFS search to stochastic expected-reward planning and 50M-episode tabular Q-learning.',
    headlineMetric: '50M episodes · 0.15s policy load',
    repoUrl: 'https://github.com/evyatarpaz/Artificial_intelligence',
    summary:
      'Progressive AI suite tackling deterministic (Ex1), stochastic (Ex2), and model-free RL (Ex3) variants of Zuma, culminating in a compressed uint8 Q-learning policy achieving 52.8097 mean score over 5,000 episodes with 0.15s load time.',
    problem:
      'As game mechanics shift from deterministic transitions to probabilistic execution slips and unknown future ball distributions, exact state-space search breaks down—requiring fundamentally different planning and learning architectures.',
    solution:
      'Implemented three standalone Python agents tailored to each regime: a pruning A*/GBFS solver over (line, ammo) tuples (Ex1), an exact expected-reward controller over stochastic transition probabilities (Ex2), and a tabular Q-learning agent with memoized base-4 polynomial state encoding compressed into a lightweight .npz greedy action vector (Ex3).',
    architectureCaption:
      'Three-stage algorithmic progression from deterministic heuristic search (Ex1) through stochastic expected-value planning (Ex2) to compressed tabular Q-learning (Ex3).',
    decisions: [
      {
        title: 'Ex1 — Domain Pruning & Deduplication (A* / GBFS)',
        detail:
          'ZumaProblem subclasses AIMA search.Problem with state (line_tuple, ammo_tuple). Prunes unsolvable states whenever any active line color has < 3 combined balls across line + ammo, skips unnecessary ammo colors, deduplicates via seen, and collapses 3+ runs recursively.',
        metric: '37 benchmark problems',
      },
      {
        title: 'Ex2 — Exact Expected-Reward Controller',
        detail:
          'Models chosen_action_prob (intended vs. random slip), next_color_dist, and color_pop_prob. Controller evaluates potential_actions across all_states by weighting expected rewards by success and failure probabilities.',
        metric: '23 stochastic configs',
      },
      {
        title: 'Ex3 — Base-4 Encoding & 50M-Episode Q-Learning',
        detail:
          'Maps (line, ball) pairs to compact integers via memoized base-4 polynomial state_to_index. Trains a Q-table over 50,000,000 episodes (alpha=0.15, gamma=0.95, exponential epsilon decay 1.0 → 0.01, positive rewards scaled 10×).',
        metric: '50,000,000 episodes',
      },
      {
        title: 'Compact Policy Deployment (.npz uint8 Vector)',
        detail:
          'convert.py compresses the full floating-point Q-table into a uint8 argmax action vector stored as compressed .npz. Per q_table50mr10_vector.txt, policy load takes 0.15s and averages 52.8097 over 5,000 evaluation episodes.',
        metric: '0.15s load · 52.81 avg',
      },
    ],
    metrics: [
      { label: 'Ex1 Search Problems', value: '37' },
      { label: 'Ex2 Stochastic Configs', value: '23' },
      { label: 'Ex3 Training Episodes', value: '50M' },
      { label: 'Ex3 Policy Load / Avg', value: '0.15s / 52.81' },
    ],
    visualProof: {
      title: 'Three-Stage Evaluation Summary',
      subtitle:
        'Metrics extracted directly from Ex1/ex1_check.py, Ex2/test_ex2.py, and q_table50mr10_vector.txt.',
      tableHeaders: ['Stage', 'Algorithm', 'Verified Benchmark'],
      rows: [
        { label: 'Ex1 — Deterministic', value: 'A* & GBFS + Pruning', note: '37 Zuma search problems' },
        { label: 'Ex2 — Stochastic', value: 'Expected-Reward Controller', note: '23 configs (80 runs each in test_ex2.py)' },
        { label: 'Ex3 — RL Training', value: 'Tabular Q-Learning', note: '50M episodes · α=0.15, γ=0.95, ε: 1.0→0.01' },
        { label: 'Ex3 — Deployment', value: 'uint8 .npz Action Vector', note: '0.15s load · 52.8097 avg over 5,000 episodes' },
      ],
      snippetTitle: 'Logged Ex3 hyperparameters & artifact output',
      snippet: `episodes = 50_000_000   # positive rewards scaled 10x
alpha    = 0.15         # learning rate
gamma    = 0.95         # discount factor
epsilon  = 1.0 -> 0.01  # exponential exploration decay
# q_table50mr10_vector.txt -> 0.15s load, 52.8097 avg (5,000 episodes)`,
      screenshotPath: '/images/projects/zuma-ai.png',
    },
    techStack: ['Python 3', 'NumPy', 'Pandas', 'tabulate', 'Matplotlib', 'AIMA Search', 'Q-Learning'],
    keyFiles: [
      { label: 'Ex1/ex1.py', url: 'https://github.com/evyatarpaz/Artificial_intelligence/blob/main/Ex1/ex1.py' },
      { label: 'Ex1/ex1_check.py', url: 'https://github.com/evyatarpaz/Artificial_intelligence/blob/main/Ex1/ex1_check.py' },
      { label: 'Ex2/ex2.py', url: 'https://github.com/evyatarpaz/Artificial_intelligence/blob/main/Ex2/ex2.py' },
      { label: 'Ex2/test_ex2.py', url: 'https://github.com/evyatarpaz/Artificial_intelligence/blob/main/Ex2/test_ex2.py' },
      { label: 'Zuma Game – Reinforcement Learning AI/ex3.py', url: 'https://github.com/evyatarpaz/Artificial_intelligence/blob/main/Zuma%20Game%20%E2%80%93%20Reinforcement%20Learning%20AI/ex3.py' },
      { label: 'Zuma Game – Reinforcement Learning AI/convert.py', url: 'https://github.com/evyatarpaz/Artificial_intelligence/blob/main/Zuma%20Game%20%E2%80%93%20Reinforcement%20Learning%20AI/convert.py' },
      { label: 'Zuma Game – Reinforcement Learning AI/q_table50mr10_vector.txt', url: 'https://github.com/evyatarpaz/Artificial_intelligence/blob/main/Zuma%20Game%20%E2%80%93%20Reinforcement%20Learning%20AI/q_table50mr10_vector.txt' },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
