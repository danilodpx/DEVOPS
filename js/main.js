// =================================================================
// MÓDULO 4: MAIN (Simula main.js)
// Inicialização e gerenciamento de eventos.
// =================================================================

const INIT = {
    setupEventListeners: () => {
        // Event Listeners para Diagramas
        RENDER.elements.diagramTabs.forEach(btn => {
            btn.addEventListener('click', (e) => RENDER.switchDiagram(e.target.dataset.diagram));
        });

        // Event Listeners para Scroll Suave do TOC (Table of Contents)
        document.querySelectorAll('#toc-list a').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    },

    initialize: () => {
        // Renderização inicial de todas as seções
        RENDER.renderPhasesDetails();
        RENDER.renderRoles();
        RENDER.renderToolsTable();
        RENDER.renderDevSecOps();
        RENDER.renderDORADetails();
        RENDER.renderDORAChart();

        // Exibe o diagrama de fluxo por padrão
        RENDER.switchDiagram('flow');

        // Configura os ouvintes de evento
        INIT.setupEventListeners();
    }
};

// Início da aplicação ao carregar o DOM
document.addEventListener('DOMContentLoaded', INIT.initialize);