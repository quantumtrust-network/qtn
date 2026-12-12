/* QTN · local-only interactions, no runtime dependencies or inline script. */
(() => {
  'use strict';

  const page = document.body.dataset.page;
  const I18N = {
    "en": {
      "arch.a": "Public HTTPS",
      "arch.aDesc": "Test ACME v2 issuance and renewal with a local root. Public browser trust requires separate audits and root program approval.",
      "arch.aLink": "Browser roadmap",
      "arch.aTag": "Track A · Public trust not yet available",
      "arch.agent": "Agent identity",
      "arch.b": "Apps and AI agents",
      "arch.bDesc": "Apps can verify identities and service certificates against the QTN ledger using their own trust configuration.",
      "arch.bTag": "Track B · Test on Devnet",
      "arch.caption": "The application root (left, gold) and the browser root (right, silver) share a ledger but use separate trust policies.",
      "arch.diagram": "Compare the two trust roots",
      "arch.keys": "Key derivation",
      "arch.mtls": "Service certificates",
      "arch.title": "Two paths to trust",
      "aria.home": "QuantumTrust Network Home",
      "aria.lang": "Language",
      "aria.poolBar": "Five-pool allocation: 35% Validators, 40% L2 Signers, 15% Archive Mirrors, 7% Treasury, 3% Insurance",
      "aria.presets": "Simulation presets",
      "aria.primaryNav": "Primary",
      "aria.quorumGrid": "16 independent root signer shares",
      "aria.quorumPlate": "Root signing simulation",
      "aria.raceScale": "Active certificates on network",
      "aria.smtChart": "CompressedSmtProof byte sizes from 158 bytes at 2-3 certificates to 960 bytes at 100 million certificates",
      "btn.copied": "Copied",
      "btn.copy": "Copy",
      "btn.copyFail": "Copy failed",
      "caa.description": "Preview a QTN CAA record for your test domain. Check your current CA authorizations before editing DNS.",
      "caa.hint": "Keep authorizations for your existing CAs when testing. Listing only quantumtrust.network can prevent your current CA from renewing certificates. QTN is a test network.",
      "caa.invalid": "Enter a valid DNS name such as example.com. Use the checkbox for wildcards.",
      "caa.label": "Test domain",
      "caa.recordLabel": "CAA record · re-verified within 8 h of ACME finalize",
      "caa.standards": "IMPLEMENTED STANDARDS",
      "caa.title": "DNS CAA generator · QuantumTrust Network",
      "caa.wild": "Wildcard (issuewild)",
      "copy.ctxCaa": " DNS CAA record",
      "crypto.auditSummary": "Cryptography and proof details",
      "crypto.btnEs": "Legacy ES256",
      "crypto.btnMl": "ML-DSA-65 + pq_lock",
      "crypto.lockEngaged": "Locked (pq_lock = true)! Now try clicking “Legacy ES256” to test a downgrade attack.",
      "crypto.lockIdle": "Enable pq_lock, then try an ES256 signature.",
      "crypto.lockPolicy": "Account policy",
      "crypto.lockRejected": "Blocked: legacy ES256 signature permanently rejected across all paths.",
      "crypto.lockReset": "Reset demo",
      "crypto.modeDual": "TRANSITION MODE",
      "crypto.modeLocked": "PQ-LOCKED",
      "crypto.p1": "11-of-16 Root & 9-of-13 ICA; f + 1 uniform U[-4, 4] mod-9 sum, 6×6 Pedersen blinding ker(Bᵀ)={0}, w₁-only export.",
      "crypto.p2": "Two-round noise-flooded finality over 52-bit NTT prime Q_C = 2⁵² − 4095; strict finality / SMT-root domain separation.",
      "crypto.p3": "257-bit ID space; replicas verify tight Plonky3 VetKdCiphertextAir STARK proofs before releasing blinded shares.",
      "crypto.p4": "Serials derive from the proposer’s random block entropy. Secret signing material stays outside the public ledger.",
      "crypto.paramsDesc": "Finalized blocks commit three roots (state_root, block_mmb_root, ct_mmb_root) across domain-separated state namespaces. Bit-security figures below are internal core-SVP estimates pending third-party audit:",
      "crypto.paramsTitle": "Auditable Lattice Parameters & Three-Root State Commitments",
      "crypto.revActive": "CERT ACTIVE",
      "crypto.revBtn": "Simulate revocation",
      "crypto.revComplete": "✓ Revoked in 1 block (0.00 QTN spent)",
      "crypto.revDoneBadge": "REVOKED · 0 GAS",
      "crypto.revIdle": "Ready · works even with empty balance",
      "crypto.revResetBtn": "Reset drill",
      "crypto.revRunning": "Executing priority 0-Gas revocation…",
      "crypto.revStep1": "1. 0-Gas revoke request",
      "crypto.revStep2": "2. Exempt from rate limit",
      "crypto.revStep3": "3. Sealed + CRL/ARI pushed",
      "crypto.revWallet": "WALLET BALANCE: 0.00 QTN · 0 GAS",
      "crypto.smtAxis": "ACTIVE CERTIFICATES (LOG SCALE)",
      "crypto.smtDesc": "Example sizes for path-compressed SHA3-256 inclusion proofs. The actual size depends on the number of non-empty siblings.",
      "crypto.smtTitle": "Logarithmic Sparse Merkle Proof Scaling (158 B → 960 B)",
      "cta.quickstart": "Run locally",
      "cta.whitepaper": "Read the whitepaper",
      "econ.costMtc": "2 Gas each · short-lived browser & mTLS certs",
      "econ.costRate": "On-chain rate: validator median floor + hourly capacity controller",
      "econ.costVetkd": "50 Gas each · escrow-free app & AI secret derivation",
      "econ.costX509": "120 Gas each · legacy-compatible threshold ML-DSA-65",
      "econ.deltaNeg": "Net deflation · burn outpaces 3.942M tail + 25% recycling",
      "econ.deltaPos": "Net issuance · 3.942M tail + 25% recycling − burn",
      "econ.deltaZero": "Exact equilibrium · 75% net burn = 3.942M perpetual tail",
      "econ.funding": "Gas pays for services. Providers can handle billing with ACME EAB. Of the QTN burned to mint Gas, 75% leaves circulation and 25% returns to the security budget through a 30-day moving average.",
      "econ.insNote": "*Insurance pool balance above 5% of total supply is auto-burned (excluded from EMA recycling).",
      "econ.kpiBudget": "NODE SECURITY BUDGET / YEAR",
      "econ.kpiBurn": "QTN BURNED / YEAR",
      "econ.kpiDelta": "NET SUPPLY CHANGE / YEAR",
      "econ.kpiNetBurn": "PERMANENT NET BURN (75%)",
      "econ.kpiNetSub": "The other 25% returns to the security budget over time.",
      "econ.perDay": " / day",
      "econ.poolsTitle": "FIVE-POOL PROOF-OF-SERVICE REWARD SPLIT",
      "econ.preBal": "Zero net inflation",
      "econ.preEarly": "Early network",
      "econ.preScale": "~50M burned / yr",
      "econ.recycled": "Includes {n} recycled QTN",
      "econ.simHeader": "E-RoT · Burn and mint model",
      "econ.simTail": "100M Genesis Ref · 3.942M QTN/yr Perpetual Security Tail",
      "econ.slMtc": "7-day MTC certificates / day",
      "econ.slRate": "Assumed mint rate (QTN per 1,000 Gas)",
      "econ.slVetkd": "PQ-vetKD key derivations / day",
      "econ.slX509": "90-day X.509 certificates / day",
      "econ.srSummary": "Annual burn {burn} QTN, net supply change {delta} QTN, security budget {budget} QTN.",
      "economics.description": "Explore how daily use of QTN certificates and key derivation affects annual burn, supply and the five reward pools.",
      "economics.title": "Node economics simulator · QuantumTrust Network",
      "fees.caption": "Gas per operation",
      "fees.key": "PQ-vetKD key derivation",
      "fees.mtc7": "7-day MTC certificate",
      "fees.mtc90": "90-day MTC or agent identity",
      "fees.rev": "Certificate revocation",
      "fees.service": "Operation",
      "fees.x7": "7-day threshold X.509",
      "fees.x90": "90-day threshold X.509",
      "foot.acct": "AccountId Spec",
      "foot.api": "API Reference",
      "foot.blueprint": "Blueprint",
      "foot.brand": "Brand Kit",
      "foot.docs": "Documentation",
      "foot.github": "GitHub",
      "foot.gov": "Governance",
      "foot.guide": "User Guide",
      "foot.project": "Project",
      "foot.tools": "Developer tools",
      "foot.whitepaper": "Whitepaper",
      "hero.line1": "Post-quantum certificates",
      "hero.line2": "and digital identity",
      "hero.run": "Run locally",
      "hero.skip": "Skip the signing demo",
      "hero.stage": "v0.5.0 Devnet · Testing only",
      "hero.sub": "QTN is an open-source network for websites, apps and AI agents. Signing with the root key takes at least 11 of 16 nodes. Anyone can verify issuance on the public ledger.",
      "home.description": "Explore open-source post-quantum certificates, threshold root signing and identity verification on a local QTN devnet. For testing only.",
      "home.title": "QuantumTrust Network · Post-quantum certificates and digital identity",
      "motion.pause": "Pause animation",
      "motion.play": "Play animation",
      "nav.close": "Close",
      "nav.menu": "Menu",
      "nav.roadmap": "Roadmap",
      "nav.scenarios": "Use cases",
      "nav.security": "Security & fees",
      "nav.why": "Overview",
      "pool.arc": "MTC Archive",
      "pool.ins": "Insurance*",
      "pool.sig": "L2 Signers",
      "pool.tre": "Treasury",
      "pool.val": "L1 Validators",
      "qs.alt": "Local signing without faucet",
      "qs.build": "Build the node and CLI",
      "qs.checkHelp": "Optional checks from the repository root. The ACME suite needs Python with cryptography 50+ and OpenSSL 4.1+.",
      "qs.cli": "Create an account and mint Gas",
      "qs.extra": "Build and test the workspace",
      "qs.keep": "In terminal 1, keep the node on 127.0.0.1:18880. Use isolated development keys only. This enables local signing, the faucet and loopback HTTP validation.",
      "qs.keys": "In terminal 2, open the cloned qtn directory. Use these temporary keys for testing only. Keep this shell open for step 4.",
      "qs.lead": "Use Rust and two terminals. The last step uses Python 3 to read the account ID. Initial build time depends on your machine.",
      "qs.node": "Start the test node",
      "qs.other": "Other launch mode and full verification",
      "qs.otherHelp": "Alternative only. Without --dev the faucet is off. Use a different data directory and stop the first node before using the same port.",
      "qs.proof": "Verify the account proof",
      "qs.title": "Run a local devnet",
      "qs.valid": "Check for VALID and the same account ID. This local demo trusts the first consensus key the node returns. For independent verification, pin a separately confirmed key digest with --consensus-pk-digest.",
      "quorum.drop": "Drop one more node",
      "quorum.hint": "Toggle any node to simulate an outage. Use the arrow keys to move between nodes.",
      "quorum.ok": "Demo · {n}/16 online · Signing",
      "quorum.reset": "Reset to 11/16",
      "quorum.share": "Signer ({r},{c})",
      "quorum.unmet": "Demo · {n}/16 online · Halted",
      "race.iw10": "IW10 (10 pkts)",
      "race.legacyDone": "Chain delivered in 14 packets",
      "race.legacyName": "Traditional Post-Quantum X.509 Chain (Leaf + Intermediate + SCTs)",
      "race.legacyStat": "~20,000 B · ~14 TCP packets",
      "race.legacyWarn": "Above the assumed initial window of ten packets",
      "race.play": "Run simulation",
      "race.qtnDone": "Proof delivered in one packet",
      "race.qtnName": "QuantumTrust Merkle Tree Certificate (MTC Inclusion Proof)",
      "race.qtnOk": "Proof alone fits in one packet in this model",
      "race.qtnStat": "{bytes} B · 1 single packet ({pct} smaller)",
      "race.ready": "Ready to simulate",
      "race.replay": "Replay",
      "race.scale100m": "100M certs",
      "race.scale1k": "1K certs",
      "race.scale1m": "1M certs",
      "race.srDone": "Simulation complete: QuantumTrust MTC finished in 1 packet ({bytes} bytes), while traditional post-quantum X.509 required 14 packets and an extra round-trip.",
      "race.stalled": "Stalled at TCP window (waiting for RTT 2)…",
      "race.sub": "Compare a sample X.509 chain with the MTC inclusion proof at three scales. These estimates exclude other handshake data and network conditions.",
      "race.title": "Handshake payload simulation",
      "road.browser": "Browser trust and Chrome policy",
      "road.browserDesc": "Track A uses a software prototype. Certified hardware custody, WebTrust or ETSI audits and browser root program approval remain pending.",
      "road.cqrpPolicy": "Chrome Quantum-resistant Root Program Policy (MTC)",
      "road.day": "1 day remaining",
      "road.days": "{n} days remaining",
      "road.deadline": "15 March 2027 · Chrome automation requirements",
      "road.next": "Before mainnet",
      "road.nextDesc": "Independent cryptographic and consensus audits, multi-network domain validation and distributed deployment testing are still required.",
      "road.notice": "Use v0.5.0 only for development and testing. Keep production TLS keys and real funds out of this network.",
      "road.policy": "Chrome Root Program Policy",
      "road.policyNote": "This policy milestone applies to CAs in the Chrome Root Store. QTN has no scheduled inclusion date.",
      "road.ready": "Available on Devnet",
      "road.readyDesc": "Try ACME v2, certificate revocation and account proofs locally. The repository includes the multi-host consensus stack and experimental MPC tooling.",
      "road.title": "Network status",
      "safe.ledger": "Replay public issuance records",
      "safe.ledgerDesc": "Issuance, rotation and revocation are recorded in finalized blocks. A verifier can replay the operations and compare the resulting state commitments.",
      "safe.lock": "Prevent a downgrade with pq_lock",
      "safe.lockDesc": "After adding an ML-DSA-65 credential, enable pq_lock to permanently reject classical account signatures. Try it below.",
      "safe.revoke": "Revoke a certificate with zero balance",
      "safe.revokeDesc": "The issuance fee covers revocation. The ACME gateway exempts this request from the block rate limit.",
      "safe.title": "Security and fees",
      "skip": "Skip to content",
      "tool.caa": "DNS CAA generator",
      "tool.caaIntro": "Enter a test domain to preview its DNS record locally. This tool never sends the domain to a server or changes DNS.",
      "tool.econ": "Node economics simulator",
      "tool.econIntro": "Set daily volumes and a sample conversion rate. This steady-state model uses the long-term issuance floor and annualized recycling. Actual issuance and timing vary.",
      "tool.guide": "Domain setup guide",
      "tool.home": "Back to QTN",
      "why.compact": "Compact proofs",
      "why.compactDesc": "A Merkle tree lets clients verify inclusion with a small proof, about 960 B in the 100 million certificate example.",
      "why.more": "Explore signing thresholds and proof sizes",
      "why.params": "The root committee requires 11 of 16 members. The issuing CA requires 9 of 13. The demo above models the root committee. The network uses a separate 43-of-64 quorum for block finality and two-second slots.",
      "why.pq": "Post-quantum signatures",
      "why.pqDesc": "Root, issuing CA and subscriber certificates use ML-DSA-65, the signature algorithm in FIPS 204.",
      "why.shared": "Shared signing authority",
      "why.sharedDesc": "Independent signers work together. A single operator cannot authorize a root signature.",
      "why.title": "Why QTN"
    },
    "zh": {
      "arch.a": "公共浏览器与 HTTPS",
      "arch.aDesc": "用本地根测试 ACME v2 证书签发与续期。面向浏览器的证书限定为服务器认证用途，公共信任仍需独立审计和根计划批准。",
      "arch.aLink": "浏览器入根计划",
      "arch.aTag": "Track A · 尚未进入浏览器根库",
      "arch.agent": "智能体身份",
      "arch.b": "应用与 AI 智能体",
      "arch.bDesc": "应用自主配置信任根，依托 QTN 账本核验智能体身份和服务证书，也可试验门限密钥派生。",
      "arch.bTag": "Track B · 测试网可验证",
      "arch.caption": "应用根（左，金色）与浏览器根（右，银色）共享底层账本，分别执行各自的信任策略。",
      "arch.diagram": "查看双轨信任根结构",
      "arch.keys": "密钥派生",
      "arch.mtls": "内网证书",
      "arch.title": "应用场景",
      "aria.home": "QuantumTrust Network 首页",
      "aria.lang": "语言切换",
      "aria.poolBar": "五池分配比例：L1 验证节点 35%、L2 门限签名 40%、MTC 归档镜像 15%、合规国库 7%、误签保险 3%",
      "aria.presets": "模拟预设情景",
      "aria.primaryNav": "主导航",
      "aria.quorumGrid": "16 个独立根签名节点分片",
      "aria.quorumPlate": "根签名模拟",
      "aria.raceScale": "全网活跃证书规模",
      "aria.smtChart": "稀疏默克尔证明体积：2-3 张证书为 158 字节，1 亿张证书为 960 字节",
      "btn.copied": "已复制",
      "btn.copy": "复制",
      "btn.copyFail": "复制失败",
      "caa.description": "在本地预览测试域名的 QTN CAA 记录。修改 DNS 前请核对现有 CA 授权。",
      "caa.hint": "迁移测试期间请保留现有 CA 的授权。仅保留 quantumtrust.network 可能导致当前 CA 无法续期。QTN 仍处于测试网阶段。",
      "caa.invalid": "请输入有效的域名，例如 example.com。通配符请使用复选框。",
      "caa.label": "测试域名",
      "caa.recordLabel": "CAA 资源记录 · ACME 签发完成前 8 小时内强制复核",
      "caa.standards": "已实现的国际密码与 PKI 标准",
      "caa.title": "DNS CAA 记录生成器 · QuantumTrust Network",
      "caa.wild": "通配符域名 (issuewild)",
      "copy.ctxCaa": " DNS CAA 记录",
      "crypto.auditSummary": "密码学参数与证明规格",
      "crypto.btnEs": "传统 ES256 签名",
      "crypto.btnMl": "ML-DSA-65 + 开启 pq_lock",
      "crypto.lockEngaged": "已锁定 (pq_lock = true)！现在试着点击左侧「传统 ES256 签名」模拟降级攻击。",
      "crypto.lockIdle": "先开启 pq_lock，再尝试 ES256 签名。",
      "crypto.lockPolicy": "账户签名策略",
      "crypto.lockRejected": "拦截成功：所有状态变更路径已永久拒绝传统 ES256 签名。",
      "crypto.lockReset": "重置演示",
      "crypto.modeDual": "平滑过渡兼容态",
      "crypto.modeLocked": "已永久锁定抗量子",
      "crypto.p1": "根 11-of-16 / 签发 CA 9-of-13；f + 1 均匀 U[-4, 4] 模 9 求和，6×6 满秩 Pedersen 盲化 ker(Bᵀ)={0}，仅导出截断值 w₁。",
      "crypto.p2": "基于 52-bit NTT 素数 Q_C = 2⁵² − 4095 的两轮噪声淹没快速终局；区块终局与 SMT 根签名严格域分离。",
      "crypto.p3": "257-bit 身份空间；每个副本在释放盲化分片前强制校验紧致 Plonky3 VetKdCiphertextAir STARK 证明。",
      "crypto.p4": "序列号来自提议者生成的随机区块熵。签名密钥材料不写入公开账本。",
      "crypto.paramsDesc": "每个终局区块提交覆盖域隔离命名空间的三根承诺 (state_root, block_mmb_root, ct_mmb_root)。以下比特安全度为内部 core-SVP 估算值，待第三方审计：",
      "crypto.paramsTitle": "公开可审计格密码参数与三根状态承诺",
      "crypto.revActive": "证书生效中",
      "crypto.revBtn": "模拟吊销",
      "crypto.revComplete": "✓ 已在单区块内完成吊销（消耗 0.00 QTN）",
      "crypto.revDoneBadge": "已免费吊销 · 0 GAS",
      "crypto.revIdle": "就绪 · 即使账户分文没有也能立即吊销",
      "crypto.revResetBtn": "重置演练",
      "crypto.revRunning": "正在通过优先通道执行 0 Gas 紧急吊销…",
      "crypto.revStep1": "1. 发起 0 Gas 吊销",
      "crypto.revStep2": "2. 豁免拥堵限流",
      "crypto.revStep3": "3. 入块并推送 CRL/ARI",
      "crypto.revWallet": "当前账户余额：0.00 QTN · 0 GAS",
      "crypto.smtAxis": "全网同时活跃证书规模（对数刻度）",
      "crypto.smtDesc": "以下是路径压缩的 SHA3-256 包含证明示例。实际大小取决于路径上的非空兄弟节点数量。",
      "crypto.smtTitle": "稀疏默克尔证明体积对数增长曲线（158 B → 960 B）",
      "cta.quickstart": "本地运行 Devnet",
      "cta.whitepaper": "阅读白皮书",
      "econ.costMtc": "每张 2 Gas · 适合高频自动续期网站与微服务",
      "econ.costRate": "链上自动定价：验证者中位数保底价 + 每小时产能供需调节",
      "econ.costVetkd": "每次 50 Gas · 隐私应用与 AI 机密密钥盲化派生",
      "econ.costX509": "每张 120 Gas · 传统设备兼容门限 ML-DSA-65 证书",
      "econ.deltaNeg": "净通缩 · 销毁量超过 3.942M 保底排放 + 25% 回流",
      "econ.deltaPos": "净增发补安全预算 · 保底排放 + 25% 回流 − 总销毁",
      "econ.deltaZero": "精确零通胀均衡 · 75% 永久净销毁恰好抵消保底排放",
      "econ.funding": "Gas 用于支付服务费用，服务商可通过 ACME EAB 代付。铸造 Gas 所销毁的 QTN 中，75% 永久退出流通，25% 通过 30 天移动平均逐步回流至安全预算。",
      "econ.insNote": "*保险池超出当前总流通量 5% 上限的溢出部分自动永久销毁（且不计入回流）。",
      "econ.kpiBudget": "全年节点安全激励预算",
      "econ.kpiBurn": "年销毁 QTN 总量",
      "econ.kpiDelta": "年净流通供应量变化",
      "econ.kpiNetBurn": "永久净退出流通 (75%)",
      "econ.kpiNetSub": "另有 25% 逐步回流至安全预算。",
      "econ.perDay": " / 日",
      "econ.poolsTitle": "五池按劳服务（PROOF-OF-SERVICE）激励分配比例",
      "econ.preBal": "零净通胀均衡点",
      "econ.preEarly": "早期冷启动",
      "econ.preScale": "年销毁约 5,000 万",
      "econ.recycled": "含 25% 销毁回流 {n} QTN",
      "econ.simHeader": "E-RoT · 销毁铸造模型",
      "econ.simTail": "1 亿枚创世参考量 · 每年 394.2 万 QTN 永续安全保底排放",
      "econ.slMtc": "每日 7 天期 MTC 短期证书量",
      "econ.slRate": "假设铸造汇率（每 1,000 Gas 需销毁 QTN）",
      "econ.slVetkd": "每日 PQ-vetKD 无托管密钥派生次数",
      "econ.slX509": "每日 90 天期传统兼容 X.509 证书量",
      "econ.srSummary": "年销毁 {burn} QTN，年净供应变化 {delta} QTN，节点安全预算 {budget} QTN。",
      "economics.description": "模拟证书签发与密钥派生量对 QTN 年销毁量、供应变化和五个奖励池的影响。",
      "economics.title": "节点经济模拟器 · QuantumTrust Network",
      "fees.caption": "单次操作的 Gas 用量",
      "fees.key": "PQ-vetKD 密钥派生",
      "fees.mtc7": "7 天 MTC 证书",
      "fees.mtc90": "90 天 MTC 证书或智能体身份",
      "fees.rev": "证书吊销",
      "fees.service": "操作类型",
      "fees.x7": "7 天门限 X.509 证书",
      "fees.x90": "90 天门限 X.509 证书",
      "foot.acct": "AccountId 规范",
      "foot.api": "API 参考",
      "foot.blueprint": "协议蓝图",
      "foot.brand": "品牌资产",
      "foot.docs": "文档",
      "foot.github": "GitHub 仓库",
      "foot.gov": "治理与权责",
      "foot.guide": "用户指南",
      "foot.project": "项目",
      "foot.tools": "开发者工具",
      "foot.whitepaper": "白皮书",
      "hero.line1": "开源的抗量子证书",
      "hero.line2": "与数字身份网络",
      "hero.run": "本地运行 Devnet",
      "hero.skip": "跳过根签名演示",
      "hero.stage": "v0.5.0 测试网原型 · 仅供开发验证",
      "hero.sub": "QTN 为网站、应用和 AI 智能体提供可验证的身份。根签名需要 16 个节点中的至少 11 个参与。每次签发都可在公开账本上核验。",
      "home.description": "在本地测试网体验开源抗量子证书、门限根签名和数字身份验证。QTN 当前仅供开发验证。",
      "home.title": "QuantumTrust Network · 抗量子证书与数字身份网络",
      "motion.pause": "暂停动画",
      "motion.play": "播放动画",
      "nav.close": "关闭",
      "nav.menu": "菜单",
      "nav.roadmap": "项目进展",
      "nav.scenarios": "应用场景",
      "nav.security": "安全与费用",
      "nav.why": "核心优势",
      "pool.arc": "MTC 归档镜像",
      "pool.ins": "误签赔付保险*",
      "pool.sig": "L2 门限签名",
      "pool.tre": "合规审计国库",
      "pool.val": "L1 验证节点",
      "qs.alt": "本地签名，关闭水龙头",
      "qs.build": "编译节点与命令行工具",
      "qs.checkHelp": "可选验证。在仓库根目录执行。ACME 测试需安装 cryptography 50+ 与 OpenSSL 4.1+。",
      "qs.cli": "创建账户并铸造 Gas",
      "qs.extra": "编译和测试整个工作区",
      "qs.keep": "在终端一启动节点，保持在 127.0.0.1:18880 运行。仅使用隔离的测试密钥。此模式启用本地签名、水龙头和回环 HTTP 验证。",
      "qs.keys": "在终端二进入刚克隆的 qtn 目录，生成仅供测试的临时密钥。下一步继续使用同一个终端。",
      "qs.lead": "准备 Rust 工具链和两个终端。最后一步用 Python 3 读取账户 ID。首次编译耗时取决于本机环境。",
      "qs.node": "启动测试节点",
      "qs.other": "其他启动方式与完整验证",
      "qs.otherHelp": "备选启动方式。省略 --dev 会关闭水龙头。使用单独的数据目录，复用端口前先停止测试节点。",
      "qs.proof": "验证账户证明",
      "qs.title": "本地运行 Devnet",
      "qs.valid": "成功时会看到 VALID 和第三步生成的账户 ID。此演示默认信任本地节点首次返回的共识公钥。独立核验时，请用 --consensus-pk-digest 指定经其他渠道确认的公钥摘要。",
      "quorum.drop": "再断开 1 个节点",
      "quorum.hint": "点选节点模拟离线或恢复。可用方向键在节点之间移动。",
      "quorum.ok": "模拟 · {n}/16 在线，可签名",
      "quorum.reset": "恢复至 11/16",
      "quorum.share": "签名方 ({r},{c})",
      "quorum.unmet": "模拟 · {n}/16 在线，暂停签名",
      "race.iw10": "IW10 首包上限 (10 包)",
      "race.legacyDone": "证书链用 14 个包传完",
      "race.legacyName": "传统抗量子 X.509 多级证书链（终端证书 + 中间 CA + 透明度时间戳）",
      "race.legacyStat": "~20,000 B · 约需 14 个 TCP 数据包",
      "race.legacyWarn": "超过示例中 10 个数据包的初始窗口",
      "race.play": "开始模拟",
      "race.qtnDone": "证明用 1 个包传完",
      "race.qtnName": "QuantumTrust 默克尔树证书（MTC 内联包含证明）",
      "race.qtnOk": "示例中单个数据包即可容纳包含证明",
      "race.qtnStat": "{bytes} B · 仅需 1 个数据包（体积缩减 {pct}）",
      "race.ready": "点击上方按钮开始模拟",
      "race.replay": "再次模拟",
      "race.scale100m": "1 亿张规模",
      "race.scale1k": "1,000 张规模",
      "race.scale1m": "100 万张规模",
      "race.srDone": "示例中，MTC 包含证明为 {bytes} 字节，占 1 个数据包。X.509 证书链占 14 个数据包。",
      "race.stalled": "超出首包窗口，等待第 2 轮网络往返…",
      "race.sub": "选择活跃证书规模，对比示例 X.509 证书链与 MTC 包含证明的数据量。估算不含其他握手数据和实际网络条件。",
      "race.title": "握手数据量模拟",
      "road.browser": "浏览器信任与 Chrome 政策",
      "road.browserDesc": "Track A 当前为软件原型。认证硬件密钥托管、WebTrust 或 ETSI 审计及浏览器根计划审批均待完成。",
      "road.cqrpPolicy": "Chrome 抗量子根计划政策（MTC）",
      "road.day": "还有 1 天",
      "road.days": "还有 {n} 天",
      "road.deadline": "2027 年 3 月 15 日 · Chrome 自动化要求",
      "road.next": "主网上线前",
      "road.nextDesc": "仍需完成独立密码学与共识审计、多网络域名核验及分布式部署验证。",
      "road.notice": "v0.5.0 仅供开发验证，请勿用于生产 TLS 私钥或真实资产托管。",
      "road.policy": "Chrome 根计划政策",
      "road.policyNote": "此节点针对 Chrome 根库内 CA 的自动化要求。QTN 尚无确定的入根日期。",
      "road.ready": "测试网可验证",
      "road.readyDesc": "可在本地验证 ACME v2、证书吊销与账户证明。仓库还包括多主机共识组件和实验性 MPC 工具。",
      "road.title": "项目进展",
      "safe.ledger": "重放签发与吊销记录",
      "safe.ledgerDesc": "签发、轮换与吊销写入终局区块。验证者可以逐块重放操作，对照区块中的状态承诺复核结果。",
      "safe.lock": "用 pq_lock 防止算法降级",
      "safe.lockDesc": "添加 ML-DSA-65 凭证后，可开启 pq_lock 永久拒绝传统账户签名。下方可模拟这一过程。",
      "safe.revoke": "零余额也能吊销证书",
      "safe.revokeDesc": "吊销费用在签发时预付，ACME 网关对吊销请求豁免出块限速。",
      "safe.title": "安全与费用",
      "skip": "跳至正文",
      "tool.caa": "DNS CAA 记录生成器",
      "tool.caaIntro": "输入测试域名，在本地生成记录预览。域名不会上传，工具也不会修改 DNS。",
      "tool.econ": "节点经济模拟器",
      "tool.econIntro": "调整每日用量和假设铸造汇率，查看长期保底排放下的年度估算。模型将回流按年折算，实际分配随出块与平滑回流进度而变化。",
      "tool.guide": "域名接入指南",
      "tool.home": "返回 QTN 首页",
      "why.compact": "轻量验证",
      "why.compactDesc": "客户端可用默克尔树证明核验证书。在 1 亿张活跃证书的示例中，包含证明约为 960 B。",
      "why.more": "查看签名门限与证明大小",
      "why.params": "上方演示模拟根委员会的 11/16 门限，签发 CA 使用 9/13 门限。区块终局由另一组验证节点以 43/64 门限确认，每个时隙 2 秒。",
      "why.pq": "抗量子签名",
      "why.pqDesc": "从根证书到终端证书，使用 FIPS 204 标准中的 ML-DSA-65 签名算法。",
      "why.shared": "多方共管密钥",
      "why.sharedDesc": "根签名需要多方协作，单个节点无法独立签发。签发和吊销记录可逐块复核。",
      "why.title": "核心优势"
    }
  };

  const CANONICAL_QUORUM = [
    1, 1, 1, 0,
    1, 0, 0, 1,
    1, 0, 2, 1,
    0, 1, 1, 2,
  ];
  const QUORUM_THRESHOLD = 11;
  const PERPETUAL_TAIL_YEAR_QTN = 3_942_000n; // 0.25 QTN/block * 15,768,000 blocks/yr
  const DAYS_PER_YEAR = 365n;

  const RACE_SCALES = {
    '1k':   { bytes: 429, reduction: '97.9%', fillPct: 29 },
    '1m':   { bytes: 748, reduction: '96.3%', fillPct: 51 },
    '100m': { bytes: 960, reduction: '95.2%', fillPct: 66 },
  };
  const PACKET_SLOTS = 20;
  const LEGACY_PACKETS = 14; // ~20,000 B across ~1,460 B MSS segments (exceeds 10-packet IW10)
  const QTN_PACKETS = 1;     // < 1 KB fits inside 1 single packet

  let currentLang = detectInitialLang();
  let quorumState = [...CANONICAL_QUORUM];
  let pqLocked = false;
  let ratchetMode = 'idle'; // 'idle' | 'engaged' | 'rejected'
  let currentRaceScale = '100m';
  let raceState = 'idle'; // 'idle' | 'qtn-done' | 'stalled' | 'done'
  let raceTimers = [];
  let revokeState = 'idle'; // 'idle' | 'running' | 'done'
  let revokeTimers = [];
  let lastAnnouncedCopyMsg = '';
  let servoRaf = 0;
  const copyTimers = new WeakMap();
  const tickTimers = new WeakMap();

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionOK = () => document.documentElement.dataset.motion === 'on';

  function setMotion(preference) {
    const on = preference ? preference === 'on' : !motionQuery.matches;
    document.documentElement.dataset.motion = on ? 'on' : 'off';
    document.dispatchEvent(new CustomEvent('qtn:motion', { detail: on }));
  }

  function readMotion() {
    try { return localStorage.getItem('qtn_motion'); } catch { return null; }
  }

  setMotion(readMotion());
  motionQuery.addEventListener('change', () => setMotion(readMotion()));
  document.getElementById('motion-toggle').addEventListener('click', () => {
    const preference = motionOK() ? 'off' : 'on';
    setMotion(preference);
    try { localStorage.setItem('qtn_motion', preference); } catch { /* session only */ }
  });

  function relay(el) {
    if (!el || !motionOK() || typeof el.animate !== 'function') return;
    el.animate(
      [
        { opacity: 0.45, transform: 'scale(1.04)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      { duration: 160, easing: 'cubic-bezier(0.2, 0.9, 0.1, 1)' }
    );
  }

  /* Ticker: wrap digits that changed (right-aligned) so they flash once, then restore plain text. */
  function setTicking(el, text) {
    if (!el) return;
    const pending = tickTimers.get(el);
    if (pending) {
      window.clearTimeout(pending);
      tickTimers.delete(el);
    }
    const prev = el.textContent;
    if (prev === text) return;
    if (!prev || !motionOK()) {
      el.textContent = text;
      return;
    }
    const offset = text.length - prev.length;
    const nodes = [];
    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      if (/\d/.test(ch) && ch !== prev[i - offset]) {
        const span = document.createElement('span');
        span.className = 'kpi-tick';
        span.textContent = ch;
        nodes.push(span);
      } else {
        nodes.push(ch);
      }
    }
    el.replaceChildren(...nodes);
    tickTimers.set(
      el,
      window.setTimeout(() => {
        tickTimers.delete(el);
        if (el.textContent === text) el.textContent = text;
      }, 260)
    );
  }

  function detectInitialLang() {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'zh' || param === 'en') return param;
    try {
      const saved = window.localStorage.getItem('qtn_lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch {
      // ignore storage failure in private browsing
    }
    return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function fmt(key, vars = {}) {
    return t(key).replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
  }

  function formatInt(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function formatCompactQtn(n) {
    const abs = n < 0n ? -n : n;
    const sign = n < 0n ? '-' : '';
    if (abs >= 1_000_000n) {
      const whole = abs / 1_000_000n;
      const hundredths = ((abs % 1_000_000n) * 100n + 500_000n) / 1_000_000n;
      if (hundredths === 100n) return `${sign}${whole + 1n}.00M QTN`;
      return `${sign}${whole}.${hundredths.toString().padStart(2, '0')}M QTN`;
    }
    if (abs >= 1_000n) {
      const whole = abs / 1_000n;
      const tenths = ((abs % 1_000n) * 10n + 500n) / 1_000n;
      if (tenths === 10n) return `${sign}${whole + 1n}.0K QTN`;
      return `${sign}${whole}.${tenths}K QTN`;
    }
    return `${sign}${abs} QTN`;
  }

  function renderCountdown() {
    const el = document.getElementById('deadline-text');
    const days = Math.ceil((Date.UTC(2027, 2, 15) - Date.now()) / 86_400_000);
    el.textContent = days > 1 ? fmt('road.days', { n: days }) : days === 1 ? t('road.day') : '';
  }

  // The canonical Quorum Q already has five offline shares. One more halts signing.
  const grid = document.getElementById('quorum-grid');
  const action = document.getElementById('quorum-fault');
  function initQuorum() {
    for (let i = 0; i < CANONICAL_QUORUM.length; i++) {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'share-btn';
      node.tabIndex = i === 0 ? 0 : -1;
      if (CANONICAL_QUORUM[i] === 2) node.dataset.tail = 'true';
      node.addEventListener('click', () => {
        quorumState[i] = quorumState[i] ? 0 : CANONICAL_QUORUM[i] || 1;
        renderQuorum();
      });
      grid.append(node);
    }
    // One Tab stop for the entire demo grid. Leave Tab/Shift+Tab to the browser.
    const nodes = [...grid.querySelectorAll('button')];
    grid.addEventListener('focusin', ({ target }) => {
      nodes.forEach(node => { node.tabIndex = node === target ? 0 : -1; });
    });
    grid.addEventListener('keydown', event => {
      const i = nodes.indexOf(event.target);
      const next = {
        ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 4, ArrowUp: i - 4,
        Home: 0, End: nodes.length - 1,
      }[event.key];
      if (next === undefined || event.metaKey || event.altKey || event.ctrlKey) return;
      event.preventDefault();
      nodes[(next + nodes.length) % nodes.length].focus();
    });
    action.addEventListener('click', () => {
      const initial = atDefaultQuorum();
      quorumState = [...CANONICAL_QUORUM];
      if (initial) quorumState[0] = 0;
      renderQuorum();
    });
  }

  function atDefaultQuorum() {
    return quorumState.every((share, i) => share === CANONICAL_QUORUM[i]);
  }

  function renderQuorum() {
    const active = quorumState.filter(Boolean).length;
    const valid = active >= QUORUM_THRESHOLD;
    grid.closest('aside').dataset.valid = String(valid);
    grid.dataset.bridge = String(Boolean(quorumState[10] && quorumState[15]));
    grid.querySelectorAll('button').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(Boolean(quorumState[i])));
      btn.setAttribute('aria-label', fmt('quorum.share', { r: Math.floor(i / 4) + 1, c: i % 4 + 1 }));
    });
    document.getElementById('quorum-state-text').textContent =
      fmt(valid ? 'quorum.ok' : 'quorum.unmet', { n: active });
    action.textContent = t(atDefaultQuorum() ? 'quorum.drop' : 'quorum.reset');
    document.dispatchEvent(new CustomEvent('qtn:quorum', { detail: { valid, state: [...quorumState] } }));
  }

  /* Interactive HTTPS Handshake Packet Race (~20 KB vs < 1 KB) */
  function clearRaceTimers() {
    raceTimers.forEach((id) => window.clearTimeout(id));
    raceTimers = [];
    document.querySelectorAll('.ack-pkt').forEach((el) => el.remove());
  }

  function buildTrackSegments(trackEl, filledCount, kind, fillPct = 100) {
    if (!trackEl) return;
    const nodes = [];
    for (let i = 0; i < PACKET_SLOTS; i += 1) {
      const seg = document.createElement('span');
      seg.className = 'pkt-seg';
      if (i < filledCount) {
        seg.dataset.filled = kind;
        if (kind === 'qtn') seg.style.setProperty('--fill-pct', `${fillPct}%`);
      }
      nodes.push(seg);
    }
    trackEl.replaceChildren(...nodes);
  }

  function renderHandshakeText() {
    const cfg = RACE_SCALES[currentRaceScale] || RACE_SCALES['100m'];
    const legStat = document.getElementById('race-legacy-stat');
    const qtnStat = document.getElementById('race-qtn-stat');
    const legState = document.getElementById('race-legacy-state');
    const qtnState = document.getElementById('race-qtn-state');
    const playBtn = document.getElementById('race-play-btn');

    if (legStat) legStat.textContent = t('race.legacyStat');
    if (qtnStat) qtnStat.textContent = fmt('race.qtnStat', { bytes: cfg.bytes, pct: cfg.reduction });

    if (playBtn) {
      playBtn.textContent = raceState === 'done' ? t('race.replay') : t('race.play');
    }

    if (legState && qtnState) {
      if (raceState === 'idle') {
        legState.textContent = t('race.ready');
        qtnState.textContent = t('race.ready');
      } else if (raceState === 'qtn-done') {
        legState.textContent = t('race.ready');
        qtnState.textContent = t('race.qtnDone');
      } else if (raceState === 'stalled') {
        legState.textContent = t('race.stalled');
        qtnState.textContent = t('race.qtnDone');
      } else if (raceState === 'done') {
        legState.textContent = t('race.legacyDone');
        qtnState.textContent = t('race.qtnDone');
      }
    }
  }

  function announceRaceComplete() {
    const sr = document.getElementById('race-status-sr');
    if (!sr) return;
    const cfg = RACE_SCALES[currentRaceScale] || RACE_SCALES['100m'];
    sr.textContent = '';
    requestAnimationFrame(() => {
      sr.textContent = fmt('race.srDone', { bytes: cfg.bytes });
    });
  }

  function playHandshakeRace() {
    clearRaceTimers();
    const legTrack = document.getElementById('track-legacy');
    const qtnTrack = document.getElementById('track-qtn');
    if (!legTrack || !qtnTrack) return;

    const cfg = RACE_SCALES[currentRaceScale] || RACE_SCALES['100m'];

    if (!motionOK()) {
      buildTrackSegments(legTrack, LEGACY_PACKETS, 'legacy');
      buildTrackSegments(qtnTrack, QTN_PACKETS, 'qtn', cfg.fillPct);
      raceState = 'done';
      renderHandshakeText();
      announceRaceComplete();
      return;
    }

    // Start empty
    buildTrackSegments(legTrack, 0, 'legacy');
    buildTrackSegments(qtnTrack, 0, 'qtn', cfg.fillPct);
    raceState = 'idle';
    renderHandshakeText();

    const legSegs = Array.from(legTrack.children);
    const qtnSegs = Array.from(qtnTrack.children);

    // QTN single-packet MTC arrives almost immediately (95ms)
    raceTimers.push(
      window.setTimeout(() => {
        if (qtnSegs[0]) {
          qtnSegs[0].dataset.filled = 'qtn';
          qtnSegs[0].style.setProperty('--fill-pct', `${cfg.fillPct}%`);
          qtnSegs[0].dataset.animating = 'true';
        }
        if (raceState === 'idle') raceState = 'qtn-done';
        renderHandshakeText();
      }, 95)
    );
    raceTimers.push(
      window.setTimeout(() => {
        if (qtnSegs[0]) delete qtnSegs[0].dataset.animating;
      }, 320)
    );

    // Legacy PQ X.509 sends first 10 packets (IW10 limit), stalls for extra RTT, then sends 11..14
    for (let i = 0; i < LEGACY_PACKETS; i += 1) {
      const stallOffset = i >= 10 ? 480 : 0;
      const delay = 80 + i * 55 + stallOffset;
      raceTimers.push(
        window.setTimeout(() => {
          if (legSegs[i]) {
            legSegs[i].dataset.filled = 'legacy';
            legSegs[i].dataset.animating = 'true';
            raceTimers.push(
              window.setTimeout(() => {
                if (legSegs[i]) delete legSegs[i].dataset.animating;
              }, 180)
            );
          }
          if (i === 9) {
            raceState = 'stalled';
            renderHandshakeText();
            const wrap = legTrack.parentElement;
            if (wrap) {
              const ack = document.createElement('span');
              ack.className = 'ack-pkt';
              ack.setAttribute('aria-hidden', 'true');
              wrap.append(ack);
              raceTimers.push(window.setTimeout(() => ack.remove(), 500));
            }
          }
          if (i === LEGACY_PACKETS - 1) {
            raceState = 'done';
            renderHandshakeText();
            announceRaceComplete();
          }
        }, delay)
      );
    }
  }

  function initHandshakeRace() {
    const legTrack = document.getElementById('track-legacy');
    const qtnTrack = document.getElementById('track-qtn');
    const cfg = RACE_SCALES[currentRaceScale] || RACE_SCALES['100m'];
    buildTrackSegments(legTrack, LEGACY_PACKETS, 'legacy');
    buildTrackSegments(qtnTrack, QTN_PACKETS, 'qtn', cfg.fillPct);

    document.querySelectorAll('[data-race-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentRaceScale = btn.dataset.raceScale || '100m';
        document.querySelectorAll('[data-race-scale]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        playHandshakeRace();
      });
    });

    document.getElementById('race-play-btn')?.addEventListener('click', () => {
      playHandshakeRace();
    });
  }

  /* pq_lock One-Way Ratchet Micro-Demo */
  function initRatchet() {
    const btnEs = document.getElementById('ratchet-es');
    const btnMl = document.getElementById('ratchet-ml');
    const reset = document.getElementById('ratchet-reset');
    if (!btnEs || !btnMl || !reset) return;

    btnMl.addEventListener('click', () => {
      const engaging = !pqLocked;
      pqLocked = true;
      ratchetMode = 'engaged';
      renderRatchet();
      if (engaging && motionOK()) {
        relay(document.getElementById('ratchet-status'));
        const pawl = btnMl.parentElement?.querySelector('span');
        if (pawl && typeof pawl.animate === 'function') {
          pawl.animate([{ translate: '0 0' }, { translate: '6px 0' }], { duration: 180, easing: 'cubic-bezier(0.2, 0.9, 0.1, 1)' });
        }
      }
    });

    btnEs.addEventListener('click', () => {
      if (!pqLocked) return;
      btnEs.classList.remove('ratchet-shake');
      void btnEs.offsetWidth;
      btnEs.classList.add('ratchet-shake');
      ratchetMode = 'rejected';
      renderRatchet();
    });

    reset.addEventListener('click', () => {
      btnMl.focus();
      pqLocked = false;
      ratchetMode = 'idle';
      renderRatchet();
    });
  }

  function renderRatchet() {
    const status = document.getElementById('ratchet-status');
    const btnEs = document.getElementById('ratchet-es');
    const btnMl = document.getElementById('ratchet-ml');
    const row = document.getElementById('ratchet-msg-row');
    const msg = document.getElementById('ratchet-msg');
    const reset = document.getElementById('ratchet-reset');
    if (!status || !btnEs || !btnMl || !row || !msg || !reset) return;

    if (!pqLocked) {
      status.dataset.locked = 'false';
      status.textContent = t('crypto.modeDual');
      btnEs.dataset.active = 'true';
      btnEs.dataset.disabledVisual = 'false';
      btnMl.dataset.active = 'false';
      row.dataset.tone = 'idle';
      msg.textContent = t('crypto.lockIdle');
      reset.hidden = true;
    } else {
      status.dataset.locked = 'true';
      status.textContent = t('crypto.modeLocked');
      btnEs.dataset.active = 'false';
      btnEs.dataset.disabledVisual = 'true';
      btnMl.dataset.active = 'true';
      reset.hidden = false;
      if (ratchetMode === 'rejected') {
        row.dataset.tone = 'err';
        msg.textContent = t('crypto.lockRejected');
      } else {
        row.dataset.tone = 'ok';
        msg.textContent = t('crypto.lockEngaged');
      }
    }
  }

  /* 0-Gas Empty-Balance Emergency Revocation Drill */
  function clearRevokeTimers() {
    revokeTimers.forEach((id) => window.clearTimeout(id));
    revokeTimers = [];
  }

  function renderRevokeDrill() {
    const badge = document.getElementById('revoke-badge');
    const btn = document.getElementById('revoke-run-btn');
    const msg = document.getElementById('revoke-status-msg');
    const steps = document.querySelectorAll('#revoke-steps .revoke-step');
    if (!badge || !btn || !msg) return;

    if (revokeState === 'idle') {
      badge.dataset.revoked = 'false';
      badge.textContent = t('crypto.revActive');
      btn.textContent = t('crypto.revBtn');
      msg.textContent = t('crypto.revIdle');
      steps.forEach((s) => { s.dataset.done = 'false'; });
    } else if (revokeState === 'running') {
      badge.dataset.revoked = 'false';
      badge.textContent = t('crypto.revActive');
      btn.textContent = t('crypto.revResetBtn');
      msg.textContent = t('crypto.revRunning');
    } else {
      badge.dataset.revoked = 'true';
      badge.textContent = t('crypto.revDoneBadge');
      btn.textContent = t('crypto.revResetBtn');
      msg.textContent = t('crypto.revComplete');
      steps.forEach((s) => { s.dataset.done = 'true'; });
    }
  }

  function initRevokeDrill() {
    const btn = document.getElementById('revoke-run-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      clearRevokeTimers();
      const steps = Array.from(document.querySelectorAll('#revoke-steps .revoke-step'));

      if (revokeState !== 'idle') {
        revokeState = 'idle';
        renderRevokeDrill();
        return;
      }

      if (!motionOK()) {
        revokeState = 'done';
        renderRevokeDrill();
        return;
      }

      revokeState = 'running';
      steps.forEach((s) => { s.dataset.done = 'false'; });
      renderRevokeDrill();

      steps.forEach((stepEl, idx) => {
        revokeTimers.push(
          window.setTimeout(() => {
            stepEl.dataset.done = 'true';
            if (idx === steps.length - 1) {
              revokeState = 'done';
              renderRevokeDrill();
              const badge = document.getElementById('revoke-badge');
              if (badge && typeof badge.animate === 'function') {
                badge.animate([{ scale: '1.16' }, { scale: '1' }], { duration: 160, easing: 'cubic-bezier(0.2, 0.9, 0.1, 1)' });
              }
            }
          }, 150 + idx * 210)
        );
      });
    });
  }

  /* Pure-Integer BigInt E-RoT Pure-BME Economics Simulator */
  const PRESETS = {
    early:    { mtc: 20_000,  x509: 1_000,  vetkd: 2_000,  rate: 10 },
    balanced: { mtc: 100_000, x509: 3_000,  vetkd: 8_000,  rate: 15 }, // exact 5,256,000 burn -> 0 net delta
    scale:    { mtc: 250_000, x509: 10_000, vetkd: 20_000, rate: 50 }, // 49,275,000 burn/yr
  };

  function syncRangeFallback(slider) {
    if (CSS.supports && CSS.supports('accent-color', 'auto')) return;
    const min = Number(slider.min) || 0;
    const max = Number(slider.max) || 100;
    const val = Number(slider.value) || 0;
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    slider.style.setProperty('--progress', `${pct}%`);
  }

  function initErot() {
    const ids = ['sl-mtc', 'sl-x509', 'sl-vetkd', 'sl-rate'];
    ids.forEach((id) => {
      const sl = document.getElementById(id);
      if (!sl) return;
      syncRangeFallback(sl);
      sl.addEventListener('input', () => {
        if (servoRaf) {
          window.cancelAnimationFrame(servoRaf);
          servoRaf = 0;
        }
        syncRangeFallback(sl);
        renderErot(false);
      });
      sl.addEventListener('change', () => {
        renderErot(true);
      });
    });

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRESETS[btn.dataset.preset];
        if (!p) return;
        const map = { 'sl-mtc': p.mtc, 'sl-x509': p.x509, 'sl-vetkd': p.vetkd, 'sl-rate': p.rate };
        servoTo(map);
      });
    });
  }

  function servoTo(map) {
    const moves = Object.entries(map)
      .map(([id, to]) => {
        const sl = document.getElementById(id);
        return sl ? { sl, from: Number(sl.value), to, step: Number(sl.step) || 1 } : null;
      })
      .filter(Boolean);
    if (servoRaf) {
      window.cancelAnimationFrame(servoRaf);
      servoRaf = 0;
    }
    const applyAt = (t) => {
      moves.forEach(({ sl, from, to, step }) => {
        const v = t >= 1 ? to : Math.round((from + (to - from) * t) / step) * step;
        sl.value = String(v);
        syncRangeFallback(sl);
      });
    };
    if (!motionOK()) {
      applyAt(1);
      renderErot(true);
      return;
    }
    const duration = 220;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - (1 - p) * (1 - p) * (1 - p);
      applyAt(eased);
      renderErot(p >= 1);
      if (p < 1) {
        servoRaf = window.requestAnimationFrame(tick);
      } else {
        servoRaf = 0;
      }
    };
    servoRaf = window.requestAnimationFrame(tick);
  }

  function renderErot(announce = false) {
    const mtcEl = document.getElementById('sl-mtc');
    const x509El = document.getElementById('sl-x509');
    const vetkdEl = document.getElementById('sl-vetkd');
    const rateEl = document.getElementById('sl-rate');
    if (!mtcEl || !x509El || !vetkdEl || !rateEl) return;

    const mtcNum = Number(mtcEl.value);
    const x509Num = Number(x509El.value);
    const vetkdNum = Number(vetkdEl.value);
    const rateNum = Number(rateEl.value);

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      const p = PRESETS[btn.dataset.preset];
      const matched = Boolean(
        p &&
        p.mtc === mtcNum &&
        p.x509 === x509Num &&
        p.vetkd === vetkdNum &&
        p.rate === rateNum
      );
      btn.setAttribute('aria-pressed', String(matched));
    });

    const mtc = BigInt(mtcEl.value);
    const x509 = BigInt(x509El.value);
    const vetkd = BigInt(vetkdEl.value);
    const ratePer1k = BigInt(rateEl.value);

    const perDaySuffix = t('econ.perDay');
    document.getElementById('val-mtc').textContent = `${formatInt(mtc)}${perDaySuffix}`;
    document.getElementById('val-x509').textContent = `${formatInt(x509)}${perDaySuffix}`;
    document.getElementById('val-vetkd').textContent = `${formatInt(vetkd)}${perDaySuffix}`;
    document.getElementById('val-rate').textContent = `${formatInt(ratePer1k)} QTN`;

    const dailyGas = mtc * 2n + x509 * 120n + vetkd * 50n;
    const annualGas = dailyGas * DAYS_PER_YEAR;
    const annualBurnQtn = (annualGas * ratePer1k) / 1000n;
    const recycledQtn = (annualBurnQtn * 2500n) / 10000n;
    const permanentNetBurn = annualBurnQtn - recycledQtn;
    const securityBudget = PERPETUAL_TAIL_YEAR_QTN + recycledQtn;
    const netSupplyDelta = securityBudget - annualBurnQtn;

    setTicking(document.getElementById('out-burn'), formatInt(annualBurnQtn));
    document.getElementById('out-gas-day').textContent = `${formatInt(dailyGas)} Gas${perDaySuffix}`;

    const deltaEl = document.getElementById('out-delta');
    const deltaSign = netSupplyDelta > 0n ? '+' : '';
    const deltaFormatted = `${deltaSign}${formatInt(netSupplyDelta)}`;
    setTicking(deltaEl, deltaFormatted);
    deltaEl.dataset.tone = netSupplyDelta <= 0n ? 'deflate' : 'idle';

    const deltaNote = document.getElementById('out-delta-note');
    if (netSupplyDelta < 0n) deltaNote.textContent = t('econ.deltaNeg');
    else if (netSupplyDelta === 0n) deltaNote.textContent = t('econ.deltaZero');
    else deltaNote.textContent = t('econ.deltaPos');

    setTicking(document.getElementById('out-net75'), formatInt(permanentNetBurn));
    setTicking(document.getElementById('out-budget'), formatInt(securityBudget));
    document.getElementById('out-recycle').textContent = fmt('econ.recycled', { n: formatInt(recycledQtn) });

    document.getElementById('pool-val-qtn').textContent = formatCompactQtn((securityBudget * 35n) / 100n);
    document.getElementById('pool-sig-qtn').textContent = formatCompactQtn((securityBudget * 40n) / 100n);
    document.getElementById('pool-arc-qtn').textContent = formatCompactQtn((securityBudget * 15n) / 100n);
    document.getElementById('pool-tre-qtn').textContent = formatCompactQtn((securityBudget * 7n) / 100n);
    document.getElementById('pool-ins-qtn').textContent = formatCompactQtn((securityBudget * 3n) / 100n);

    if (announce) {
      const sr = document.getElementById('erot-status-sr');
      if (sr) {
        sr.textContent = fmt('econ.srSummary', {
          burn: formatInt(annualBurnQtn),
          delta: deltaFormatted,
          budget: formatInt(securityBudget),
        });
      }
    }
  }

  function renderCaa() {
    const domain = document.getElementById('caa-domain');
    const wild = document.getElementById('caa-wild');
    const output = document.getElementById('caa-output');
    const raw = domain.value.trim().toLowerCase();
    const name = raw.replace(/^https?:\/\//, '').split('/')[0].replace(/:\d+$/, '').replace(/\.$/, '');
    // Never silently discard invalid characters and authorize a different hostname.
    const labels = name.split('.');
    const valid = name.length <= 253 && labels.length >= 2 && !/^\d+$/.test(labels[labels.length - 1])
      && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label));
    const message = valid ? '' : t('caa.invalid');
    domain.setCustomValidity(message);
    domain.setAttribute('aria-invalid', String(!valid));
    document.getElementById('caa-error').textContent = message;
    const tag = wild.checked ? 'issuewild' : 'issue';
    output.textContent = valid ? `${name}. IN CAA 0 ${tag} "quantumtrust.network"` : '';
    document.querySelector('[commandfor="caa-output"]').disabled = !valid;
  }

  /* Copy Button via Invoker Commands + single-path fallback */
  function setCopyButtonText(button, text) {
    const label = button.querySelector('.copy-label');
    if (label) label.textContent = text;
    else button.textContent = text;
  }

  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement('textarea'), { value: text });
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  function reportCopy(button, ok) {
    const tip = button.nextElementSibling;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');

    let message = ok ? t('btn.copied') : t('btn.copyFail');
    if (message === lastAnnouncedCopyMsg) message += '\u00A0';
    lastAnnouncedCopyMsg = message;

    if (tip) tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    setCopyButtonText(button, ok ? `✓ ${t('btn.copied')}` : t('btn.copyFail'));
    if (tip) {
      requestAnimationFrame(() => {
        tip.textContent = message;
      });
    }

    copyTimers.set(
      button,
      window.setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        setCopyButtonText(button, t('btn.copy'));
        if (tip) tip.textContent = '';
      }, 1800)
    );
  }

  async function executeCopy(button, target) {
    const text = target.matches('input, textarea')
      ? target.value
      : (target.innerText || target.textContent || '').trim();
    if (!text) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopy(text)) {
        throw new Error('copy-unavailable');
      }
      reportCopy(button, true);
    } catch {
      try {
        if (legacyCopy(text)) {
          reportCopy(button, true);
          return;
        }
      } catch {
        // fall through
      }
      reportCopy(button, false);
    }
  }

  function initCopyButtons() {
    if ('commandForElement' in HTMLButtonElement.prototype) {
      document.addEventListener(
        'command',
        (event) => {
          if (event.command === '--copy' && event.source && event.target) {
            executeCopy(event.source, event.target);
          }
        },
        true
      );
    } else {
      document.addEventListener('click', (event) => {
        if (event.defaultPrevented) return;
        const button = event.target.closest('button[command="--copy"]');
        if (!button) return;
        const target = document.getElementById(button.getAttribute('commandfor') || '');
        if (target) executeCopy(button, target);
      });
    }
  }

  // Keep a single set of links. Compact navigation also contains the language controls.
  function initNavigation() {
    const menu = document.getElementById('site-menu');
    const toggle = document.getElementById('mobile-menu-btn');
    const desktop = matchMedia('(min-width: 62rem)');
    const native = 'popover' in HTMLElement.prototype;
    function sync(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = t(open ? 'nav.close' : 'nav.menu');
    }
    function close() {
      if (desktop.matches) return;
      if (native) menu.hidePopover();
      else menu.hidden = true;
      sync(false);
    }
    function layout() {
      const focused = menu.contains(document.activeElement);
      if (desktop.matches) {
        menu.removeAttribute('popover');
        menu.hidden = false;
      } else {
        if (native) menu.setAttribute('popover', 'auto');
        else menu.hidden = true;
        if (focused) toggle.focus();
      }
      sync(false);
    }
    if (native) {
      menu.addEventListener('toggle', event => sync(event.newState === 'open'));
    } else {
      toggle.addEventListener('click', () => {
        menu.hidden = !menu.hidden;
        sync(!menu.hidden);
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !desktop.matches && !menu.hidden) {
          close();
          toggle.focus();
        }
      });
      document.addEventListener('click', event => {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) close();
      });
    }
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) close();
    });
    desktop.addEventListener('change', layout);
    layout();

    const links = [...menu.querySelectorAll('a')];
    const sections = links.map(link => document.querySelector(link.hash));
    let scheduled = false;
    function markSection() {
      scheduled = false;
      const visible = sections.findIndex(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 96 && rect.bottom > 96;
      });
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      links.forEach((link, index) => {
        if (end ? link.hash === '#roadmap' : index === visible) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    const schedule = () => {
      if (!scheduled) requestAnimationFrame(markSection);
      scheduled = true;
    };
    window.addEventListener('scroll', schedule, { passive: true });
    new ResizeObserver(schedule).observe(document.body);
    schedule();
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t(page + '.title');
    document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]')
      .forEach(meta => { meta.content = t(page + '.description'); });
    document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]')
      .forEach(meta => { meta.content = document.title; });
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const button = el.closest('.copy-button');
      const key = el.dataset.i18n;
      if (key === 'btn.copy' && button?.hasAttribute('data-copied')) {
        el.textContent = `✓ ${t('btn.copied')}`;
        const tip = button.nextElementSibling;
        if (tip && tip.textContent) tip.textContent = t('btn.copied');
      } else if (key === 'btn.copy' && button?.hasAttribute('data-failed')) {
        el.textContent = t('btn.copyFail');
        const tip = button.nextElementSibling;
        if (tip && tip.textContent) tip.textContent = t('btn.copyFail');
      } else el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-doc]').forEach(link => {
      const doc = link.dataset.doc;
      const suffix = lang === 'zh' && doc !== 'api-reference' ? '.zh-CN.md' : '.md';
      const anchor = link.dataset[lang + 'Anchor'] || '';
      link.href = `https://github.com/quantumtrust-network/qtn/blob/main/docs/${doc}${suffix}${anchor}`;
    });
    document.querySelectorAll('[data-local]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('lang', lang);
      link.href = url.href;
    });
    if (page === 'home') {
      const toggle = document.getElementById('mobile-menu-btn');
      if (toggle.getAttribute('aria-expanded') === 'true') toggle.textContent = t('nav.close');
      renderCountdown();
      renderQuorum();
      renderHandshakeText();
      renderRatchet();
      renderRevokeDrill();
    } else if (page === 'economics') renderErot(true);
    else if (page === 'caa') renderCaa();
    try { localStorage.setItem('qtn_lang', lang); } catch { /* storage is optional */ }
  }

  document.querySelectorAll('[data-lang-btn]').forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.dataset.langBtn;
      if (lang === currentLang) return;
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(history.state, '', url);
      if (motionOK() && document.startViewTransition) {
        document.startViewTransition(() => applyLanguage(lang));
      } else applyLanguage(lang);
    });
  });
  if (page === 'home') {
    initNavigation();
    initQuorum();
    initHandshakeRace();
    initRatchet();
    initRevokeDrill();
    document.querySelector('#roadmap details').addEventListener('toggle', renderCountdown);
  } else if (page === 'economics') initErot();
  else if (page === 'caa') {
    document.getElementById('caa-domain').addEventListener('input', renderCaa);
    document.getElementById('caa-wild').addEventListener('change', renderCaa);
  }
  initCopyButtons();
  applyLanguage(currentLang);
})();
