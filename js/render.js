// =================================================================
// MÓDULO 3: RENDER (Simula render.js)
// Funções responsáveis por injetar o HTML e configurar o Chart.js.
// =================================================================
const RENDER = {
    // Mapeamento dos elementos DOM
    elements: {
        diagramContent: document.getElementById('diagram-content'),
        diagramTabs: document.querySelectorAll('.diagram-tab'),
        phasesDetailsContainer: document.getElementById('phases-details-container'),
        rolesDetailsContainer: document.getElementById('roles-details-container'),
        toolsTableBody: document.getElementById('tools-table-body'),
        devsecopsFlow: document.getElementById('devsecops-flow'),
        devsecopsTools: document.getElementById('devsecops-tools'),
        doraDetails: document.getElementById('dora-details')
    },

    // Renderiza o diagrama circular interativo (Pipeline Completa)
    renderFlowDiagram: () => {
        const totalPhases = DATA.circlePhases.length;
        const radiusPercent = 35;

        const phasesHtml = DATA.circlePhases.map((phase, i) => {
            const pos = UTILS.getCirclePosition(i, totalPhases, radiusPercent);
            return `
                <div class="pipeline-circle"
                    data-phase-id="${phase.id}"
                    style="top: ${pos.y}%; left: ${pos.x}%; animation-delay: ${i * 0.1}s;">
                    <div class="circle-content" style="background-color: ${phase.color}; border-color: ${phase.borderColor};">
                        <div class="circle-number">${phase.id}</div>
                        <div class="circle-icon">${phase.icon}</div>
                        <div class="circle-text">${phase.text}</div>
                    </div>
                    <div class="circle-tooltip">${phase.desc}</div>
                </div>
            `;
        }).join('');

        const html = `
            <div class="pipeline-container">
                <div class="connection-circle"></div>
                <div class="center-label">
                    <div class="center-label-title">CI/CD</div>
                    <div class="center-label-subtitle">Continuous Loop</div>
                </div>
                ${phasesHtml}
            </div>
            <p class="mt-8 text-sm text-slate-500 text-center max-w-2xl mx-auto">
                Este diagrama representa o <strong>fluxo circular e contínuo</strong> da Pipeline CI/CD,
                enfatizando o <strong>Feedback Loop</strong> completo do ciclo DevOps.
                <span class="block mt-2 text-indigo-600 font-semibold">Passe o mouse sobre cada fase para ver detalhes</span>
            </p>
        `;
        return html;
    },

    // Renderiza o diagrama de Arquitetura de Componentes
    renderComponentDiagram: () => {
        return `
            <h3 class="text-xl font-semibold mb-3 text-slate-700">Arquitetura de Componentes</h3>
            <pre class="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-xs md:text-sm">
// Pacote Source Control
[Git Repository] &rarr; [GitHub/GitLab]
// Pacote CI/CD Platform
[Jenkins/GHA/GitLab CI] &larr; [GitHub/GitLab]
// Pacote Build & Test
[Build Tools] &rarr; [Test Framework] &rarr; [Code Quality/Security]
// Pacote Artifact Management
[Build Tools] &rarr; [Docker Registry/Nexus]
// Pacote Deployment
[Nexus] &rarr; [Terraform/IaC] &rarr; [Kubernetes/K8s]
// Pacote Observability
[Kubernetes/K8s] &rarr; [Prometheus/ELK] &rarr; [Grafana]
            </pre>
            <p class="mt-4 text-sm text-slate-500">Esta vista foca nas relações entre os sistemas, como o controle de código-fonte (Source Control) alimenta a Plataforma CI/CD, que por sua vez se conecta ao Gerenciamento de Artefatos (Artifact Management).</p>
        `;
    },

    // Renderiza o diagrama de Fluxo de Sequência
    renderSequenceDiagram: () => {
        return `
            <h3 class="text-xl font-semibold mb-3 text-slate-700">Fluxo de Sequência: Commit até Produção</h3>
            <pre class="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-xs md:text-sm">
Developer &rarr; Git Repository: commit & push
Git Repository &rarr; CI/CD Pipeline: Webhook trigger
CI/CD Pipeline &rarr; Build System: Start job
Build System &rarr; CI/CD Pipeline: Artifacts created

CI/CD Pipeline &rarr; Test Automation: Execute tests &rarr; Test results
CI/CD Pipeline &rarr; Security Scan: Run SAST/SCA &rarr; Security report

CI/CD Pipeline &rarr; Artifact Registry: Push image &rarr; Stored
CI/CD Pipeline &rarr; Staging Environment: Deploy & Smoke Tests &rarr; Success

CI/CD Pipeline &rarr; Production Environment: Deploy (Rolling Update) &rarr; Complete

Production &rarr; Monitoring System: Send metrics
Monitoring System &rarr; Developer: Feedback & insights (Alerts)
            </pre>
            <p class="mt-4 text-sm text-slate-500">Sequência que detalha a transição do código através dos componentes do sistema, desde o Push do Desenvolvedor até o Feedback do Monitoramento em Produção.</p>
        `;
    },

    // Renderiza a seção de Fases Detalhadas
    renderPhasesDetails: () => {
        RENDER.elements.phasesDetailsContainer.innerHTML = DATA.fases.map(fase => `
            <div class="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
                <h3 class="text-xl font-extrabold text-indigo-600 mb-2">${fase.nome}</h3>
                <p class="text-sm font-semibold text-slate-700 mb-3">${fase.tipo} | ${fase.desc}</p>
                <div class="mt-4">
                    <strong class="text-sm uppercase tracking-wider text-slate-500">Atividades Chave:</strong>
                    <ul class="text-sm mt-1 space-y-1 text-slate-600 list-disc list-inside">
                        ${fase.atividades.map(a => `<li>${a}</li>`).join('')}
                    </ul>
                </div>
                <div class="mt-4">
                    <strong class="text-sm uppercase tracking-wider text-slate-500">Ferramentas Primárias:</strong>
                    <p class="text-sm mt-1 text-slate-600">${fase.ferramentas.join(', ')}</p>
                </div>
            </div>
        `).join('');
    },

    // Renderiza a seção de Profissionais
    renderRoles: () => {
        RENDER.elements.rolesDetailsContainer.innerHTML = DATA.profissionais.map(role => `
            <div class="bg-white p-5 rounded-xl shadow-lg border-t-4 border-slate-300 hover:border-indigo-500 transition-colors">
                <div class="flex items-center space-x-3 mb-2">
                    <span class="text-2xl">${role.icon}</span>
                    <h4 class="text-lg font-bold text-slate-900">${role.nome}</h4>
                </div>
                <p class="text-xs font-medium uppercase text-indigo-500 mb-2">Foco: ${role.foco}</p>
                <p class="text-sm text-slate-600">${role.resp}</p>
            </div>
        `).join('');
    },

    // Renderiza a tabela de Stack de Ferramentas
    renderToolsTable: () => {
        RENDER.elements.toolsTableBody.innerHTML = DATA.toolsStack.map(tool => `
            <tr class="hover:bg-slate-50">
                <td class="px-6 py-4 whitespace-nowrap font-medium text-slate-900">${tool[0]}</td>
                <td class="px-6 py-4 whitespace-nowrap text-slate-600">${tool[1]}</td>
                <td class="px-6 py-4 text-slate-600">${tool[2]}</td>
                <td class="px-6 py-4 text-slate-600 text-xs">${tool[3].replace(/\/\s/g, '<br/>')}</td>
            </tr>
        `).join('');
    },

    // Renderiza a seção DevSecOps
    renderDevSecOps: () => {
        // Fluxo DevSecOps
        const stages = [
            { title: 'Development', color: 'bg-purple-100', content: 'IDE Security Plugin' },
            { title: 'CI Pipeline (SAST)', color: 'bg-yellow-100', content: 'SAST, SCA, Secret Scanning' },
            { title: 'Container Build', color: 'bg-orange-100', content: 'Container Scan' },
            { title: 'Staging (DAST)', color: 'bg-teal-100', content: 'DAST & Pen Tests' },
            { title: 'Production', color: 'bg-red-100', content: 'Runtime Security (WAF)' },
        ];

        RENDER.elements.devsecopsFlow.innerHTML = stages.map((stage, index) => `
            <div class="text-center flex flex-col items-center">
                <div class="${stage.color} p-4 rounded-lg shadow-md border border-slate-200 w-full">
                    <strong class="block text-sm font-semibold text-slate-800">${stage.title}</strong>
                    <span class="text-xs text-slate-600">${stage.content}</span>
                </div>
                ${index < stages.length - 1 ? '<span class="hidden text-xl text-slate-400 my-1 md:block">&#8594;</span><span class="block text-xl text-slate-400 my-1 md:hidden">&#8595;</span>' : ''}
            </div>
        `).join('');

        // Ferramentas por tipo
        RENDER.elements.devsecopsTools.innerHTML = Object.entries(DATA.devsecopsTools).map(([category, tools]) => `
            <div class="p-4 bg-white rounded-lg shadow border-l-4 border-indigo-400">
                <strong class="text-sm uppercase tracking-wider text-indigo-600">${category}</strong>
                <p class="text-sm mt-1 text-slate-600">${tools}</p>
            </div>
        `).join('');
    },

    // Renderiza os detalhes das métricas DORA
    renderDORADetails: () => {
        RENDER.elements.doraDetails.innerHTML = DATA.doraMetrics.map(m => {
            const statusClass = m.isTimeMetric
                ? (m.actual <= m.target ? 'text-green-600' : 'text-red-600') // Tempo: menor é melhor
                : (m.actual >= m.target ? 'text-green-600' : 'text-red-600'); // Freq/Taxa: maior/menor é melhor (dependendo da métrica)

            const isPositive = m.nome.includes('Frequency'); // Métrica que cresce (DF)

            const actualVsTargetClass = isPositive
                ? (m.actual >= m.target ? 'text-green-600' : 'text-red-600') // Frequência: maior ou igual é bom
                : (m.actual <= m.target ? 'text-green-600' : 'text-red-600'); // Tempo/Taxa de falha: menor ou igual é bom

            return `
                <div class="p-5 bg-white rounded-xl shadow-lg border-t-4 border-slate-300">
                    <h4 class="text-xl font-bold text-slate-900 mb-2">${m.nome}</h4>
                    <ul class="text-sm space-y-1 text-slate-600">
                        <li><strong>&#127942; Elite:</strong> ${m.elite}</li>
                        <li><strong>&#129355; Low:</strong> ${m.low}</li>
                        <li><strong>Alvo:</strong> ${m.target} ${m.unit}</li>
                        <li><strong>Métrica Atual:</strong> <span class="${actualVsTargetClass} font-bold">${m.actual} ${m.unit}</span></li>
                    </ul>
                </div>
            `;
        }).join('');
    },

    // Configura e renderiza o gráfico DORA
    renderDORAChart: () => {
        const ctx = document.getElementById('doraChart').getContext('2d');

        const labels = DATA.doraMetrics.map(m => m.nome);
        // Para MTTR e Lead Time, vamos inverter o "alvo" para representar a diferença percentual ou um valor que cresce no gráfico.
        // Como é um gráfico de barras comparando alvo vs atual, vamos manter os valores brutos e ajustar a interpretação visual no tooltip.
        const targetValues = DATA.doraMetrics.map(m => m.target);
        const actualValues = DATA.doraMetrics.map(m => m.actual);

        const chartData = {
            labels: labels,
            datasets: [
                {
                    label: 'Meta (Alvo)',
                    data: targetValues,
                    backgroundColor: 'rgba(79, 70, 229, 0.7)', // Indigo
                    borderColor: 'rgba(79, 70, 229, 1)',
                    borderWidth: 1,
                },
                {
                    label: 'Performance Atual',
                    data: actualValues,
                    backgroundColor: 'rgba(251, 191, 36, 0.7)', // Amber
                    borderColor: 'rgba(251, 191, 36, 1)',
                    borderWidth: 1,
                }
            ]
        };

        const chartOptions = {
            indexAxis: 'y', // Barras horizontais
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    beginAtZero: true,
                    // Simplificamos as legendas para funcionar com métricas mistas (tempo e frequência)
                    title: {
                        display: true,
                        text: 'Valor da Métrica (Unidades Variáveis)'
                    }
                }
            },
            plugins: {
                legend: { position: 'bottom' },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const metric = DATA.doraMetrics[context.dataIndex];
                            let label = context.dataset.label || '';
                            if (label) label += ': ';
                            label += `${context.raw} ${metric.unit}`;
                            return label;
                        },
                        afterLabel: function(context) {
                            const metric = DATA.doraMetrics[context.dataIndex];
                            if (metric.isTimeMetric) {
                                return `(Tempo: Menor é Melhor)`;
                            }
                            return `(Frequência/Taxa: Avaliação Mista)`;
                        }
                    }
                }
            }
        };

        new Chart(ctx, {
            type: 'bar',
            data: chartData,
            options: chartOptions
        });
    },

    // Função principal para trocar o conteúdo do diagrama
    switchDiagram: (type) => {
        const diagrams = {
            flow: RENDER.renderFlowDiagram(),
            components: RENDER.renderComponentDiagram(),
            sequence: RENDER.renderSequenceDiagram()
        };

        RENDER.elements.diagramContent.innerHTML = diagrams[type];
        RENDER.elements.diagramTabs.forEach(btn => {
            btn.classList.remove('active', 'text-slate-600', 'hover:text-slate-800');
            if (btn.dataset.diagram === type) {
                btn.classList.add('active');
            } else {
                btn.classList.add('text-slate-600', 'hover:text-slate-800');
            }
        });
    }
};