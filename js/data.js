// =================================================================
// MÓDULO 1: DATA (Simula data.js)
// Onde estão todos os dados estáticos da documentação.
// =================================================================
const DATA = {
    fases: [
        { id: 1, nome: 'PLAN (Planejamento)', tipo: 'Gestão', desc: 'Definição de requisitos, user stories, priorização de backlog e sprint planning.', atividades: ['Refinamento de backlog', 'Definição de user stories', 'Estimativa de esforço', 'Sprint planning'], ferramentas: ['Jira / Azure Boards', 'Confluence / Notion'] },
        { id: 2, nome: 'CODE (Codificação)', tipo: 'CI', desc: 'Escrita de código de qualidade, code review (PRs) e integração em repositório centralizado.', atividades: ['Desenvolvimento de features', 'Code review', 'Commits atômicos e semânticos', 'Branch strategy'], ferramentas: ['Git / GitHub / GitLab', 'VS Code / IntelliJ', 'SonarLint'] },
        { id: 3, nome: 'BUILD (Construção)', tipo: 'CI', desc: 'Compilação, resolução de dependências, análise estática de código e geração de artefatos (incluindo Docker).', atividades: ['Compilação de código', 'Resolução de dependências', 'Análise Estática', 'Build de containers Docker'], ferramentas: ['Maven / Gradle', 'npm / yarn / pnpm', 'Docker / Kaniko'] },
        { id: 4, nome: 'TEST (Teste)', tipo: 'CI', desc: 'Garantia de qualidade através de testes automatizados (Unitários, Integração, E2E) e verificações de segurança.', atividades: ['Testes Unitários/Integração/E2E', 'Testes de Performance', 'SAST / DAST / SCA'], ferramentas: ['JUnit / Jest / PyTest', 'Selenium / Cypress', 'SonarQube / Snyk'] },
        { id: 5, nome: 'RELEASE (Liberação)', tipo: 'CD', desc: 'Gerenciamento de versões, versionamento semântico, geração de release notes e armazenamento seguro de artefatos.', atividades: ['Versionamento semântico (SemVer)', 'Geração de release notes', 'Armazenamento de artefatos'], ferramentas: ['Nexus / Artifactory', 'Docker Registry (ECR/ACR/GCR)', 'GitHub/GitLab Releases'] },
        { id: 6, nome: 'DEPLOY (Implantação)', tipo: 'CD', desc: 'Automação da implantação em múltiplos ambientes (Staging, Prod) utilizando estratégias como Blue-Green ou Canary.', atividades: ['Deploy Staging/Produção', 'Blue-Green ou Canary', 'Rolling Update', 'Infraestrutura como Código (IaC)'], ferramentas: ['Terraform / Pulumi', 'Ansible / Chef', 'ArgoCD / Flux', 'Helm / Kustomize'] },
        { id: 7, nome: 'OPERATE (Operação)', tipo: 'Gestão', desc: 'Manutenção da infraestrutura e aplicações em produção, gerenciamento de clusters, auto-scaling e gestão de secrets.', atividades: ['Gerenciamento Kubernetes', 'Auto Scaling', 'Disaster recovery', 'Gestão de secrets', 'Service mesh'], ferramentas: ['Kubernetes / OpenShift', 'Istio / Linkerd', 'HashiCorp Vault'] },
        { id: 8, nome: 'MONITOR (Monitoramento)', tipo: 'Gestão', desc: 'Observabilidade completa (Logs, Métricas, Traces) e sistema de alertas para feedback e detecção de incidentes.', atividades: ['Métricas (Prometheus)', 'Logs (ELK/Loki)', 'Traces (Jaeger/Zipkin)', 'Alertas e On-Call'], ferramentas: ['Prometheus / Grafana', 'ELK Stack / Splunk', 'Jaeger / Zipkin', 'PagerDuty'] },
    ],
    circlePhases: [
        { id: 1, text: 'PLAN', icon: '📋', color: '#E3F2FD', borderColor: '#90CAF9', desc: 'Planejamento e requisitos' },
        { id: 2, text: 'CODE', icon: '💻', color: '#F3E5F5', borderColor: '#CE93D8', desc: 'Desenvolvimento de código' },
        { id: 3, text: 'BUILD', icon: '🔨', color: '#FFF3E0', borderColor: '#FFCC80', desc: 'Compilação e build' },
        { id: 4, text: 'TEST', icon: '🧪', color: '#E8F5E9', borderColor: '#A5D6A7', desc: 'Testes automatizados' },
        { id: 5, text: 'RELEASE', icon: '📦', color: '#FCE4EC', borderColor: '#F48FB1', desc: 'Versionamento e release' },
        { id: 6, text: 'DEPLOY', icon: '🚀', color: '#E0F2F1', borderColor: '#80CBC4', desc: 'Implantação em produção' },
        { id: 7, text: 'OPERATE', icon: '⚙️', color: '#FFF9C4', borderColor: '#FFF59D', desc: 'Operação e manutenção' },
        { id: 8, text: 'MONITOR', icon: '📊', color: '#FFEBEE', borderColor: '#EF9A9A', desc: 'Monitoramento contínuo' }
    ],
    profissionais: [
        { nome: 'Product Owner (PO)', foco: 'Planejamento', resp: 'Define prioridades do backlog, valida entregas e representa stakeholders.', icon: '&#9989;' },
        { nome: 'Software Engineer / Dev', foco: 'Codificação', resp: 'Desenvolve features, escreve testes unitários e participa de code review.', icon: '&#128187;' },
        { nome: 'DevOps Engineer', foco: 'CI/CD e IaC', resp: 'Automatiza pipelines, gerencia infraestrutura e implementa IaC (Terraform).', icon: '&#128640;' },
        { nome: 'Site Reliability Engineer (SRE)', foco: 'Operação e Estabilidade', resp: 'Garante SLAs/SLOs, responde a incidentes e realiza capacity planning.', icon: '&#128737;&#65039;' },
        { nome: 'QA Engineer / SDET', foco: 'Testes', resp: 'Cria estratégia de testes, automatiza testes E2E e realiza bug tracking.', icon: '&#129514;' },
        { nome: 'Security Engineer (DevSecOps)', foco: 'Segurança', resp: 'Implementa security scanning, compliance e vulnerability management.', icon: '&#128274;' },
        { nome: 'Platform Engineer', foco: 'Infraestrutura Interna', resp: 'Constrói a plataforma interna e foca na Developer Experience (DX).', icon: '&#9881;&#65039;' },
        { nome: 'Scrum Master', foco: 'Gestão', resp: 'Facilita cerimônias ágeis, remove impedimentos e faz coach do time.', icon: '&#128077;' }
    ],
    doraMetrics: [
        { id: 1, nome: 'Deployment Frequency', elite: 'Múltiplos deploys/dia', low: '< 1 vez/mês', target: 4, actual: 2, unit: 'vezes/semana', isTimeMetric: false },
        { id: 2, nome: 'Lead Time for Changes', elite: '< 1 hora', low: '> 1 mês', target: 24, actual: 72, unit: 'horas', isTimeMetric: true },
        { id: 3, nome: 'Change Failure Rate', elite: '0-15%', low: '> 30%', target: 15, actual: 20, unit: '%', isTimeMetric: false },
        { id: 4, nome: 'Mean Time to Recovery (MTTR)', elite: '< 1 hora', low: '> 1 semana', target: 2, actual: 6, unit: 'horas', isTimeMetric: true },
    ],
    devsecopsTools: {
        SAST: 'SonarQube, Checkmarx, Semgrep',
        DAST: 'OWASP ZAP, Burp Suite, Acunetix',
        SCA: 'Snyk, Dependabot, WhiteSource',
        IaC: 'Checkov, tfsec, Terrascan',
        Secrets: 'HashiCorp Vault, GitGuardian',
        Runtime: 'Falco, Aqua Runtime'
    },
    toolsStack: [
        ['Jenkins', 'Self-hosted', 'Enterprise, alta customização', 'Flexível, plugins, grátis. / Complexo, manutenção.'],
        ['GitHub Actions', 'Cloud', 'Projetos GitHub, startups', 'Integrado, fácil, grátis (limites). / Vendor lock-in.'],
        ['GitLab CI', 'Híbrido', 'DevOps completo', 'All-in-one, GitOps. / Pode ser caro.'],
        ['Terraform / Pulumi', 'IaC', 'Gerenciamento de Multi-Cloud', 'Declarativo, modular. / Curva de aprendizado.'],
        ['ArgoCD / Flux', 'GitOps', 'Deployments Kubernetes', 'Declarativo, rastreável. / Foco em K8s.'],
        ['Prometheus / Grafana', 'Observabilidade', 'Métricas e Dashboards', 'Open Source, padrão de mercado. / Requer configuração de exporters.']
    ]
};