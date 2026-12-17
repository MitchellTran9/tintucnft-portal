export const INDEXED_BOFU_IDS = [
  'chatgpt',
  'claude',
  'grok',
  'perplexity',
  'deepseek',
  'manus',
  'cursor',
  'notion',
  'elevenlabs',
  'suno',
  'runway',
  'kling',
  'heygen',
  'canva',
  'adobe',
  'capcut',
  'figma',
  'autodesk',
  'gpm_login',
  'proxyscrape',
  'nordvpn',
  'expressvpn',
  'proton',
  'netflix',
  'youtube_premium',
  'spotify',
  'office_365',
  'google_one',
];

export const INDEXED_BOFU_SET = new Set(INDEXED_BOFU_IDS);

export const BOFU_SEO_CONTENT = {
  chatgpt: {
    retailPriceVi: '~20–25 USD/tháng (~510k–640k₫)',
    retailPriceEn: '$20–$25/mo solo USD billing',
    audienceVi:
      'Phù hợp cho marketer, phân tích viên dữ liệu và người viết kịch bản cần truy cập ổn định dòng GPT suy luận sâu, Deep Research, phân tích file Excel/PDF cỡ lớn và tạo hình ảnh trực tiếp ngay trong khung chat.',
    audienceEn:
      'Built for researchers, operators, and product teams relying on OpenAI frontier reasoning models, Deep Research synthesis, spreadsheet parsing, and native Canvas co-editing.',
    specsVi: [
      'Truy cập đầy đủ mô hình đa phương thức, Voice Mode và Deep Research báo cáo có trích dẫn.',
      'Chế độ Canvas tách khung soạn thảo văn bản dài hoặc refactor snippet code theo từng đoạn.',
      'Đọc hiểu bảng tính CSV/XLSX, vẽ biểu đồ phân tích cohort và trích xuất OCR từ ảnh chụp.',
      'Tùy chọn gói dùng chung tiết kiệm hoặc nâng cấp Workspace Team/Plus giữ nguyên lịch sử cá nhân.',
    ],
    specsEn: [
      'Full access to flagship reasoning tiers, Advanced Voice, and cited Deep Research runs.',
      'Split-pane Canvas workspace for iterative technical drafts and inline snippet revisions.',
      'Native Data Analysis interpreter for CSV/XLSX files, cohort charts, and OCR extraction.',
      'Choice between shared budget seats or dedicated workspace upgrades preserving private threads.',
    ],
    workflowsVi: [
      'Tổng hợp báo cáo đối thủ 15–20 nguồn web chỉ sau một lượt Deep Research.',
      'Làm sạch dữ liệu đơn hàng xuất từ CRM, tính tỷ lệ giữ chân khách và vẽ biểu đồ nhanh.',
      'Thiết lập Custom GPTs cố định giọng văn thương hiệu cho đội content nội bộ.',
    ],
    workflowsEn: [
      'Synthesize 20-source market landscape memos in a single Deep Research pass.',
      'Clean raw CRM exports, compute cohort retention metrics, and generate chart visuals.',
      'Build Custom GPTs enforcing strict brand tone guides for internal editorial contributors.',
    ],
    faqsVi: [
      {
        q: 'Gói Plus dùng chung và gói Team Workspace khác nhau thế nào?',
        a: 'Gói Plus tiết kiệm chi phí nhất cho tác vụ hỏi đáp hàng ngày, còn Team/Workspace tách riêng không gian làm việc, hạn chế chia sẻ lịch sử chat giữa các thành viên và giữ dữ liệu không dùng để huấn luyện mô hình.',
      },
      {
        q: 'Tài khoản nâng cấp chính chủ có mất dữ liệu cũ hay Custom GPT đã tạo không?',
        a: 'Không. Nếu bạn chọn gói nâng cấp trực tiếp trên email hiện tại hoặc Workspace riêng, toàn bộ lịch sử hội thoại, Memory và Custom GPT vẫn giữ nguyên 100%.',
      },
      {
        q: 'Hết lượt sử dụng mô hình suy luận cao cấp thì xử lý sao?',
        a: 'Hệ thống sẽ tự chuyển mượt sang mô hình tiêu chuẩn trong cùng khung chat để không ngắt mạch công việc, đến chu kỳ reset hạn mức sẽ mở lại bình thường.',
      },
    ],
    faqsEn: [
      {
        q: 'How do shared Plus seats differ from Team Workspace invites?',
        a: 'Shared Plus maximizes cost efficiency for casual prompts, while Team Workspace gives each member an isolated private chat sidebar and excludes conversations from model training.',
      },
      {
        q: 'Will upgrading my own email overwrite past conversations or Custom GPTs?',
        a: 'No. Upgrading an existing account or accepting a Workspace invite preserves all existing chat history, Memory entries, and saved Custom GPT configurations.',
      },
      {
        q: 'What happens when the high-tier reasoning quota hits its rolling cap?',
        a: 'Conversations automatically step down to the standard model in the same thread without losing context until your rolling window resets.',
      },
    ],
  },

  claude: {
    retailPriceVi: '~20 USD/tháng (~510k₫)',
    retailPriceEn: '$20/mo retail Pro seat',
    audienceVi:
      'Lựa chọn ưu tiên của lập trình viên backend/frontend, kiến trúc sư hệ thống và biên tập viên cần khả năng đọc hiểu codebase dài, viết văn phong tự nhiên ít sáo rỗng và dựng giao diện xem trước tức thì bằng Artifacts.',
    audienceEn:
      'Preferred by full-stack engineers and technical writers requiring disciplined instruction following, long-context document audits, and live React/HTML UI prototyping via Artifacts.',
    specsVi: [
      'Cửa sổ ngữ cảnh 200k+ tokens xử lý trọn bộ tài liệu đặc tả, hợp đồng hoặc nhiều module code.',
      'Tính năng Projects ghim sẵn bộ quy tắc và tài liệu tham chiếu cho từng dự án dài hơi.',
      'Artifacts dựng trước component giao diện, sơ đồ Mermaid và file SVG ngay cạnh khung chat.',
      'Hỗ trợ kết hợp Claude Code / extended thinking cho các bài toán debug kiến trúc nhiều bước.',
    ],
    specsEn: [
      '200k+ token context window ingests full technical specs, legal contracts, or multi-file repos.',
      'Claude Projects pin persistent style guides and reference codebases across every new thread.',
      'Interactive Artifacts render React components, Mermaid diagrams, and SVGs inline beside chat.',
      'Extended thinking traces step-by-step logic for intricate refactoring and bug root-cause hunts.',
    ],
    workflowsVi: [
      'Nạp toàn bộ quy chuẩn API vào một Project để sinh testcase và phát hiện thiếu sót edge-case.',
      'Dịch và biên tập bài viết kỹ thuật Anh–Việt giữ nguyên thuật ngữ chuyên ngành tự nhiên.',
      'Phác thảo nhanh dashboard quản trị bằng Artifacts trước khi đưa vào repo chính.',
    ],
    workflowsEn: [
      'Load OpenAPI specs into a Project to generate edge-case integration test suites automatically.',
      'Draft nuanced English–Vietnamese technical documentation without stiff machine phrasing.',
      'Prototype interactive UI widgets in Artifacts before committing production frontend code.',
    ],
    faqsVi: [
      {
        q: 'Giới hạn tin nhắn theo khung 5 giờ của Claude hoạt động ra sao?',
        a: 'Claude tính hạn mức động theo tổng độ dài ngữ cảnh đính kèm. Đóng gói các file liên quan vào Claude Projects và mở hội thoại mới khi xong từng đầu việc sẽ tiết kiệm quota gấp 2–3 lần.',
      },
      {
        q: 'Dùng tài khoản Claude cấp riêng có cần IP sạch ổn định không?',
        a: 'Có. Anthropic kiểm tra khá gắt IP datacenter dùng chung; bạn nên hạn chế đổi VPN liên tục hoặc chạy qua IP dân cư / ISP ổn định để tránh bị checkpoint xác minh lại.',
      },
      {
        q: 'Claude Sonnet và Opus trong cùng tài khoản nên chọn khi nào?',
        a: 'Sonnet nhanh và đủ mạnh cho 90% tác vụ code, viết lách hàng ngày; hãy chuyển sang Opus khi cần rà soát kiến trúc phức tạp hoặc suy luận nhiều tầng.',
      },
    ],
    faqsEn: [
      {
        q: 'How does Anthropic calculate the 5-hour rolling message window?',
        a: 'Usage scales with total thread length and attached files. Storing static references in Projects and starting fresh threads per task triples practical message volume.',
      },
      {
        q: 'Does Claude require a clean residential IP to avoid session checks?',
        a: 'Yes. Frequent switches across flagged datacenter VPN nodes can trigger re-verification; sticking to a steady clean IP keeps sessions uninterrupted.',
      },
      {
        q: 'When should I switch between Sonnet and Opus inside the same seat?',
        a: 'Sonnet handles daily coding and drafting quickly with higher throughput, while Opus is best reserved for deep architectural reviews and multi-hop reasoning.',
      },
    ],
  },

  grok: {
    retailPriceVi: '~30 USD/tháng SuperGrok (~760k₫)',
    retailPriceEn: '$30/mo SuperGrok direct tier',
    audienceVi:
      'Dành cho người săn tin nóng thời gian thực, phân tích xu hướng mạng xã hội X và team social media cần kết hợp tìm kiếm dòng sự kiện tức thời với khả năng tạo ảnh chân thực ít gò bó.',
    audienceEn:
      'Geared toward trend hunters, newsrooms, and social operators leveraging live X timeline indexing alongside fast photorealistic image generation.',
    specsVi: [
      'Truy vấn trực tiếp luồng thảo luận nóng theo giờ trên nền tảng X mà không chờ Google index.',
      'Chế độ DeepSearch tổng hợp các luồng tranh luận đa chiều và trích nguồn liên kết gốc.',
      'Bộ sinh ảnh tích hợp hỗ trợ chân dung, mockup sự kiện và banner phong cách báo chí ít kiểm duyệt.',
      'Tốc độ phản hồi thấp, tối ưu theo dõi các buổi ra mắt sản phẩm hoặc sự kiện công nghệ trực tiếp.',
    ],
    specsEn: [
      'Queries real-time X posts and breaking discussions hours before standard search engines index them.',
      'DeepSearch mode cross-checks conflicting community reports and surfaces primary link citations.',
      'Integrated Aurora image generation creates crisp editorial portraits and event visuals rapidly.',
      'Low-latency streaming answers tailored for tracking live keynotes and breaking tech announcements.',
    ],
    workflowsVi: [
      'Lọc nhanh các phản hồi thực tế của cộng đồng dev về một bản cập nhật SDK mới phát hành.',
      'Tạo ảnh minh họa sản phẩm công nghệ phong cách ảnh chụp studio cho bài tin 24h.',
      'Theo dõi từ khóa chủ đề ngách theo ngày để phát hiện ý tưởng nội dung sớm.',
    ],
    workflowsEn: [
      'Audit real developer sentiment on newly shipped SDK updates directly from X threads.',
      'Render clean studio-lit hardware visuals for rapid 24-hour breaking news coverage.',
      'Monitor niche hashtag velocity daily to spot emerging content angles ahead of competitors.',
    ],
    faqsVi: [
      {
        q: 'SuperGrok tách riêng trên grok.com khác gì gói đi kèm X Premium?',
        a: 'SuperGrok tập trung toàn bộ hạn mức chat, DeepSearch và tạo ảnh ở ngưỡng cao cho người dùng thuần AI trên web/app Grok, không bắt buộc bạn phải nuôi nick X hoạt động thường xuyên.',
      },
      {
        q: 'Dữ liệu X mà Grok đọc có chính xác 100% không?',
        a: 'Grok phản ánh đúng luồng bài đăng mới nhất trên X nên rất nhạy với tin tức nóng, tuy nhiên với số liệu quan trọng bạn vẫn nên bấm vào link nguồn trích dẫn để kiểm chứng chéo.',
      },
      {
        q: 'Có dùng được Grok trên cả trình duyệt máy tính lẫn điện thoại iOS/Android?',
        a: 'Có, chỉ cần đăng nhập cùng phiên tài khoản trên web grok.com hoặc ứng dụng di động là đồng bộ toàn bộ lịch sử hỏi đáp.',
      },
    ],
    faqsEn: [
      {
        q: 'How does standalone SuperGrok differ from X Premium bundling?',
        a: 'SuperGrok unlocks elevated chat, DeepSearch, and image quotas directly on grok.com without requiring an active public posting presence on X.',
      },
      {
        q: 'Should breaking claims surfaced from X be cross-verified?',
        a: 'Grok excels at immediate signal discovery, yet high-stakes facts should always be double-checked via the primary source links attached to each citation.',
      },
      {
        q: 'Does access sync seamlessly across desktop browsers and mobile apps?',
        a: 'Yes. Logging into grok.com or the iOS/Android app syncs your prompt history and saved visuals under one session.',
      },
    ],
  },

  perplexity: {
    retailPriceVi: '~20 USD/tháng (~510k₫)',
    retailPriceEn: '$20/mo Pro research plan',
    audienceVi:
      'Công cụ không thể thiếu cho chuyên viên SEO, nghiên cứu thị trường và học thuật muốn tra cứu mọi câu hỏi kèm trích dẫn từng câu, chọn được nhiều model AI ngay trong một nơi và xuất Spaces báo cáo có cấu trúc.',
    audienceEn:
      'Essential for SEO analysts, academic researchers, and strategists who demand inline footnoted citations, multi-model switching, and structured Deep Research briefs.',
    specsVi: [
      'Trả lời mọi truy vấn web trực tiếp kèm link nguồn đánh số từng đoạn dễ kiểm chứng.',
      'Cho phép chuyển đổi linh hoạt giữa Sonar, GPT, Claude và Reasoning ngay trong thanh tìm kiếm.',
      'Tải lên file PDF/CSV để đối chiếu số liệu nội bộ song song với dữ liệu web mới nhất.',
      'Perplexity Pages & Spaces biến chuỗi tìm kiếm thành trang báo cáo chia sẻ được chỉ bằng 1 cú nhấp.',
    ],
    specsEn: [
      'Every claim carries numbered inline web citations so analysts can audit source credibility.',
      'Model switcher toggles seamlessly between Sonar, GPT, Claude, and reasoning engines per query.',
      'Upload internal PDFs or CSVs to cross-reference private specs against fresh live web data.',
      'Spaces and Pages convert multi-turn research sessions into structured shareable brief reports.',
    ],
    workflowsVi: [
      'Kiểm chứng nguồn số liệu và trích dẫn bài gốc trước khi xuất bản bài chuyên sâu EEAT.',
      'Quét nhanh tài liệu kỹ thuật chính thức của đối thủ để lập bảng so sánh tính năng.',
      'Tổng hợp các nghiên cứu học thuật arXiv/PubMed theo chủ đề kèm tóm tắt luận điểm.',
    ],
    workflowsEn: [
      'Verify primary dates, benchmarks, and statistics before publishing authoritative editorial guides.',
      'Extract competitor pricing tiers and changelog updates across official documentation pages.',
      'Summarize academic papers and technical RFCs into structured executive bullet takeaways.',
    ],
    faqsVi: [
      {
        q: 'Perplexity Pro khác gì so với dùng ChatGPT Search miễn phí?',
        a: 'Perplexity tập trung chuyên sâu vào kiến trúc Search-First: mật độ trích dẫn từng câu cao hơn, chọn được nhiều nhà cung cấp mô hình và có bộ lọc riêng theo Academic / Social / Web.',
      },
      {
        q: 'Gói Pro có giới hạn số lần chạy Pro Search hoặc Research sâu mỗi ngày không?',
        a: 'Bản Pro mở tới hàng trăm lượt Pro Search nâng cao mỗi ngày, dư sức đáp ứng cường độ tra cứu liên tục của biên tập viên hoặc người làm nghiên cứu toàn thời gian.',
      },
      {
        q: 'Tôi có thể tắt tùy chọn thu thập dữ liệu huấn luyện trong cài đặt không?',
        a: 'Có. Trong mục Settings của tài khoản Perplexity Pro bạn chỉ cần gạt tắt AI Data Retention để đảm bảo các tài liệu tải lên chỉ phục vụ riêng phiên làm việc của mình.',
      },
    ],
    faqsEn: [
      {
        q: 'Why choose Perplexity Pro instead of standard search-enabled chatbots?',
        a: 'Perplexity is engineered Search-First with denser sentence-level citations, domain-specific filters (Academic, Web, Social), and side-by-side frontier model switching.',
      },
      {
        q: 'Is the daily Pro Search allowance enough for full-time research desks?',
        a: 'Yes. Pro accounts receive hundreds of enhanced searches per day alongside dedicated multi-step Research runs.',
      },
      {
        q: 'Can uploaded documents be excluded from model training?',
        a: 'Yes. Toggling off AI Data Retention inside account Settings ensures uploaded files stay confined to your private threads.',
      },
    ],
  },

  deepseek: {
    retailPriceVi: '~5–20 USD nạp API/Credit (~130k–510k₫)',
    retailPriceEn: '$5–$20 prepaid API/usage balance',
    audienceVi:
      'Dành cho kỹ sư phần mềm, nhà phát triển workflow tự động n8n/Python và doanh nghiệp muốn sức mạnh suy luận chuỗi tư duy (R1) hoặc sinh code (V3) với chi phí vận hành API rẻ hơn nhiều lần mặt bằng chung.',
    audienceEn:
      'Engineered for automation builders, n8n workflow engineers, and Python developers scaling high-volume R1 chain-of-thought reasoning and V3 coding pipelines at fraction-cent token rates.',
    specsVi: [
      'Cơ chế hiển thị toàn bộ chuỗi suy luận R1 giúp rà soát từng bước giải thuật toán và SQL.',
      'Context Caching giảm sâu đơn giá token lặp lại khi nhồi system prompt hoặc tài liệu dài.',
      'Tương thích chuẩn OpenAI SDK — chỉ đổi base_url và API key là chạy ngay trên script cũ.',
      'Hỗ trợ JSON Output nghiêm ngặt cho pipeline bóc tách dữ liệu hàng loạt không vỡ định dạng.',
    ],
    specsEn: [
      'Exposed R1 reasoning trace helps engineers audit multi-step math, SQL, and code logic.',
      'Automatic Context Caching slashes repeated system-prompt input costs on batch jobs.',
      'Drop-in OpenAI SDK compatibility—swap base_url and key to migrate existing scripts fast.',
      'Strict JSON mode keeps structured extraction pipelines deterministic across thousands of rows.',
    ],
    workflowsVi: [
      'Chạy cron phân loại và tóm tắt hàng nghìn phản hồi khách hàng qua n8n với chi phí gần như 0.',
      'Viết và tối ưu truy vấn SQL phức tạp hoặc script Python cào dữ liệu có xử lý ngoại lệ.',
      'Nhúng làm worker backend kiểm tra lỗi logic cho pipeline tự động hóa.',
    ],
    workflowsEn: [
      'Batch-classify thousands of raw support logs or catalog descriptions inside n8n workflows.',
      'Draft complex SQL window queries and resilient Python data transformation workers.',
      'Power automated QA verification steps without blowing monthly LLM API budgets.',
    ],
    faqsVi: [
      {
        q: 'Nên dùng bản chat web hay gói API Key tích hợp tự động hóa?',
        a: 'Nếu dùng tay để hỏi đáp code hãy chọn gói web/công cụ client; nếu chạy bot Telegram, n8n hoặc script hàng loạt 24/7 thì gói nạp API/Credit ổn định và tách bạch chi phí rõ ràng hơn.',
      },
      {
        q: 'Context Caching trên DeepSeek hoạt động tự động hay phải cấu hình?',
        a: 'Hoạt động tự động theo prefix giống nhau của system prompt, giúp giảm đáng kể chi phí khi bạn gửi hàng loạt request cùng bộ hướng dẫn cố định.',
      },
      {
        q: 'Nếu cần bảo mật tuyệt đối dữ liệu nội bộ thì triển khai thế nào?',
        a: 'Với dữ liệu nhạy cảm công ty, bạn nên tách riêng dữ liệu định danh trước khi gọi API công cộng hoặc chọn endpoint định tuyến riêng.',
      },
    ],
    faqsEn: [
      {
        q: 'Should I choose web chat access or prepaid API key credit?',
        a: 'Pick web/client access for interactive coding, or API credit when connecting automated Python scripts, n8n nodes, or batch pipelines.',
      },
      {
        q: 'Does Context Caching require special code changes?',
        a: 'No. Identical leading prompt prefixes cache automatically, lowering cost across high-volume batch calls.',
      },
      {
        q: 'Is OpenAI SDK drop-in compatibility fully supported?',
        a: 'Yes. Existing OpenAI client libraries work by pointing base_url to the DeepSeek endpoint with your issued API key.',
      },
    ],
  },

  manus: {
    retailPriceVi: '~39–199 USD/tháng (~1tr–5tr₫)',
    retailPriceEn: '$39–$199/mo task-credit plans',
    audienceVi:
      'Phù hợp cho founder, trưởng nhóm vận hành và chuyên viên phân tích cần một AI Agent tự hành biết tự mở trình duyệt sandbox, thu thập số liệu nhiều website, viết mã phân tích và xuất ra báo cáo hoặc file hoàn chỉnh.',
    audienceEn:
      'Designed for solo founders and ops leads delegating multi-step web research, sandboxed spreadsheet analysis, and end-to-end deliverable creation to an autonomous browser agent.',
    specsVi: [
      'Thực thi nhiệm vụ bất đồng bộ trong máy ảo sandbox riêng: tự duyệt web, chạy script và tải file.',
      'Theo dõi trực quan từng bước Agent đang mở trang nào, gõ lệnh gì qua giao diện timeline.',
      'Xuất đầu ra hoàn chỉnh dưới dạng file CSV, báo cáo HTML tương tác hoặc slide trình bày.',
      'Tiết kiệm hàng giờ thao tác lặp khi nghiên cứu bảng giá đối thủ hoặc lập kế hoạch dự án.',
    ],
    specsEn: [
      'Executes long tasks asynchronously inside an isolated virtual sandbox with browser and shell access.',
      'Live replay timeline inspects every URL visited, shell step run, and intermediate artifact.',
      'Outputs finished deliverables including clean CSV datasets, interactive HTML reports, or decks.',
      'Automates tedious multi-tab competitor price audits and procurement comparison sheets.',
    ],
    workflowsVi: [
      'Giao 1 lệnh để Agent tự khảo sát 15 phần mềm SaaS, trích bảng giá và xuất Excel so sánh.',
      'Tạo trang landing báo cáo tương tác kèm biểu đồ từ tệp số liệu bán hàng thô.',
      'Nghiên cứu danh sách hội nghị, nhà cung cấp B2B theo khu vực kèm thông tin liên hệ công khai.',
    ],
    workflowsEn: [
      'Delegate a 15-vendor SaaS pricing sweep and receive a formatted comparison spreadsheet back.',
      'Turn raw CSV survey exports into a clean interactive HTML stakeholder briefing page.',
      'Compile public B2B vendor shortlists filtered by region, stack, and compliance criteria.',
    ],
    faqsVi: [
      {
        q: 'Manus AI tiêu tốn credit theo tiêu chí gì?',
        a: 'Credit phụ thuộc độ dài và số bước sandbox Agent phải chạy (mở nhiều tab web, sửa lỗi script nhiều vòng sẽ tốn nhiều credit hơn tác vụ gọn). Nên viết prompt rõ định dạng file đầu ra ngay từ đầu.',
      },
      {
        q: 'Agent đang chạy có cần giữ máy tính bật liên tục không?',
        a: 'Không. Toàn bộ phiên chạy nằm trên hạ tầng cloud của Manus nên bạn có thể tắt trình duyệt và quay lại tải kết quả khi xong.',
      },
      {
        q: 'Nên gửi mật khẩu hay thẻ thanh toán cho Manus tự thao tác không?',
        a: 'Tuyệt đối không. Hãy chỉ dùng AI Agent cho các tác vụ nghiên cứu thông tin công khai và xử lý tệp dữ liệu đã ẩn thông tin nhạy cảm.',
      },
    ],
    faqsEn: [
      {
        q: 'How do task credits get consumed inside Manus?',
        a: 'Credit usage scales with task complexity and browser/shell iterations. Clear output specs and bounded scopes help maximize tasks per credit pack.',
      },
      {
        q: 'Do I have to keep my browser tab open while a task runs?',
        a: 'No. Execution runs remotely in cloud sandboxes—you can close the tab and download completed files later.',
      },
      {
        q: 'Can Manus export structured spreadsheets alongside narrative reports?',
        a: 'Yes. Finished runs regularly bundle clean CSV/XLSX tables alongside summarized markdown or HTML briefs.',
      },
    ],
  },

  cursor: {
    retailPriceVi: '~20 USD/tháng Pro (~510k₫)',
    retailPriceEn: '$20/mo Pro developer tier',
    audienceVi:
      'Vũ khí chủ lực của lập trình viên web/app và người làm Vibe Coding muốn AI hiểu toàn bộ cấu trúc thư mục repo, tự động sửa đồng thời nhiều file qua Composer/Agent và gợi ý Tab autocomplete chuẩn ngữ cảnh.',
    audienceEn:
      'The daily IDE cockpit for software engineers and Vibe Coders who need multi-file Agent edits, codebase-wide semantic indexing, and predictive Tab completions.',
    specsVi: [
      'Tab Autocomplete dự đoán cả đoạn sửa tiếp theo lẫn vị trí con trỏ nhảy sang file khác.',
      'Chế độ Agent / Composer tự đọc cấu trúc repo, tạo file mới, chỉnh code và chạy test terminal.',
      'Chọn tự do model đầu bảng (Claude Sonnet, GPT, Gemini) ngay trong cùng trình soạn thảo.',
      'Tương thích toàn bộ extension, phím tắt và cấu hình có sẵn của hệ sinh thái VS Code.',
    ],
    specsEn: [
      'Cursor Tab predicts multi-line diffs and next cursor jump locations across open files.',
      'Agent mode indexes the repository, edits multiple modules together, and runs verification CLI steps.',
      'Built-in model picker switches between frontier Claude, GPT, and Gemini coding engines.',
      'Imports VS Code extensions, keybindings, themes, and devcontainer workflows seamlessly.',
    ],
    workflowsVi: [
      'Dựng trọn vẹn tính năng CRUD từ schema database đến component frontend chỉ qua mô tả tự nhiên.',
      'Nâng cấp hoặc refactor thư viện cũ hàng loạt file nhưng vẫn kiểm tra từng dòng diff trước khi Apply.',
      'Gắn tài liệu SDK bên ngoài bằng `@Docs` để AI viết đúng chuẩn API phiên bản mới nhất.',
    ],
    workflowsEn: [
      'Scaffold complete features from backend schema updates through responsive frontend components.',
      'Refactor legacy modules across dozens of files with clear line-by-line diff review.',
      'Pin external documentation via @Docs so generated snippets strictly match current SDK signatures.',
    ],
    faqsVi: [
      {
        q: 'Nâng cấp Cursor Pro qua bot có dùng tiếp được các extension VS Code không?',
        a: 'Hoàn toàn bình thường. Cursor phát triển trên nền VS Code nên toàn bộ extension, ESLint, Prettier và terminal cấu hình sẵn đều chạy nguyên vẹn.',
      },
      {
        q: 'Sự khác biệt giữa gói Pro cấp riêng và dùng chung IDE là gì?',
        a: 'Tài khoản cấp riêng đảm bảo bảo mật toàn bộ mã nguồn dự án qua Privacy Mode và không bị chung hạn mức Fast Request với người lạ.',
      },
      {
        q: 'Hết lượt Fast Request trong tháng thì Cursor có bị khóa không?',
        a: 'Không bị khóa; IDE chuyển sang hàng đợi Slow Request hoặc chế độ auto miễn phí để bạn vẫn code liên tục, hoặc nạp thêm hạn mức linh hoạt.',
      },
    ],
    faqsEn: [
      {
        q: 'Do my existing VS Code extensions and settings keep working in Cursor Pro?',
        a: 'Yes. Cursor imports your VS Code extensions, keybindings, and terminal profiles on first launch.',
      },
      {
        q: 'Why choose a private seat for commercial software repositories?',
        a: 'A dedicated seat keeps Privacy Mode settings isolated and prevents shared Fast Request queue depletion across strangers.',
      },
      {
        q: 'Can I still code if monthly Fast Requests run out?',
        a: 'Yes. Cursor seamlessly falls back to Slow Queue or auto-routed completions rather than locking the editor.',
      },
    ],
  },

  notion: {
    retailPriceVi: '~10–18 USD/tháng Plus + AI (~260k–460k₫)',
    retailPriceEn: '$10–$18/mo Plus + AI add-on',
    audienceVi:
      'Dành cho team vận hành nội dung, quản trị dự án cá nhân và công ty nhỏ cần kết hợp kho dữ liệu quan hệ (Database), wiki chuẩn hóa SOP và trợ lý Notion AI hỏi đáp trực tiếp trên toàn bộ tài liệu nội bộ.',
    audienceEn:
      'Ideal for content studios, product squads, and ops managers combining relational databases, company wikis, and AI Q&A grounded in workspace documentation.',
    specsVi: [
      'Không giới hạn block nội dung và lịch sử khôi phục phiên bản 30–90 ngày cho trang nhóm.',
      'Notion AI Q&A tìm câu trả lời chính xác từ hàng trăm ghi chú, biên bản họp và SOP nội bộ.',
      'Tạo bảng database liên kết đa chiều, Kanban, Timeline và Notion Forms thu thập dữ liệu.',
      'Hỗ trợ API chính thức đồng bộ bài viết tự động ra website hoặc ứng dụng bên ngoài.',
    ],
    specsEn: [
      'Unlimited team blocks paired with 30-to-90-day version history recovery across workspace pages.',
      'Workspace AI Q&A extracts verified answers across meeting notes, specs, and internal SOP wikis.',
      'Relational databases with Kanban, Timeline, Calendar, and integrated Notion Forms views.',
      'Clean REST API supports automated CMS publishing and two-way CRM synchronization.',
    ],
    workflowsVi: [
      'Xây dựng hệ thống CMS lưu bản thảo bài viết, quản lý trạng thái duyệt và tự động đẩy ra web.',
      'Tự động tóm tắt biên bản cuộc họp thành danh sách việc cần làm gán theo từng nhân sự.',
      'Tạo trang cổng thông tin khách hàng (Client Portal) chia sẻ tiến độ gọn gàng.',
    ],
    workflowsEn: [
      'Operate a structured headless CMS database syncing reviewed editorial articles straight to production.',
      'Turn messy meeting transcripts into assigned action items and sprint tracker properties.',
      'Publish clean passwordless Client Portals tracking deliverables and SOP onboarding.',
    ],
    faqsVi: [
      {
        q: 'Gói Notion Plus thường và bản kèm Notion AI khác nhau điểm nào?',
        a: 'Notion Plus mở khóa không giới hạn upload file, chart và lịch sử trang cho team; muốn dùng AI Q&A và tự động điền cột trong database bạn cần chọn gói tích hợp thêm Notion AI.',
      },
      {
        q: 'Dữ liệu trang trong Workspace cũ có bị ảnh hưởng khi nâng cấp không?',
        a: 'Không. Toàn bộ trang, database và API Integration token hiện có trên workspace đều được giữ nguyên trạng thái.',
      },
      {
        q: 'Notion có giới hạn kích thước mỗi file đính kèm trên bản Plus không?',
        a: 'Bản miễn phí giới hạn 5 MB/file, còn khi nâng cấp lên gói Plus bạn có thể tải trực tiếp file media và PDF dung lượng lớn không bị bóp 5 MB.',
      },
    ],
    faqsEn: [
      {
        q: 'Is Notion AI included inside standard Notion Plus?',
        a: 'Standard Plus removes block and 5 MB upload limits; workspace-wide Q&A and AI autofill properties require selecting a plan bundled with the Notion AI add-on.',
      },
      {
        q: 'Will existing API tokens or databases break upon seat upgrade?',
        a: 'No. Existing pages, relational rollups, and Notion Integration API keys remain completely intact.',
      },
      {
        q: 'Can guests view shared boards without paying per guest seat?',
        a: 'Yes. Notion Plus supports generous external guest collaborators on top of full workspace members.',
      },
    ],
  },

  elevenlabs: {
    retailPriceVi: '~11–22 USD/tháng (~280k–560k₫)',
    retailPriceEn: '$11–$22/mo Starter/Creator pricing',
    audienceVi:
      'Tiêu chuẩn hàng đầu cho người làm YouTube Faceless, kênh Shorts/Reels đa ngôn ngữ và podcaster muốn giọng đọc AI giàu cảm xúc, ngắt nghỉ tự nhiên hoặc clone giọng nói riêng phục vụ lồng tiếng tự động.',
    audienceEn:
      'The industry benchmark for faceless YouTube creators, audiobook producers, and localization teams needing expressive neural narration, voice cloning, and automated dubbing.',
    specsVi: [
      'Bộ máy Flash v2.5 và Multilingual v2 đọc tiếng Việt, tiếng Anh mượt mà, ít bị ngang.',
      'Instant & Professional Voice Cloning tái tạo sắc thái giọng riêng chỉ từ mẫu thu âm ngắn.',
      'Studio lồng tiếng dài (Projects) chỉnh cao độ, ngắt nhịp từng câu và xuất WAV/MP3 chất lượng cao.',
      'API Text-to-Speech độ trễ thấp dễ kết nối vào pipeline dựng video tự động bằng FFmpeg/Python.',
    ],
    specsEn: [
      'Multilingual v2 and Flash v2.5 engines deliver natural cadence in English, Vietnamese, and 25+ languages.',
      'Voice Cloning captures custom timbre and pacing for consistent channel presenter identity.',
      'Long-form Projects studio enables sentence-level pacing control and high-bitrate WAV/MP3 exports.',
      'Low-latency TTS REST API plugs straight into automated Python/FFmpeg video pipelines.',
    ],
    workflowsVi: [
      'Xuất voice-over chuẩn truyền hình cho video tin tức 9:16 và video phân tích 16:9.',
      'Lồng tiếng tự động video gốc tiếng Việt sang tiếng Anh (AI Dubbing) giữ nguyên tông giọng.',
      'Tạo hiệu ứng âm thanh nền (SFX Generator) cho đoạn chuyển cảnh nhanh gọn.',
    ],
    workflowsEn: [
      'Produce studio-grade narration tracks for vertical short explainers and deep-dive documentaries.',
      'Dub existing native tutorials into English or Spanish while retaining speaker vocal warmth.',
      'Generate bespoke transition sound effects directly inside the same dashboard.',
    ],
    faqsVi: [
      {
        q: 'Giọng đọc tiếng Việt trên ElevenLabs chọn model nào tự nhiên nhất?',
        a: 'Nên ưu tiên Eleven Multilingual v2 hoặc Flash v2.5 kèm chỉnh nhẹ stability quanh 0.45–0.55 và viết dấu câu rõ ràng để câu văn lên xuống tự nhiên.',
      },
      {
        q: 'Gói Creator trả phí có được quyền sử dụng thương mại trên YouTube/TikTok không?',
        a: 'Có. Các gói trả phí của ElevenLabs cấp đầy đủ quyền khai thác thương mại cho video đăng tải mạng xã hội và quảng cáo sản phẩm.',
      },
      {
        q: 'Số ký tự (credits) hàng tháng có cộng dồn sang tháng sau không?',
        a: 'Tùy hạng gói tại thời điểm triển khai của hãng; thông thường ký tự được cấp mới theo chu kỳ tháng nên bạn nên dồn lịch thu âm các tập video theo tuần.',
      },
    ],
    faqsEn: [
      {
        q: 'Which ElevenLabs model handles multi-accent and Vietnamese scripts best?',
        a: 'Eleven Multilingual v2 and Flash v2.5 offer the cleanest pronunciation when paired with natural punctuation and balanced stability.',
      },
      {
        q: 'Do paid tiers include commercial YouTube and ad monetization rights?',
        a: 'Yes. Commercial licensing covers social monetization, client voiceovers, and promotional ads.',
      },
      {
        q: 'Can ElevenLabs audio be called programmatically via API?',
        a: 'Yes. Accounts include API access for automated TTS rendering inside custom video generators.',
      },
    ],
  },

  suno: {
    retailPriceVi: '~10–30 USD/tháng (~260k–760k₫)',
    retailPriceEn: '$10–$30/mo Pro & Premier plans',
    audienceVi:
      'Dành cho nhà sáng tạo video cần kho nhạc nền không dính gậy bản quyền, kênh nhạc lo-fi/podcast và làm TVC cần ca khúc trọn vẹn giai điệu, giọng hát và lời Việt/Anh đồng bộ chỉ sau vài chục giây.',
    audienceEn:
      'Built for content creators, ad editors, and podcasters generating royalty-safe intro jingles, instrumental beds, and full vocal tracks without Content ID claims.',
    specsVi: [
      'Cấp quyền thương mại (Commercial License) hợp lệ cho toàn bộ bài hát tạo ra trong gói Pro.',
      'Chế độ Custom Mode tách riêng khung lời bài hát [Verse]/[Chorus] và mô tả nhạc cụ chi tiết.',
      'Tách Stem (giọng hát & nhạc nền riêng) giúp remix hoặc làm nhạc nền video không lấn tiếng nói.',
      'Tính năng Extend & Cover giữ nguyên giai điệu gốc khi kéo dài bài nhạc sang 4–5 phút.',
    ],
    specsEn: [
      'Pro subscription grants commercial ownership rights for monetized videos and client ads.',
      'Custom Mode separates structured [Verse]/[Chorus] lyrics from granular genre and tempo tags.',
      'Stem separation splits vocals from instrumentals so voiceovers never clash with background music.',
      'Extend and Covers preserve motif continuity across multi-minute mixes and alternate arrangements.',
    ],
    workflowsVi: [
      'Sáng tác đoạn jingle 15 giây mang dấu ấn riêng cho phần mở đầu kênh YouTube.',
      'Tạo list nhạc Lo-Fi / Synthwave sạch bản quyền dùng làm nền cho video hướng dẫn dài.',
      'Tạo nhạc bắt trend ngắn cho chiến dịch quảng bá sản phẩm mới trên Reels/TikTok.',
    ],
    workflowsEn: [
      'Compose custom 15-second channel intro stingers that build instant audience recall.',
      'Render clean ambient or electronic instrumental tracks for long-form software tutorials.',
      'Split vocal stems cleanly to keep upbeat hook energy underneath talking-head narration.',
    ],
    faqsVi: [
      {
        q: 'Nhạc tạo từ bản miễn phí có được bật kiếm tiền YouTube không?',
        a: 'Theo quy định của Suno, chỉ bài hát được sinh ra khi tài khoản đang ở gói Pro hoặc Premier trả phí mới có quyền sở hữu thương mại; bản Free thuộc quyền hãng và không được kiếm tiền.',
      },
      {
        q: 'Suno hát tiếng Việt có bị lơ lớ không?',
        a: 'Khi dùng bản mô hình mới với phần lời viết chuẩn dấu, tránh từ viết tắt và ghi rõ thể loại Acoustic/Ballad/Rap, Suno phát âm tiếng Việt rất rõ chữ.',
      },
      {
        q: 'Tải file tách beat (Instrumental) có làm giảm chất lượng âm thanh không?',
        a: 'Tùy chọn Instrumental trực tiếp hoặc tách stem ngay trên Suno giữ nguyên băng tần sạch giúp dễ ghép hậu kỳ và nén chuẩn -14 LUFS.',
      },
    ],
    faqsEn: [
      {
        q: 'Can tracks created on a free account be monetized commercially?',
        a: 'No. Only songs generated while actively subscribed to Pro or Premier include commercial rights according to Suno licensing terms.',
      },
      {
        q: 'How can I make background music sit cleanly behind a spoken narrator?',
        a: 'Check the Instrumental toggle before generating—or extract stems afterward—to avoid competing mid-range vocals.',
      },
      {
        q: 'Does Suno support exporting uncompressed WAV audio?',
        a: 'Yes. Paid plans allow downloading full WAV masters alongside compressed MP3 previews.',
      },
    ],
  },

  runway: {
    retailPriceVi: '~15–95 USD/tháng (~380k–2.4tr₫)',
    retailPriceEn: '$15–$95/mo Standard to Unlimited',
    audienceVi:
      'Phù hợp cho video editor, nhà làm phim ngắn AI và chuyên viên motion graphics cần kiểm soát chính xác chuyển động máy quay, chuyển ảnh tĩnh thành cảnh quay mượt và xóa/thay vật thể trong video quay thật.',
    audienceEn:
      'Tailored for filmmakers, VFX generalists, and commercial motion editors requiring granular camera path controls, image-to-video continuity, and video-to-video restyling.',
    specsVi: [
      'Mô hình Gen-3/Gen-4 giữ đồng nhất hình dáng nhân vật và ánh sáng qua nhiều cảnh cắt.',
      'Camera Control điều hướng máy quay xoay ngang, dolly zoom hoặc pan mượt mà đúng ý đạo diễn.',
      'Motion Brush khoanh vùng chỉ cho phép nước, mây hoặc tóc chuyển động trong khi nền đứng yên.',
      'Bộ công cụ Inpainting & Act-One thay phông, xóa chi tiết thừa và gắn biểu cảm khuôn mặt thật.',
    ],
    specsEn: [
      'Gen-3 and Gen-4 engines maintain subject geometry and lighting consistency across multi-shot cuts.',
      'Camera Control directs precise pan, tilt, roll, and dolly trajectories along keyframes.',
      'Motion Brush isolates movement strictly to selected zones such as water, smoke, or fabric.',
      'Integrated Inpainting and Act-One tools handle object removal and facial performance driving.',
    ],
    workflowsVi: [
      'Thổi hồn chuyển động điện ảnh cho 5–8 tấm ảnh key visual thành trailer sản phẩm 30 giây.',
      'Tạo B-roll tương lai hoặc cận cảnh vi mô phục vụ bản tin công nghệ khi thiếu footage gốc.',
      'Đồng bộ biểu cảm người thật sang nhân vật 3D qua Act-One cho video storytelling.',
    ],
    workflowsEn: [
      'Animate static key-visual stills into a cohesive 30-second commercial teaser sequence.',
      'Render futuristic B-roll cutaways to cover narration gaps when studio camera footage is scarce.',
      'Drive stylized 3D character performances cleanly from a single webcam reference take.',
    ],
    faqsVi: [
      {
        q: 'Nên tạo video trực tiếp từ chữ (Text-to-Video) hay từ ảnh (Image-to-Video)?',
        a: 'Luôn ưu tiên Image-to-Video: hãy chốt 1 khung ảnh đầu thật đẹp trước rồi đưa vào Runway tạo chuyển động để kiểm soát bố cục và tránh biến dạng mặt.',
      },
      {
        q: 'Gói trả phí có bỏ logo watermark Runway góc video không?',
        a: 'Có. Toàn bộ gói trả phí xuất clip sạch 100% không watermark và hỗ trợ nâng độ phân giải lên 4K.',
      },
      {
        q: 'Hết credit giữa tháng nhưng vẫn cần render thì sao?',
        a: 'Tài khoản gói Unlimited cho phép chuyển sang chế độ Explore không giới hạn lượt (tốc độ hàng đợi chậm hơn Fast credit) hoặc mua gói nạp thêm trực tiếp.',
      },
    ],
    faqsEn: [
      {
        q: 'Is Image-to-Video more reliable than raw Text-to-Video?',
        a: 'Yes. Locking composition via a crisp still frame first dramatically lowers distortion and gives tight control over art direction.',
      },
      {
        q: 'Do paid Runway plans export clean footage without watermarks?',
        a: 'Yes. All paid tiers render watermark-free clips ready for commercial NLE timelines.',
      },
      {
        q: 'What does Camera Control add over generic prompts?',
        a: 'Dedicated horizontal, vertical, zoom, and tilt sliders produce predictable cinematic motion rather than random drifting.',
      },
    ],
  },

  kling: {
    retailPriceVi: '~10–37 USD/tháng (~260k–950k₫)',
    retailPriceEn: '$10–$37/mo Standard/Pro subscriptions',
    audienceVi:
      'Sức mạnh hàng đầu cho đội dựng TVC thương mại điện tử và video storytelling nhờ khả năng mô phỏng vật lý thực tế (chất lỏng, vải bay, chuyển động tay chân phức tạp) và ghép đầu/cuối khung hình mượt.',
    audienceEn:
      'Excels for e-commerce product showcase editors and storytellers needing realistic cloth/fluid physics, natural human hand motion, and dual keyframe start-to-end transitions.',
    specsVi: [
      'Start & End Frame khóa cùng lúc ảnh đầu và ảnh kết giúp tạo hiệu ứng chuyển cảnh biến hình liền mạch.',
      'Chế độ Lip-Sync đồng bộ khẩu hình nhân vật theo file thoại MP3/WAV tải lên.',
      'Chuyển động giải phẫu người và tương tác vật lý giữ form chắc, ít bị biến dạng tay ngón.',
      'Chế độ Pro 1080p xuất khung hình sắc nét cho cả tỷ lệ dọc 9:16 và ngang 16:9.',
    ],
    specsEn: [
      'Start & End Frame locks both opening and closing stills for seamless morphing shot transitions.',
      'Native Lip-Sync aligns character mouth shapes directly to uploaded voiceover audio files.',
      'Strong physical realism handles flowing fabric, splashes, and human gestures with minimal warping.',
      'Pro 1080p mode renders crisp vertical 9:16 and widescreen 16:9 masters ready for social ads.',
    ],
    workflowsVi: [
      'Chuyển đổi cảnh quay người mẫu cầm sản phẩm từ ảnh chụp studio thành clip quảng cáo 10 giây.',
      'Dùng tính năng Virtual Try-On ghép trang phục mới lên người mẫu ảnh cho shop thời trang.',
      'Nối hai góc máy khác nhau bằng Start–End Frame để cắt ghép video review không giật.',
    ],
    workflowsEn: [
      'Turn static e-commerce product photography into dynamic 5–10 second showcase clips.',
      'Connect two camera angles cleanly with Start-and-End keyframe interpolation.',
      'Drive localized product presenter dialogue via direct Lip-Sync voice uploads.',
    ],
    faqsVi: [
      {
        q: 'Kling AI và Runway Gen-3 nên ưu tiên cái nào cho clip bán hàng?',
        a: 'Kling thường xử lý tốt hơn chuyển động cơ thể, chất liệu vải và nối cảnh Start–End Frame mượt; trong khi Runway mạnh về chỉnh Camera Control và hiệu ứng trường ảnh trừu tượng.',
      },
      {
        q: 'Chế độ Pro trên Kling khác Standard ở điểm nào?',
        a: 'Chế độ Pro dùng số bước khử nhiễu cao hơn, giảm hiện tượng nhòe khi vật thể di chuyển nhanh và mở khóa tính năng gắn khung hình kết thúc.',
      },
      {
        q: 'Thời gian chờ render một clip 5 giây dài khoảng bao lâu?',
        a: 'Trên gói trả phí có hàng đợi ưu tiên (Fast Queue), mỗi clip 5–10 giây thường hoàn thành sau khoảng 1 đến 3 phút tùy tải máy chủ.',
      },
    ],
    faqsEn: [
      {
        q: 'When does Kling outperform other AI video engines?',
        a: 'Kling shines at realistic human motion, natural garment drape, and exact Start-to-End frame transitions in commercial product reels.',
      },
      {
        q: 'Does Professional Mode improve fast-motion sharpness?',
        a: 'Yes. Pro Mode runs higher-quality inference steps and unlocks Start & End keyframe locks for cleaner motion.',
      },
      {
        q: 'Can clips be generated natively in vertical 9:16 for Reels and TikTok?',
        a: 'Yes. Select 9:16 aspect ratio directly before generation to skip destructive side cropping.',
      },
    ],
  },

  heygen: {
    retailPriceVi: '~29–89 USD/tháng (~740k–2.2tr₫)',
    retailPriceEn: '$29–$89/mo Creator & Team plans',
    audienceVi:
      'Giải pháp tối ưu cho bộ phận đào tạo nhân sự, chuyên gia marketing đa quốc gia và nhà bán hàng muốn nhân bản Avatar nói chuyện giống hệt mình hoặc dịch video gốc sang hàng chục ngôn ngữ có khớp khẩu hình.',
    audienceEn:
      'Purpose-built for corporate L&D teams, global SaaS marketers, and educators producing scalable digital-twin presenter videos and lip-synced multilingual translations.',
    specsVi: [
      'Digital Twin tạo bản sao nhân vật giữ nguyên thần thái, cử chỉ tay và giọng nói thật của bạn.',
      'Video Translate dịch video gốc sang trên 40 ngôn ngữ kèm chỉnh sửa khẩu hình môi trùng khớp.',
      'Trình chỉnh sửa cảnh dạng slide ghép chữ, slide bài giảng và nhân vật chỉ trong trình duyệt.',
      'Xuất file độ phân giải 1080p/4K sạch watermark kèm phụ đề SRT/ASS tách rời.',
    ],
    specsEn: [
      'Custom Digital Twin avatars replicate your likeness, hand gestures, and vocal cadence at scale.',
      'AI Video Translate dubs footage into 40+ languages with realistic visual lip synchronization.',
      'Slide-style timeline pairs on-screen bullets, screen captures, and avatar cutouts effortlessly.',
      'Exports watermark-free 1080p/4K MP4 masters alongside matching caption tracks.',
    ],
    workflowsVi: [
      'Chuyển kịch bản bài blog thành video MC dẫn bản tin trong 5 phút mà không cần set đèn quay phim.',
      'Dịch loạt video hướng dẫn khách hàng sang tiếng Anh, Nhật, Hàn giữ nguyên người thuyết trình.',
      'Cá nhân hóa video chào mừng hàng loạt khách hàng B2B theo tên công ty tự động.',
    ],
    workflowsEn: [
      'Convert weekly written newsletters into talking-head presenter updates without setting up cameras.',
      'Localize onboarding academies across English, Japanese, and Spanish using one recorded take.',
      'Automate personalized B2B outreach intros driven from spreadsheet prospect lists.',
    ],
    faqsVi: [
      {
        q: 'Quay video mẫu để huấn luyện Avatar riêng trên HeyGen cần dài bao lâu?',
        a: 'Chỉ cần quay 2–5 phút trong điều kiện đủ sáng, phông nền tĩnh và đọc tự nhiên, sau đó hệ thống sẽ xử lý thành Avatar cá nhân dùng lại mãi mãi.',
      },
      {
        q: 'Video Translate có hỗ trợ dịch từ tiếng Việt sang tiếng Anh tự nhiên không?',
        a: 'Có. HeyGen nhận diện rất tốt thoại tiếng Việt thu âm rõ và tái tạo khẩu hình tiếng Anh mượt kèm giữ nguyên tông giọng của người nói.',
      },
      {
        q: 'Gói Creator trả phí có giới hạn độ dài tối đa của mỗi video xuất không?',
        a: 'Bản Creator không còn bị giới hạn cứng 1 phút như bản Free mà cho phép dựng các video bài giảng dài tới nhiều phút liên tục.',
      },
    ],
    faqsEn: [
      {
        q: 'How much footage is needed to train a custom Personal Avatar?',
        a: 'A clean 2-to-5-minute well-lit video recording is enough to build a reusable presenter twin.',
      },
      {
        q: 'Does Video Translate keep the original speaker voice tone?',
        a: 'Yes. Voice cloning preserves speaker timbre while re-rendering lip frames to fit the target language.',
      },
      {
        q: 'Are HeyGen Creator exports watermark-free?',
        a: 'Yes. Paid tiers export clean 1080p/4K MP4 files without the HeyGen corner watermark.',
      },
    ],
  },

  canva: {
    retailPriceVi: '~15 USD/tháng hoặc 1.3tr₫/năm',
    retailPriceEn: '$15/mo or $120/yr Pro seat',
    audienceVi:
      'Công cụ thiết kế hằng ngày cho chủ shop online, team social media và văn phòng cần kho hàng triệu template sẵn, tách nền 1 chạm, đổi kích thước hàng loạt và đồng bộ bộ nhận diện Brand Kit không cần học Photoshop.',
    audienceEn:
      'The daily visual workstation for social media managers, online sellers, and office teams needing 100M+ stock assets, 1-click Background Remover, Brand Kits, and Magic Resize.',
    specsVi: [
      'Magic Switch chuyển đổi 1 thiết kế sang đủ kích thước Instagram, TikTok, Banner Web trong 2 giây.',
      'Background Remover tách nền ảnh sản phẩm, chân dung tốc độ cao và Magic Eraser xóa vật thể.',
      'Brand Kit lưu cố định font chữ thương hiệu, bảng màu hex và logo cho cả đội dùng chung.',
      'Kho >100 triệu ảnh stock, icon vector, nhạc nền và font tiếng Việt bản quyền sạch.',
    ],
    specsEn: [
      'Magic Switch converts one master creative into Stories, YouTube thumbnails, and web banners instantly.',
      'One-click Background Remover & Magic Eraser handle crisp e-commerce product cutouts.',
      'Centralized Brand Kits lock company fonts, hex palettes, and logos for consistent output.',
      'Unlocks 100M+ premium photos, vector illustrations, fonts, and motion templates.',
    ],
    workflowsVi: [
      'Thiết kế đồng bộ 20 ảnh thumbnail bài viết và slide Carousel Facebook trong 30 phút.',
      'Tách nền ảnh chụp hàng loạt sản phẩm thương mại điện tử ghép vào khung khuyến mãi.',
      'Xuất file PDF in ấn hệ màu CMYK chuẩn cho catalogue và card visit.',
    ],
    workflowsEn: [
      'Batch-produce 20 matching blog thumbnails and social carousel decks inside 30 minutes.',
      'Strip messy backdrops from product snapshots for clean marketplace listing graphics.',
      'Export print-ready CMYK PDFs with bleed margins directly from browser layouts.',
    ],
    faqsVi: [
      {
        q: 'Nâng cấp Canva Pro bằng link mời Team/Edu có lộ thiết kế cá nhân cho người khác không?',
        a: 'Không. Theo mặc định mọi thiết kế bạn tạo ở trạng thái Private chỉ mình bạn nhìn thấy, trừ khi bạn chủ động bấm nút Share với thành viên trong nhóm.',
      },
      {
        q: 'Tôi có giữ lại toàn bộ các file đã thiết kế từ trước khi nâng cấp không?',
        a: 'Có. Mọi thiết kế nằm nguyên trên email chính chủ của bạn, chỉ mở khóa thêm toàn bộ tính năng Pro gắn biểu tượng vương miện.',
      },
      {
        q: 'Canva Pro có tải được file SVG nền trong suốt không?',
        a: 'Có, gói Pro mở khóa xuất PNG nền trong suốt (Transparent Background) và file vector SVG sắc nét.',
      },
    ],
    faqsEn: [
      {
        q: 'Can other members of a Canva Pro team see my private designs?',
        a: 'No. Every project defaults to Private until you explicitly share viewing or editing access.',
      },
      {
        q: 'Do my existing Free projects stay intact after upgrading?',
        a: 'Yes. All folders and past designs remain on your account with Pro crown assets unlocked.',
      },
      {
        q: 'Does Canva Pro export transparent PNG and vector SVG files?',
        a: 'Yes. Both Transparent Background PNG and clean SVG vector exports are enabled.',
      },
    ],
  },

  adobe: {
    retailPriceVi: '~59.99 USD/tháng (~1.5tr₫)',
    retailPriceEn: '$59.99/mo Creative Cloud All Apps',
    audienceVi:
      'Bộ công cụ tiêu chuẩn toàn cầu cho designer chuyên nghiệp, studio nhiếp ảnh và dựng phim cần đủ Photoshop (kèm Generative Fill), Premiere Pro, After Effects, Illustrator cùng dung lượng đồng bộ Creative Cloud.',
    audienceEn:
      'The professional creative suite for studios, photographers, and video editors running Photoshop Generative Fill, Premiere Pro, After Effects, and Illustrator with cloud sync.',
    specsVi: [
      'Trọn bộ hơn 20 phần mềm Creative Cloud bản quyền chính chủ kèm 100GB–1TB Cloud Storage.',
      'Photoshop Generative Fill / Expand sử dụng Adobe Firefly sáng tạo chi tiết trực tiếp trên layer.',
      'Premiere Pro & After Effects tích hợp Text-Based Editing bóc tách phụ đề và xóa khoảng lặng.',
      'Cập nhật liên tục các bản vá bảo mật và plugin mới nhất trực tiếp qua app Creative Cloud.',
    ],
    specsEn: [
      'Includes 20+ desktop and mobile apps via official Creative Cloud launcher plus cloud sync.',
      'Photoshop Generative Fill & Expand render non-destructive edits trained on licensed Adobe Stock.',
      'Premiere Pro Text-Based Editing streamlines dialogue cuts alongside After Effects motion.',
      'Receives day-one performance patches, GPU codec updates, and Adobe Fonts synchronization.',
    ],
    workflowsVi: [
      'Hậu kỳ ảnh sản phẩm thương mại và mở rộng khung hình banner bằng Generative Fill không lộ vết.',
      'Dựng video YouTube dài trong Premiere kết hợp đồ họa chuyển động xuất từ After Effects.',
      'Thiết kế bao bì, logo vector chuẩn in ấn trên Illustrator với kho Adobe Fonts tích hợp.',
    ],
    workflowsEn: [
      'Retouch studio product shots and extend banner margins seamlessly with Generative Fill.',
      'Edit multi-cam YouTube episodes in Premiere linked via Dynamic Link to After Effects.',
      'Deliver print-ready vector packaging and brand systems using synced Adobe Fonts.',
    ],
    faqsVi: [
      {
        q: 'Gói Adobe Creative Cloud cấp chính chủ có bật được Firefly Generative Fill không?',
        a: 'Có. Tài khoản bản quyền chính chủ kết nối thẳng máy chủ Adobe nên toàn bộ tính năng Firefly AI, Generative Fill và Camera Raw AI hoạt động đầy đủ.',
      },
      {
        q: 'Một gói đăng ký cài đặt và đăng nhập được trên bao nhiêu thiết bị?',
        a: 'Theo chuẩn Creative Cloud bạn cài được trên nhiều máy và kích hoạt sử dụng đồng thời tối đa 2 thiết bị (Windows/macOS), chuyển đổi máy dễ dàng chỉ bằng 1 lần đăng xuất.',
      },
      {
        q: 'Nếu đã cài sẵn bản crack trước đó trên máy thì cần làm gì?',
        a: 'Bạn nên chạy Adobe Creative Cloud Cleaner Tool gỡ sạch file host/crack cũ trước khi đăng nhập tài khoản bản quyền mới để tránh xung đột lỗi bản quyền.',
      },
    ],
    faqsEn: [
      {
        q: 'Does Generative Fill in Photoshop work with this Creative Cloud plan?',
        a: 'Yes. Official licensing authenticates straight against Adobe Cloud so Firefly Generative credits run natively.',
      },
      {
        q: 'How many computers can stay activated at once?',
        a: 'Creative Cloud permits concurrent activation on up to 2 machines (Windows or macOS) with instant device switching.',
      },
      {
        q: 'What should I clean if cracked Adobe builds were previously installed?',
        a: 'Run Adobe Creative Cloud Cleaner Tool and clear blocked hosts entries so official licensing verifies cleanly.',
      },
    ],
  },

  capcut: {
    retailPriceVi: '~9.99–19.99 USD/tháng (~250k–510k₫)',
    retailPriceEn: '$9.99–$19.99/mo Pro editor tier',
    audienceVi:
      'Lựa chọn số 1 của nhà sáng tạo TikTok, Reels, YouTube Shorts và KOC muốn dựng clip nhanh: tự động bóc phụ đề karaoke chính xác tiếng Việt, làm mịn da/bóp dáng nhẹ, xóa nhiễu mic và dùng kho hiệu ứng Pro.',
    audienceEn:
      'Built for TikTok, Reels, and YouTube Shorts creators wanting instant Vietnamese/English auto-captions, voice isolation, beauty retouching, and Pro motion effects.',
    specsVi: [
      'Auto Captions nhận diện giọng nói tiếng Việt và tiếng Anh tự động, tùy chỉnh hiệu ứng highlight chữ.',
      'Kho hiệu ứng, chuyển cảnh, bộ lọc màu và nhãn dán gắn mác Pro mở khóa toàn bộ.',
      'Vocal Isolation tách sạch tạp âm quạt, xe cộ và làm rõ tiếng nói thu bằng điện thoại.',
      'Đồng bộ project qua CapCut Cloud giữa điện thoại, máy tính Windows và macOS.',
    ],
    specsEn: [
      'Auto Captions transcribes fast spoken hooks and applies dynamic word-by-word highlights.',
      'Full access to Pro transitions, LUT color filters, optical flow slow-mo, and motion stickers.',
      'Voice Isolation cleans room echo and street noise from mobile mic recordings in one click.',
      'Cloud project sync shares edits cleanly between mobile apps and Windows/macOS desktop.',
    ],
    workflowsVi: [
      'Biến 1 video nói chuyện dài 5 phút thành 3 clip Shorts 9:16 có phụ đề nổi bật chữ vàng.',
      'Tách nền video talking-head không cần phông xanh để chèn slide/B-roll phía sau.',
      'Tạo nhịp cắt tự động khớp beat nhạc trending cho video review sản phẩm.',
    ],
    workflowsEn: [
      'Slice a 5-minute podcast clip into punchy vertical Shorts with styled kinetic subtitles.',
      'Use AI Auto Cutout to place talking-head commentary neatly over product screen demos.',
      'Apply Optical Flow frame interpolation and loudness normalization before posting.',
    ],
    faqsVi: [
      {
        q: 'Bản miễn phí giờ bị gắn Pro vào nhiều hiệu ứng và Auto Captions, bản Pro mở hết chứ?',
        a: 'Đúng. Khi nâng cấp CapCut Pro toàn bộ tính năng từng bị khóa nhãn Pro như Auto Captions, Smooth Slow-Mo, AI Stylize, Remove Flicker và xuất video sạch không giới hạn đều mở khóa.',
      },
      {
        q: 'Xuất video ở độ phân giải 4K 60fps trên máy tính có ổn định không?',
        a: 'Có. CapCut Desktop tận dụng tốt GPU phần cứng giúp render clip 4K 60fps rất nhanh và cho phép chọn codec H.264/HEVC tùy nền tảng đăng.',
      },
      {
        q: 'Tài khoản CapCut Pro đăng nhập cùng lúc trên PC và điện thoại được không?',
        a: 'Có, bạn đăng nhập đồng thời được trên cả phiên bản PC Desktop lẫn app iOS/Android để tiện chuyển bản dựng khi di chuyển.',
      },
    ],
    faqsEn: [
      {
        q: 'Does CapCut Pro unlock Auto Captions and export without Pro paywalls?',
        a: 'Yes. All Pro-badged effects, Vocal Isolation, Smooth Slow-Mo, and unlimited Auto Captions export cleanly.',
      },
      {
        q: 'Can I share one CapCut Pro login between desktop and mobile?',
        a: 'Yes. Signing into both CapCut Desktop and iOS/Android apps unlocks Pro features across devices.',
      },
      {
        q: 'Does CapCut support 4K 60fps hardware-accelerated export?',
        a: 'Yes. Desktop builds leverage GPU encoding for crisp 4K 60fps MP4 renders.',
      },
    ],
  },

  figma: {
    retailPriceVi: '~15–20 USD/tháng (~380k–510k₫)',
    retailPriceEn: '$15–$20/mo Professional Design seat',
    audienceVi:
      'Môi trường cộng tác chuẩn mực cho UI/UX Designer, Product Manager và team Frontend cần thiết kế Design System nhiều biến thể, tạo Prototype tương tác, Dev Mode đọc thông số CSS/Tailwind và lưu không giới hạn file dự án.',
    audienceEn:
      'The collaborative UI/UX standard for product teams building variable Design Systems, interactive prototypes, and pixel-accurate Dev Mode handoffs to frontend engineers.',
    specsVi: [
      'Không giới hạn file thiết kế, trang nội dung (Pages) và Team Library dùng chung toàn dự án.',
      'Dev Mode hiển thị trực tiếp mã CSS, Tailwind, iOS/Android và đo khoảng cách chuẩn cho dev.',
      'Variables & Auto Layout xử lý giao diện Responsive Dark/Light Mode mượt mà chỉ 1 bộ token.',
      'Lịch sử phiên bản đầy đủ giúp khôi phục bất kỳ màn hình nào khi thiết kế bị sửa nhầm.',
    ],
    specsEn: [
      'Unlimited Figma files, pages, and shared Team component libraries across client projects.',
      'Dev Mode exposes inspectable CSS, Tailwind classes, spacing tokens, and exportable SVGs.',
      'Variables and Auto Layout maintain synchronized Dark/Light theme design tokens cleanly.',
      'Unlimited version history lets teams branch and restore any milestone snapshot safely.',
    ],
    workflowsVi: [
      'Thiết kế hệ thống UI Kit dùng chung cho cả app mobile lẫn web portal đa ngôn ngữ.',
      'Xây dựng Prototype bấm chuyển màn hình thử nghiệm trải nghiệm người dùng trước khi code.',
      'Bàn giao design cho lập trình viên cắt HTML/CSS nhanh gấp đôi nhờ Dev Mode.',
    ],
    workflowsEn: [
      'Maintain unified Dark/Light component tokens spanning marketing sites and SaaS web apps.',
      'Ship clickable interactive flows for stakeholder usability reviews prior to sprint coding.',
      'Hand off clean SVG icons and Tailwind spacing values straight to frontend teams via Dev Mode.',
    ],
    faqsVi: [
      {
        q: 'Gói Figma Professional có bao gồm luôn quyền truy cập Dev Mode cho lập trình viên?',
        a: 'Với tài khoản Design Full Seat trên Figma Pro, bạn mở khóa trọn bộ tính năng thiết kế, Team Library, Variables và quyền xem thông số code trong Dev Mode.',
      },
      {
        q: 'Bản miễn phí giới hạn 3 file/3 page khá chật, nâng lên Pro xử lý thế nào?',
        a: 'Gói Professional gỡ bỏ hoàn toàn trần 3 file và cho phép tạo bao nhiêu file dự án, page và component library tùy nhu cầu team.',
      },
      {
        q: 'File đang vẽ sẵn trên tài khoản Starter miễn phí có kéo sang bản Pro được không?',
        a: 'Được. Bạn chỉ cần di chuyển dự án vào Team nâng cấp hoặc nâng cấp trực tiếp trên tài khoản hiện tại để giữ nguyên mọi frame và comment.',
      },
    ],
    faqsEn: [
      {
        q: 'Does a Full Design seat include inspecting Dev Mode specs?',
        a: 'Yes. Full Design seats on Professional teams include full authoring tools, libraries, and Dev Mode inspection.',
      },
      {
        q: 'How does Professional solve the 3-file free Starter ceiling?',
        a: 'It lifts page and file limits across the team workspace and enables shared reusable component libraries.',
      },
      {
        q: 'Can existing Starter drafts be moved into the upgraded workspace?',
        a: 'Yes. Move drafts directly into your Professional team project without losing vector history or comments.',
      },
    ],
  },

  autodesk: {
    retailPriceVi: '~1.900–3.000 USD/năm (~48tr–76tr₫)',
    retailPriceEn: '$1,900–$3,000/yr official solo license',
    audienceVi:
      'Giải pháp tối ưu ngân sách cho kỹ sư xây dựng, kiến trúc sư, sinh viên đồ họa và studio thiết kế cần bản quyền sạch AutoCAD, Revit, Civil 3D, 3ds Max hoặc Maya ổn định, không lo mã độc hay lỗi văng file khi render nặng.',
    audienceEn:
      'Built for CAD engineers, BIM architects, and 3D studios who need genuine AutoCAD, Revit, Civil 3D, 3ds Max, or Maya access free from malware risks and cracked render crashes.',
    specsVi: [
      'Cấp quyền sử dụng sạch trên Autodesk Account chính chủ — không dùng file patch/keygen độc hại.',
      'Hỗ trợ đầy đủ dòng AutoCAD, Revit, 3ds Max, Maya, Inventor, Civil 3D tùy nhu cầu chuyên môn.',
      'Lưu bản vẽ DWG/RVT chuẩn sạch không dính thông báo "Produced by an Autodesk Educational Product" (gói thương mại) hoặc đảm bảo đồng bộ ổn định.',
      'Cài trực tiếp bộ cài gốc tải từ trang chủ manage.autodesk.com kèm các bản hotfix mới nhất.',
    ],
    specsEn: [
      'Clean official Autodesk Account entitlement installed straight from manage.autodesk.com.',
      'Supports AutoCAD, Revit, Civil 3D, Inventor, 3ds Max, and Maya depending on studio seat scope.',
      'Eliminates keylogger Trojans and random viewport crashes common in patched desktop cracks.',
      'Full compatibility with standard DWG, RVT, FBX, and cloud collaboration file formats.',
    ],
    workflowsVi: [
      'Triển khai bản vẽ kỹ thuật 2D/3D, hồ sơ kết cấu BIM trong AutoCAD & Revit không bị crash giữa chừng.',
      'Dựng hình kiến trúc nội thất 3ds Max và xuất cảnh phối kết nối đồng bộ plugin render V-Ray/Corona.',
      'Mở và chỉnh sửa file tổng thầu gửi về đảm bảo đúng phông chữ và layer tiêu chuẩn.',
    ],
    workflowsEn: [
      'Draft 2D/3D construction deliverables and BIM coordination sheets reliably in AutoCAD and Revit.',
      'Model architectural interiors in 3ds Max paired smoothly with commercial V-Ray or Corona plugins.',
      'Exchange clean DWG and RVT files across general contractors with zero compatibility hiccups.',
    ],
    faqsVi: [
      {
        q: 'Cài đặt bản quyền Autodesk thông qua link chính hãng hay bộ cài riêng?',
        a: '100% tải và cài đặt trực tiếp từ cổng chính thức manage.autodesk.com bằng tài khoản cá nhân của bạn, hoàn toàn không chỉnh sửa file hệ thống.',
      },
      {
        q: 'Nếu máy từng cài AutoCAD/Revit crack thì cần xử lý sao trước khi kích hoạt?',
        a: 'Cần gỡ sạch bản cũ, xóa thư mục FlexNet/ADSK licensing cũ và gỡ chặn domain Autodesk trong file hosts để phần mềm nhận bản quyền mới sạch sẽ.',
      },
      {
        q: 'Bản quyền theo năm có dùng được cùng lúc nhiều phần mềm AutoCAD + Revit + 3ds Max không?',
        a: 'Tùy gói All Apps / Product cụ thể bạn chọn khi kích hoạt trên bot; bạn có thể yêu cầu chọn đúng các phần mềm cần thiết cho công việc.',
      },
    ],
    faqsEn: [
      {
        q: 'Do installers come directly from Autodesk servers?',
        a: 'Yes. Downloads and updates run directly from manage.autodesk.com under your Autodesk sign-in.',
      },
      {
        q: 'What cleanup is required if an older cracked CAD build was installed?',
        a: 'Uninstall the patched release, reset local FlexNet licensing folders, and clear hosts entries blocking Autodesk auth.',
      },
      {
        q: 'Can one seat cover AutoCAD alongside Revit or 3ds Max?',
        a: 'Yes—multi-app collection entitlements cover the core CAD, BIM, and 3D modeling suite.',
      },
    ],
  },

  gpm_login: {
    retailPriceVi: '~500k–2tr₫+ / gói trọn đời tùy tier',
    retailPriceEn: '$20–$80+ lifetime antidetect tier',
    audienceVi:
      'Phần mềm trình duyệt chống phát hiện (Antidetect Browser) tối ưu cho team MMO, nuôi dàn tài khoản thương mại điện tử, chạy quảng cáo đa tài khoản và kiểm thử tự động cần cô lập tuyệt đối dấu vân tay trình duyệt (Canvas, WebGL, AudioContext, Font).',
    audienceEn:
      'Dedicated antidetect browser infrastructure for e-commerce account operators, multi-region ad buyers, and automation QA teams isolating Canvas, WebGL, Audio, and Timezone fingerprints.',
    specsVi: [
      'Giả lập độc lập từng thông số phần cứng: OS, User-Agent, Canvas, WebGL, WebRTC và Font.',
      'Hỗ trợ API Local & Script No-Code (Kéo thả automation) tự động thao tác hàng trăm profile.',
      'Gắn trực tiếp Proxy IPv4 / Residential / Socks5 riêng biệt cho từng profile không lẫn cookie.',
      'Đặc biệt: Hỗ trợ tặng kèm hoặc kích hoạt Key trải nghiệm miễn phí khi liên hệ hỗ trợ @willrichus.',
    ],
    specsEn: [
      'Isolates hardware fingerprints per profile: OS, Canvas, WebGL, WebRTC leak guard, and Fonts.',
      'Local REST API and visual automation builder streamline repeatable multi-profile workflows.',
      'Binds dedicated IPv4, SOCKS5, or residential proxies cleanly to each isolated browser container.',
      'Eligible readers can request a complimentary GPM Login starter key via @willrichus.',
    ],
    workflowsVi: [
      'Quản lý tách biệt hàng chục gian hàng thương mại điện tử hoặc tài khoản quảng cáo trên cùng một máy PC.',
      'Kết hợp mỗi profile với 1 Proxy IPv4 sạch để nuôi nick ổn định, tránh dính chuỗi liên đới checkpoint.',
      'Chạy script kiểm tra giao diện web đa vùng địa lý không lưu cache chéo.',
    ],
    workflowsEn: [
      'Operate dozens of separate storefront or ad-manager sessions concurrently from one workstation.',
      'Pair one clean IPv4/residential proxy per profile to prevent cross-account fingerprint linking.',
      'Run automated Puppeteer/Selenium scripts cleanly against isolated browser environments.',
    ],
    faqsVi: [
      {
        q: 'GPM Login cần dùng kèm Proxy không hay chạy thẳng IP mạng nhà được?',
        a: 'Nếu chạy từ 3–5 profile trở lên bạn bắt buộc nên gắn Proxy riêng cho từng profile; phần mềm GPM chỉ lo tách lớp dấu vân tay trình duyệt, còn IP sạch phải do Proxy đảm nhận.',
      },
      {
        q: 'Làm sao để nhận Key GPM Login miễn phí như trên banner website?',
        a: 'Bạn chỉ cần nhắn trực tiếp cho hỗ trợ viên @willrichus trên Telegram để được hướng dẫn kích hoạt key trải nghiệm.',
      },
      {
        q: 'Dữ liệu profile GPM Login lưu ở đâu, có an toàn bảo mật cookie không?',
        a: 'Bạn tùy chọn lưu thuần trên ổ cứng cục bộ (Local Storage) hoặc đồng bộ mã hóa lên cloud khi cần chuyển máy nhân sự trong team.',
      },
    ],
    faqsEn: [
      {
        q: 'Do I still need proxies when running profiles inside GPM Login?',
        a: 'Yes for multi-account safety. GPM isolates device fingerprints while dedicated proxies provide clean, distinct IP addresses per profile.',
      },
      {
        q: 'How can I claim a free GPM Login starter key?',
        a: 'Message @willrichus on Telegram referencing AIMARKET.WIN to verify eligibility for a free starter key.',
      },
      {
        q: 'Can browser cookies and local profiles stay strictly local on my PC?',
        a: 'Yes. GPM supports local-first profile storage alongside encrypted team sync if collaboration is needed.',
      },
    ],
  },

  proxyscrape: {
    retailPriceVi: '~50–200 USD/tháng theo băng thông',
    retailPriceEn: '$50–$200/mo residential bandwidth tiers',
    audienceVi:
      'Nguồn cung Proxy IPv4 sạch, Residential dân cư và Datacenter tốc độ cao dành cho dân cào dữ liệu AI, chạy script tự động hóa trình duyệt, kiểm thử SEO theo quốc gia và nuôi tài khoản MMO cần độ tin cậy IP (Fraud Score thấp).',
    audienceEn:
      'High-purity Residential, ISP, and Datacenter IPv4 proxies tailored for AI web scraping pipelines, regional SEO checks, and clean-IP multi-profile operations requiring low fraud scores.',
    specsVi: [
      'Kho hàng triệu IP dân cư (Residential) toàn cầu nhắm chính xác tới từng quốc gia, thành phố.',
      'Hỗ trợ đồng thời giao thức HTTP/HTTPS và SOCKS5 tương thích mọi công cụ Antidetect & Python.',
      'Tùy chọn IP tĩnh (Static/Sticky Session) giữ nguyên đầu số khi thao tác đăng nhập hoặc IP xoay (Rotating).',
      'Fraud Score thấp, thông suốt cổng bảo mật Cloudflare/Google ít dính Captcha bất thường.',
    ],
    specsEn: [
      'Millions of globally distributed residential IPs with country and city-level geotargeting.',
      'Dual HTTP/HTTPS and SOCKS5 protocol support across antidetect browsers and Python crawlers.',
      'Supports sticky long sessions for persistent logins alongside rotating gateways for scraping.',
      'Low IP fraud scores minimize CAPTCHA walls on strict target platforms.',
    ],
    workflowsVi: [
      'Gắn trực tiếp IPv4 Static/Residential vào từng profile GPM Login để vận hành hệ thống tài khoản ổn định.',
      'Cấp IP xoay tự động cho crawler Python/Playwright thu thập dữ liệu giá sản phẩm không bị khóa IP.',
      'Kiểm tra thứ hạng tìm kiếm và giao diện quảng cáo thực tế tại thị trường Mỹ, Âu, Nhật.',
    ],
    workflowsEn: [
      'Bind dedicated Static ISP proxies into antidetect browser profiles for steady session trust.',
      'Rotate residential gateways across Playwright scrapers extracting public catalog benchmarks.',
      'Verify localized SERP rankings and ad creatives from US, UK, or EU city exits.',
    ],
    faqsVi: [
      {
        q: 'Nên chọn Static ISP Proxy hay Rotating Residential Proxy?',
        a: 'Nếu dùng để đăng nhập tài khoản lâu dài trên GPM Login hãy chọn Static ISP (giữ IP cố định hàng tháng); còn cào dữ liệu hàng loạt thì chọn Rotating Residential tính theo GB băng thông.',
      },
      {
        q: 'Làm sao kiểm tra độ sạch của Proxy trước khi đưa vào sử dụng?',
        a: 'Sau khi nhận IP:Port:User:Pass, bạn hãy kiểm tra qua Scamalytics hoặc IPQualityScore để xác nhận Fraud Score thấp và loại mạng đúng ISP/Residential.',
      },
      {
        q: 'Proxy có hỗ trợ xác thực bằng Whitelist IP không hay chỉ dùng User:Pass?',
        a: 'Hỗ trợ cả hai: bạn có thể cấu hình User:Pass tiện gắn lên nhiều máy hoặc Whitelist IP máy chủ VPS cố định.',
      },
    ],
    faqsEn: [
      {
        q: 'Should I choose Static ISP or Rotating Residential proxies?',
        a: 'Pick Static ISP IPs when keeping persistent account sessions steady; pick Rotating Residential bandwidth when running high-concurrency scrapers.',
      },
      {
        q: 'How can I verify IP cleanliness before running production accounts?',
        a: 'Check issued exit IPs on Scamalytics or IPQS to confirm residential/ISP ASN classification and minimal risk score.',
      },
      {
        q: 'Are both User:Pass and IP whitelist authentication supported?',
        a: 'Yes. Configure User:Pass credentials directly or whitelist dedicated server IPs.',
      },
    ],
  },

  nordvpn: {
    retailPriceVi: '~12.99 USD/tháng (~330k₫)',
    retailPriceEn: '$12.99/mo standard retail plan',
    audienceVi:
      'Dịch vụ VPN tốc độ cao sử dụng giao thức NordLynx (WireGuard), phù hợp cho người dùng công nghệ, freelancer làm việc từ xa qua Wi-Fi công cộng và truy cập tài nguyên AI/SaaS bị giới hạn vùng địa lý với độ trễ cực thấp.',
    audienceEn:
      'Fast WireGuard-powered (NordLynx) VPN tunnel built for remote engineers securing public Wi-Fi traffic and accessing geo-restricted AI workspaces with minimal ping overhead.',
    specsVi: [
      'Giao thức NordLynx (nền tảng WireGuard) cho tốc độ tải gần sát băng thông đường truyền gốc.',
      'Hơn 6.000 máy chủ tại 110+ quốc gia giúp đổi IP vùng Mỹ, Singapore, Nhật, Anh mượt mà.',
      'Tính năng Threat Protection tự động chặn trình theo dõi, quảng cáo độc hại và URL giả mạo.',
      'Hỗ trợ đăng nhập đa nền tảng trên Windows, macOS, iOS, Android và extension Chrome.',
    ],
    specsEn: [
      'NordLynx protocol (WireGuard-based) preserves near-native upload/download throughput.',
      'Global network spanning 110+ countries including low-ping Singapore, US, Japan, and UK hubs.',
      'Built-in Threat Protection blocks malicious trackers and phishing domains at the DNS level.',
      'Native clients across Windows, macOS, Linux CLI, iOS, Android, and Chromium extensions.',
    ],
    workflowsVi: [
      'Chuyển nhanh vùng IP sang Mỹ/Anh để trải nghiệm sớm các tính năng AI mới phát hành giới hạn khu vực.',
      'Mã hóa lưu lượng khi dùng mạng Wi-Fi quán cà phê, sân bay hoặc đi công tác nước ngoài.',
      'Bật Split Tunneling chỉ cho ứng dụng cần thiết đi qua VPN nhằm giữ nguyên tốc độ ứng dụng nội địa.',
    ],
    workflowsEn: [
      'Switch exits cleanly to US or UK regions to access early-rollout AI tools restricted by country.',
      'Encrypt laptop traffic automatically on hotel, airport, and public café Wi-Fi hotspots.',
      'Configure Split Tunneling so local work tools bypass the VPN tunnel for maximum speed.',
    ],
    faqsVi: [
      {
        q: 'NordVPN có làm chậm tốc độ tải video hay truy cập web nhiều không?',
        a: 'Nhờ giao thức NordLynx và các node gần Việt Nam như Singapore/Nhật Bản, độ sụt giảm băng thông thường rất nhỏ (~5–15%) đủ xem 4K và họp trực tuyến mượt.',
      },
      {
        q: 'Tính năng Meshnet trên NordVPN có ích gì cho người dùng kỹ thuật?',
        a: 'Meshnet tạo mạng LAN ảo bảo mật giữa các máy tính và VPS cá nhân ở xa mà không cần mở port công khai hay cấu hình router phức tạp.',
      },
      {
        q: 'Một tài khoản cấp riêng dùng được đồng thời bao nhiêu thiết bị?',
        a: 'Theo chuẩn chính hãng NordVPN cho phép kết nối tối đa 10 thiết bị (nếu dùng gói shared thì bạn dùng theo số lượng khe máy cam kết của gói).',
      },
    ],
    faqsEn: [
      {
        q: 'Does NordVPN slow down 4K streaming or heavy code downloads?',
        a: 'NordLynx WireGuard servers in Singapore or Japan keep throughput loss minimal—typically well under 15%.',
      },
      {
        q: 'What is Split Tunneling useful for?',
        a: 'Split Tunneling routes only specified browsers or AI apps through the VPN while keeping domestic services on your direct line.',
      },
      {
        q: 'Can one account protect Windows, Mac, and mobile devices?',
        a: 'Yes. Dedicated retail seats support cross-platform apps across desktop and mobile operating systems.',
      },
    ],
  },

  expressvpn: {
    retailPriceVi: '~12.95 USD/tháng (~330k₫)',
    retailPriceEn: '$12.95/mo monthly billing',
    audienceVi:
      'Ưu tiên hàng đầu khi cần kết nối siêu ổn định sang Mỹ, châu Âu hoặc trong các môi trường mạng khắt khe nhờ giao thức Lightway nhẹ, ít rớt phiên và khả năng vượt tường lửa kiểm duyệt tin cậy.',
    audienceEn:
      'Top choice for travelers, expats, and operators demanding rock-solid US/EU connectivity through strict corporate or regional networks via the lightweight Lightway protocol.',
    specsVi: [
      'Giao thức Lightway độc quyền kết nối cực nhanh chỉ trong chưa đầy 1 giây và ít hao pin laptop.',
      'Chính sách No-Logs đã qua kiểm toán độc lập, toàn bộ máy chủ chạy trên RAM (TrustedServer).',
      'Mạng lưới 105 quốc gia, đặc biệt tối ưu độ ổn định cho các đầu US, UK, Singapore và Hồng Kông.',
      'Network Lock (Kill Switch) tự động ngắt kết nối tức thì nếu đường hầm VPN đột ngột đứt.',
    ],
    specsEn: [
      'Proprietary Lightway protocol handshakes in under a second with low battery overhead.',
      'RAM-only TrustedServer infrastructure leaves zero user activity traces on persistent disks.',
      'High-reliability gateways across 105 countries optimized for strict ISP filtering bypass.',
      'Automatic Network Lock Kill Switch prevents accidental real-IP exposure on network drops.',
    ],
    workflowsVi: [
      'Duy trì kết nối thông suốt vào hệ thống công việc phương Tây khi đi công tác vùng hạn chế mạng.',
      'Mở khóa thư viện nội dung quốc tế và công cụ SaaS chỉ cấp phép tại thị trường Mỹ/Châu Âu.',
      'Cài đặt tiện lợi trên cả bộ định tuyến Wi-Fi gia đình để toàn bộ thiết bị dùng chung 1 vùng IP.',
    ],
    workflowsEn: [
      'Maintain steady access to Western SaaS workspaces while traveling across restrictive network zones.',
      'Ensure real-IP leak immunity via RAM-only nodes and strict Network Lock enforcement.',
      'Deploy directly on supported home Wi-Fi routers to cover smart TVs and laptops uniformly.',
    ],
    faqsVi: [
      {
        q: 'ExpressVPN khác gì so với NordVPN khi đi công tác nước ngoài?',
        a: 'ExpressVPN được đánh giá rất cao về độ ổn định vượt kiểm duyệt gắt tại các khu vực lọc mạng mạnh và giao thức Lightway chuyển mạng Wi-Fi sang 4G/5G ít bị rớt phiên.',
      },
      {
        q: 'Công nghệ TrustedServer chạy trên RAM nghĩa là gì?',
        a: 'Mọi dữ liệu phiên kết nối chỉ nằm tạm trên bộ nhớ RAM và tự xóa sạch hoàn toàn mỗi khi máy chủ khởi động lại, không ghi ra ổ cứng.',
      },
      {
        q: 'ExpressVPN có hỗ trợ kết nối tối đa bao nhiêu máy đồng thời?',
        a: 'Các gói chuẩn mới hỗ trợ lên tới 8 thiết bị chạy cùng lúc trên cùng một tài khoản.',
      },
    ],
    faqsEn: [
      {
        q: 'How does ExpressVPN Lightway compare when switching between Wi-Fi and mobile data?',
        a: 'Lightway handles roaming transitions gracefully, maintaining active sessions without stalling.',
      },
      {
        q: 'What does RAM-only TrustedServer mean for privacy?',
        a: 'All server state lives strictly in volatile memory and vanishes cleanly on every reboot.',
      },
      {
        q: 'Are split tunneling and ad-blocker protections built in?',
        a: 'Yes. Threat Manager and per-app split tunneling come included across desktop and mobile apps.',
      },
    ],
  },

  proton: {
    retailPriceVi: '~12.99 EUR/tháng Unlimited (~360k₫)',
    retailPriceEn: '€12.99/mo Proton Unlimited bundle',
    audienceVi:
      'Hệ sinh thái bảo mật Thụy Sĩ trọn gói dành cho người làm kỹ thuật và doanh nghiệp coi trọng quyền riêng tư tối đa: kết hợp Proton Mail, VPN Stealth tốc độ cao, Proton Drive mã hóa đầu-cuối 500GB và trình tạo Email bí danh (Pass).',
    audienceEn:
      'Swiss-governed privacy bundle uniting end-to-end encrypted Proton Mail, Stealth-mode VPN, 500 GB Proton Drive cloud storage, and unlimited hide-my-email aliases via Proton Pass.',
    specsVi: [
      'Proton VPN đi kèm chế độ Stealth vượt tường lửa DPI và NetShield chặn quảng cáo/mã độc.',
      '500GB Proton Drive mã hóa Zero-Access bảo vệ tệp tài liệu nhạy cảm theo luật bảo mật Thụy Sĩ.',
      'Proton Mail kèm tới 15 địa chỉ email/alias và gắn được 3 tên miền doanh nghiệp riêng.',
      'Proton Pass tích hợp sẵn tạo mật khẩu mạnh, mã 2FA TOTP và email bí danh bảo vệ danh tính.',
    ],
    specsEn: [
      'Includes Proton VPN Plus with Stealth obfuscation protocol and NetShield DNS filtering.',
      '500 GB Proton Drive zero-access encrypted storage governed by strict Swiss privacy laws.',
      'Proton Mail supports 15 aliases and up to 3 custom domains with seamless PGP encryption.',
      'Bundled Proton Pass manages 2FA TOTP tokens and unlimited hide-my-email aliases.',
    ],
    workflowsVi: [
      'Tạo email bí danh riêng cho từng nền tảng đăng ký dịch vụ nhằm chống rò rỉ email gốc và spam.',
      'Lưu trữ sao lưu khóa khôi phục, giấy tờ cá nhân và mã nguồn quan trọng trên Proton Drive mã hóa.',
      'Duyệt web riêng tư qua tính năng Secure Core định tuyến 2 chặng (Thụy Sĩ/Iceland).',
    ],
    workflowsEn: [
      'Generate unique hide-my-email aliases per SaaS signup to eliminate third-party breach spam.',
      'Back up sensitive contracts and recovery vaults in zero-knowledge Proton Drive folders.',
      'Route sensitive browsing through multi-hop Secure Core servers anchored in Switzerland.',
    ],
    faqsVi: [
      {
        q: 'Gói Proton Unlimited khác gì gói chỉ mua lẻ Proton VPN Plus?',
        a: 'Proton Unlimited gộp trọn 5 dịch vụ trong 1 chi phí: Proton Mail (15 alias + custom domain), 500GB Proton Drive, Proton Pass Plus, Proton Calendar và đầy đủ Proton VPN Plus.',
      },
      {
        q: 'Proton Drive có ứng dụng đồng bộ tự động trên Windows/macOS như Google Drive không?',
        a: 'Có. Bộ cài desktop của Proton Drive đồng bộ thư mục cục bộ theo thời gian thực và mã hóa toàn bộ trước khi đẩy lên cloud.',
      },
      {
        q: 'Quên mật khẩu tài khoản Proton thì có khôi phục được dữ liệu đã mã hóa không?',
        a: 'Vì mã hóa zero-knowledge nên Proton không đọc được dữ liệu của bạn; hãy lưu sẵn Recovery Phrase hoặc Recovery File ngay sau khi nhận tài khoản.',
      },
    ],
    faqsEn: [
      {
        q: 'What makes Proton Unlimited better value than buying Proton VPN standalone?',
        a: 'Unlimited bundles 500 GB encrypted Drive, Proton Mail Plus, Proton Pass manager, and VPN Plus under one roof.',
      },
      {
        q: 'Can I bind my own domain to Proton Mail?',
        a: 'Yes. Proton Unlimited supports attaching up to 3 custom domains with SPF/DKIM/DMARC.',
      },
      {
        q: 'Does Proton Drive offer desktop folder sync apps?',
        a: 'Yes. Windows and macOS sync clients encrypt files locally prior to uploading.',
      },
    ],
  },

  netflix: {
    retailPriceVi: '~260k₫/tháng gói Cao Cấp 4K',
    retailPriceEn: '$22.99/mo Premium 4K plan',
    audienceVi:
      'Giải trí chất lượng điện ảnh 4K Ultra HD + Dolby Vision cho gia đình và cá nhân muốn xem trọn bộ phim độc quyền, tài liệu công nghệ và anime có phụ đề tiếng Việt chuẩn xác, không giật lag và chia profile có mã PIN riêng.',
    audienceEn:
      'Cinema-grade 4K Ultra HD + Dolby Atmos streaming featuring PIN-locked personal profiles, localized subtitles, and offline mobile downloads.',
    specsVi: [
      'Độ phân giải gốc Ultra HD 4K, HDR10 / Dolby Vision sắc nét trên Smart TV và màn hình máy tính.',
      'Âm thanh không gian Dolby Atmos sống động khi kết hợp loa soundbar hoặc tai nghe hỗ trợ.',
      'Tách riêng Profile sử dụng có mã PIN 4 số bảo vệ danh sách phim và lịch sử đang xem.',
      'Tải phim ngoại tuyến về điện thoại/máy tính bảng khi di chuyển bằng máy bay hoặc tàu xe.',
    ],
    specsEn: [
      'True 4K Ultra HD streaming with HDR10 / Dolby Vision support on Smart TVs and monitors.',
      'Immersive Spatial Audio and Dolby Atmos multi-channel tracks on supported systems.',
      'Dedicated personal profiles with 4-digit PIN lock keep watch history completely separate.',
      'Supports offline HD downloads on iOS and Android tablets for travel.',
    ],
    workflowsVi: [
      'Thư giãn cuối tuần với các bộ phim tài liệu công nghệ, kinh doanh và series gốc Netflix 4K.',
      'Luyện nghe tiếng Anh thực chiến nhờ plugin chuyển phụ đề song ngữ trên trình duyệt Chrome.',
      'Quản lý riêng khu vực nội dung trẻ em (Kids Profile) an toàn cho gia đình.',
    ],
    workflowsEn: [
      'Stream 4K original documentaries, sci-fi series, and international cinema cleanly on any screen.',
      'Practice language listening via dual-subtitle browser extensions synced to native Netflix players.',
      'Keep family viewing cleanly separated using locked Kids profiles.',
    ],
    faqsVi: [
      {
        q: 'Xem Netflix gói chia slot TV và điện thoại có bị báo lỗi "Hộ gia đình" không?',
        a: 'Bot cung cấp phân loại rõ từng gói (gói dùng trên TV/Android TV Box hoặc gói di động/web) kèm hướng dẫn xử lý nhanh mã xác nhận hộ gia đình hoặc hỗ trợ đổi 1-1 qua @willrichus.',
      },
      {
        q: 'Tôi có đặt mã PIN khóa profile cá nhân và đổi ngôn ngữ phụ đề mặc định được không?',
        a: 'Có. Với slot Profile riêng, bạn tự do đặt mã khóa PIN 4 số và tùy chỉnh giao diện, phụ đề tiếng Việt/Anh độc lập.',
      },
      {
        q: 'Gói Ultra HD 4K trên trình duyệt Chrome có lên được nét 4K không?',
        a: 'Để đạt đúng luồng 4K trên Windows bạn nên xem qua ứng dụng Netflix trên Microsoft Store hoặc trình duyệt Edge (Chrome thường giới hạn 720p/1080p do chuẩn DRM Widevine).',
      },
    ],
    faqsEn: [
      {
        q: 'Does a dedicated Netflix profile include a private PIN lock?',
        a: 'Yes. Dedicated profile slots support a 4-digit PIN alongside private subtitle and watch-history settings.',
      },
      {
        q: 'Why does Windows Chrome stream 720p/1080p while Edge or the native app hits 4K?',
        a: 'Netflix restricts 4K UHD DRM streams on desktop to Microsoft Edge, Safari on macOS, or Smart TV apps.',
      },
      {
        q: 'Are Vietnamese and English subtitles available across shows?',
        a: 'Yes. Both language tracks are selectable inside player settings based on regional catalog availability.',
      },
    ],
  },

  youtube_premium: {
    retailPriceVi: '~79k–149k₫ VN / 13.99 USD/tháng',
    retailPriceEn: '$13.99/mo individual billing',
    audienceVi:
      'Dành cho người xem nhiều video hướng dẫn chuyên môn, nghe podcast/nhạc nền lúc chạy bộ hoặc tắt màn hình điện thoại nhưng không muốn mất thời gian chờ quảng cáo giữa chừng và cần kèm luôn thư viện YouTube Music.',
    audienceEn:
      'Built for learners streaming coding tutorials, podcasts, and music ad-free across every TV, browser, and mobile screen—with Background Play and YouTube Music included.',
    specsVi: [
      'Chặn sạch 100% quảng cáo đầu video, giữa video và banner trên TV, iOS, Android lẫn PC.',
      'Chế độ Phát trong nền (Background Play) nghe tiếp âm thanh khi khóa màn hình hoặc mở app khác.',
      'Tích hợp trọn gói YouTube Music Premium nghe nhạc lossless/high-bitrate không giới hạn.',
      'Chế độ Picture-in-Picture & bitrate cao "1080p Premium" cho video chi tiết chữ nhỏ cực nét.',
    ],
    specsEn: [
      'Removes 100% of pre-roll, mid-roll, and overlay ads natively on Smart TVs, iOS, Android, and desktop.',
      'Background Play keeps lectures and music running smoothly with the phone screen locked.',
      'Bundles full YouTube Music Premium streaming and offline playlist caching at zero extra fee.',
      'Unlocks enhanced-bitrate 1080p Premium streaming and offline desktop/mobile downloads.',
    ],
    workflowsVi: [
      'Cày trọn bộ video hướng dẫn dài nhiều tiếng đồng hồ mà không bị ngắt mạch bởi quảng cáo.',
      'Nghe podcast công nghệ và nhạc tập trung khi lái xe hoặc tắt màn hình tiết kiệm pin.',
      'Tải sẵn video bài giảng 1080p để xem lại trên máy bay khi không có Wi-Fi.',
    ],
    workflowsEn: [
      'Watch multi-hour technical courses without intrusive mid-roll ad interruptions on Smart TV.',
      'Listen to long-form tech podcasts with your smartphone locked during daily commutes.',
      'Cache high-definition videos offline for distraction-free viewing during flights.',
    ],
    faqsVi: [
      {
        q: 'Nâng cấp YouTube Premium chính chủ bằng Family Invite có bị mất kênh đã Subscribe không?',
        a: 'Không. Toàn bộ danh sách kênh theo dõi, Watch Later và lịch sử đề xuất trên Gmail cá nhân của bạn được giữ nguyên 100%.',
      },
      {
        q: 'Khi nhận lời mời vào Family YouTube cần lưu ý điều kiện gì về quốc gia?',
        a: 'Google giới hạn đổi nhóm Family 1 lần trong vòng 12 tháng; nếu trước đó bạn đã vào rồi tự thoát nhóm khác chưa đủ 12 tháng hãy báo @willrichus kiểm tra giúp trước khi nâng cấp.',
      },
      {
        q: 'YouTube Music có dùng chung trên cùng Gmail vừa nâng cấp luôn không?',
        a: 'Có. Ngay khi YouTube Premium kích hoạt xong, ứng dụng YouTube Music tự động mở trạng thái Premium không cần cài đặt thêm.',
      },
    ],
    faqsEn: [
      {
        q: 'Will upgrading my own Google email keep my subscriptions and Watch History?',
        a: 'Yes. Everything on your personal channel and playlists stays untouched—only ads disappear.',
      },
      {
        q: 'Does Google limit how often an account switches Family groups?',
        a: 'Yes. Google enforces a 12-month cooldown between Family group switches, so use an eligible Gmail account.',
      },
      {
        q: 'Is YouTube Music Premium unlocked automatically with the same upgrade?',
        a: 'Yes. Both YouTube video and YouTube Music unlock immediately on the same Google account.',
      },
    ],
  },

  spotify: {
    retailPriceVi: '~59k₫ VN / 11.99 USD/tháng',
    retailPriceEn: '$11.99/mo Individual retail',
    audienceVi:
      'Kho nhạc, playlist tập trung làm việc (Deep Focus / Lo-Fi) và podcast khổng lồ với thuật toán đề xuất gu âm nhạc chính xác, hỗ trợ tải offline chất lượng cao 320kbps và điều khiển phát nhạc đồng bộ giữa điện thoại với loa/PC.',
    audienceEn:
      'The go-to audio companion for programmers, writers, and commuters streaming 320kbps offline playlists, Focus soundscapes, and synced Spotify Connect playback.',
    specsVi: [
      'Nghe nhạc 320kbps (Very High Quality) không quảng cáo chen ngang giữa các bài hát.',
      'Chuyển bài không giới hạn, tua bất kỳ đoạn nào trên mobile và tải hàng nghìn bài nghe offline.',
      'Spotify Connect điều khiển liền mạch việc phát nhạc từ điện thoại sang máy tính, TV hoặc loa thông minh.',
      'Kho podcast và audiobook chất lượng cao phục vụ học tập lẫn thư giãn hằng ngày.',
    ],
    specsEn: [
      'Ad-free 320kbps Very High audio streaming across desktop, web, and mobile clients.',
      'Unlimited track skips, on-demand mobile playback, and offline downloads up to 10,000 tracks/device.',
      'Spotify Connect seamlessly hands audio output between laptops, phones, and smart speakers.',
      'AI DJ and hyper-personalized Discover Weekly / Release Radar algorithmic mixes.',
    ],
    workflowsVi: [
      'Phát playlist nhạc tập trung sâu (Deep Focus / Brain Food) khi lập trình hoặc viết nội dung.',
      'Tải sẵn toàn bộ album yêu thích về đồng hồ thông minh hoặc điện thoại khi chạy bộ.',
      'Nghe tiếp chuỗi podcast công nghệ đồng bộ tiến độ giữa PC văn phòng và ô tô.',
    ],
    workflowsEn: [
      'Stream uninterrupted Deep Focus and instrumental playlists during coding sprints.',
      'Sync downloaded running playlists directly onto supported smartwatches and phones.',
      'Resume podcasts at the exact timestamp when moving from office desktop to car audio.',
    ],
    faqsVi: [
      {
        q: 'Nâng cấp Spotify Premium giữ lại toàn bộ Playlist và Liked Songs cũ chứ?',
        a: 'Có. Nếu chọn nâng cấp trực tiếp trên tài khoản chính chủ, toàn bộ danh sách bài hát, nghệ sĩ đang follow và thuật toán gợi ý đều còn nguyên.',
      },
      {
        q: 'Khi đăng nhập bằng email vào gói Family có lưu ý gì về địa chỉ không?',
        a: 'Hãy nhập đúng địa chỉ kèm theo hướng dẫn kích hoạt từ Bot/hỗ trợ viên để hệ thống xác nhận khớp vùng nhanh chóng trong một lần.',
      },
      {
        q: 'Có thể dùng 1 tài khoản nghe trên 2 máy tính và điện thoại cùng lúc khác bài được không?',
        a: 'Spotify cho phép đăng nhập trên nhiều thiết bị nhưng tại một thời điểm chỉ phát âm thanh trực tuyến trên 1 thiết bị (thiết bị còn lại chuyển sang Offline Mode vẫn nghe bình thường).',
      },
    ],
    faqsEn: [
      {
        q: 'Will my existing Liked Songs and Discover Weekly algorithm survive the upgrade?',
        a: 'Yes. Upgrading your personal Spotify email keeps every saved track and taste profile intact.',
      },
      {
        q: 'Can one account stream different songs simultaneously on two devices?',
        a: 'Spotify allows one active online stream per seat, while additional devices can play downloaded tracks offline.',
      },
      {
        q: 'Does Spotify Premium include offline downloads on desktop and mobile?',
        a: 'Yes. Playlists and podcasts download cleanly across Windows, macOS, iOS, and Android apps.',
      },
    ],
  },

  office_365: {
    retailPriceVi: '~1.299k–1.699k₫/năm (~69–99 USD)',
    retailPriceEn: '$69.99–$99.99/yr Microsoft retail',
    audienceVi:
      'Giải pháp trọn bộ cho dân văn phòng, kế toán, quản trị dự án và sinh viên cần Word, Excel, PowerPoint, Outlook bản quyền chính chủ cài trên đa thiết bị kèm 1TB dung lượng OneDrive sao lưu tài liệu tự động.',
    audienceEn:
      'Complete productivity suite for analysts, consultants, and students requiring authentic Word, Excel, PowerPoint, and Outlook apps across devices plus 1 TB OneDrive cloud backup.',
    specsVi: [
      'Đầy đủ bộ ứng dụng Word, Excel, PowerPoint, Outlook, OneNote cài trực tiếp trên Windows/macOS/iOS/Android.',
      'Tặng kèm 1TB (1.024 GB) dung lượng OneDrive cá nhân riêng tư, tự động backup thư mục Desktop/Documents.',
      'Mở khóa hàm Excel mới nhất (XLOOKUP, FILTER, Power Query, Python in Excel) và Copilot tùy gói.',
      'Cập nhật bảo mật trực tiếp từ Microsoft Update, không dính phần mềm kích hoạt KMS độc hại.',
    ],
    specsEn: [
      'Full desktop & mobile suite: Word, Excel, PowerPoint, Outlook, and OneNote signed into Microsoft 365.',
      'Includes 1 TB private OneDrive cloud storage with automatic ransomware-protected file versioning.',
      'Enables modern Excel formulas (XLOOKUP, Dynamic Arrays, Power Query) unavailable in old perpetual builds.',
      '100% genuine Microsoft cloud activation—zero risky third-party KMS scripts.',
    ],
    workflowsVi: [
      'Xử lý file Excel tài chính nặng hàng trăm nghìn dòng bằng Power Query và bảng tổng hợp Pivot.',
      'Đồng bộ tự động slide thuyết trình PowerPoint giữa máy công ty và laptop cá nhân qua OneDrive.',
      'Sao lưu ảnh, hồ sơ dự án lên kho 1TB tránh mất dữ liệu khi máy tính hỏng ổ cứng.',
    ],
    workflowsEn: [
      'Automate multi-sheet data cleaning and reporting pipelines inside Excel Power Query.',
      'Co-author Word briefs and PowerPoint decks in real time via OneDrive Version History.',
      'Back up 1 TB of work projects automatically with Windows/macOS Known Folder Move.',
    ],
    faqsVi: [
      {
        q: '1TB OneDrive đi kèm gói Microsoft 365 có bị người khác trong nhóm Family xem được file không?',
        a: 'Tuyệt đối không. Kho 1TB OneDrive được gắn riêng vào tài khoản Microsoft cá nhân của từng người; ngay cả chủ nhóm Family cũng hoàn toàn không có quyền truy cập file của bạn.',
      },
      {
        q: 'Gói này cài được trên cả MacBook chip Apple Silicon lẫn Windows 11 chứ?',
        a: 'Có. Bộ cài tải trực tiếp từ Microsoft Store / setup.office.com tương thích gốc với Windows 10/11, macOS M1–M4 và iPadOS.',
      },
      {
        q: 'Nâng cấp gói năm sau khi hết hạn có giữ nguyên toàn bộ file trên 1TB OneDrive không?',
        a: 'Có, chỉ cần gia hạn tiếp trực tiếp trước hoặc ngay khi hết kỳ là dữ liệu 1TB vẫn nguyên vẹn 100%.',
      },
    ],
    faqsEn: [
      {
        q: 'Can anyone else in a Microsoft 365 Family group access my 1 TB OneDrive files?',
        a: 'No. Your 1 TB storage vault is completely private to your personal Microsoft account—group organizers cannot view your files.',
      },
      {
        q: 'Does Microsoft 365 run natively on both Windows 11 and Apple Silicon Macs?',
        a: 'Yes. Install official universal apps from setup.office.com on Windows, M-series macOS, iOS, and Android.',
      },
      {
        q: 'Are modern Excel features like XLOOKUP and OneDrive Version History included?',
        a: 'Yes. Continuous cloud updates unlock all current Excel formulas and 30-day OneDrive version restore.',
      },
    ],
  },

  google_one: {
    retailPriceVi: '~45k–225k₫/tháng (200GB–2TB)',
    retailPriceEn: '$9.99/mo retail 2 TB plan',
    audienceVi:
      'Cứu cánh hoàn hảo khi Gmail sắp đầy 15GB không nhận được thư mới, hoặc dành cho người chụp ảnh/quay clip nhiều cần đồng bộ ảnh gốc Google Photos kèm dung lượng lớn chia sẻ giữa Google Drive và Gemini tùy gói.',
    audienceEn:
      'Essential storage expansion when Gmail approaches its 15 GB wall, protecting raw Google Photos albums and large Google Drive client deliverables up to 2 TB (plus AI tiers).',
    specsVi: [
      'Mở rộng trực tiếp bộ nhớ dùng chung cho Gmail, Google Drive và Google Photos (200GB hoặc 2TB).',
      'Đồng bộ ảnh/video chất lượng Gốc (Original Quality) tự động không bị nén giảm nét trên iOS/Android.',
      'Tùy chọn gói Google One AI Premium mở khóa thêm Gemini Advanced & tích hợp trong Docs/Gmail.',
      'Sao lưu tự động danh bạ, tin nhắn thiết bị di động và lịch sử phiên bản tệp trên Google Drive.',
    ],
    specsEn: [
      'Expands unified storage seamlessly across Gmail, Google Drive, and Google Photos up to 2 TB.',
      'Backs up iOS/Android photos and 4K videos in un-compressed Original Quality.',
      'Optional AI Premium tiers bundle Gemini Advanced directly inside Gmail, Docs, and Sheets.',
      'Automatic Google Drive desktop folder mirror and mobile device backup recovery.',
    ],
    workflowsVi: [
      'Giải phóng cảnh báo đỏ đầy 15GB Gmail chính để không bị trả ngược thư khách hàng/đối tác.',
      'Lưu trữ kho raw footage quay dự án và file thiết kế nặng trên Google Drive gửi link tải nhanh.',
      'Chuyển đổi điện thoại mới nhanh gọn nhờ bản sao lưu ảnh và ứng dụng qua Google One.',
    ],
    workflowsEn: [
      'Clear red Gmail storage alerts immediately so critical invoices and client mail keep arriving.',
      'Deliver multi-gigabyte video edits and archive raw footage via fast Google Drive links.',
      'Migrate phones cleanly using full-resolution Google One device and Photos cloud backups.',
    ],
    faqsVi: [
      {
        q: 'Nâng cấp dung lượng qua Family Google One thì người quản trị có xem được Gmail hay ảnh của tôi không?',
        a: 'Không. Tính năng chia sẻ Family của Google One chỉ chia phần dung lượng lưu trữ trống; toàn bộ Gmail, file Google Drive và thư viện Google Photos của bạn vẫn tách biệt riêng tư hoàn toàn trừ khi bạn tự bấm chia sẻ file.',
      },
      {
        q: 'Nếu sau này không gia hạn gói 2TB nữa thì file đã tải lên có bị xóa mất ngay không?',
        a: 'Google không tự động xóa dữ liệu ngay khi hết hạn mà chỉ khóa tính năng tải file mới và ngừng nhận email nếu vượt mức 15GB sau một thời gian thông báo dài để bạn kịp dọn hoặc gia hạn tiếp.',
      },
      {
        q: 'Gói 2TB thường và gói 2TB AI Premium khác nhau điểm nào?',
        a: 'Gói 2TB thường chỉ tăng dung lượng Drive/Photos/Gmail; còn gói AI Premium (Gemini Advanced) cộng thêm quyền dùng mô hình Gemini cao cấp trong Gmail, Docs, Sheets và NotebookLM Plus.',
      },
    ],
    faqsEn: [
      {
        q: 'Does sharing a Google One Family storage pool expose my Gmail or Photos?',
        a: 'Never. Only storage capacity is pooled—your Gmail inbox, Drive documents, and Photos stay strictly private.',
      },
      {
        q: 'What happens to uploaded data if a subscription lapses temporarily?',
        a: 'Files stay preserved while uploads and incoming mail pause above 15 GB until renewed or pruned.',
      },
      {
        q: 'What is the difference between standard 2 TB and Google One AI Premium?',
        a: 'Standard 2 TB expands Drive/Gmail/Photos quota; AI Premium also unlocks Gemini Advanced inside Workspace apps.',
      },
    ],
  },
};
