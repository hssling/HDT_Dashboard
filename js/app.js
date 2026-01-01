// HDT Dashboard Application

document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initDiseaseGrid();
    initTargetTable();
    initDrugCards();
    initCharts();
    initSearch();
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Update active nav
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding section
            const sectionId = this.getAttribute('href').substring(1);
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

// Disease Grid
function initDiseaseGrid() {
    const grid = document.getElementById('diseaseGrid');

    diseases.forEach(disease => {
        const card = document.createElement('div');
        card.className = 'disease-card';
        card.dataset.type = disease.type;
        card.innerHTML = `
            <h3>${disease.name}</h3>
            <div class="pathogen">${disease.pathogen}</div>
            <div class="cases">📊 ~${disease.cases} cases/year in India</div>
            <div class="targets">
                ${disease.targets.map(t => `<span class="target-tag">${t}</span>`).join('')}
            </div>
            <div class="drugs">
                ${disease.drugs.map(d => `<span class="drug-tag">${d}</span>`).join('')}
            </div>
            <div style="margin-top: 1rem; color: var(--text-secondary); font-size: 0.85rem;">
                Pathway: ${disease.pathway}
            </div>
        `;
        grid.appendChild(card);
    });
}

// Target Table
function initTargetTable() {
    const tbody = document.querySelector('#targetTable tbody');

    commonTargets.forEach(target => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${target.target}</strong></td>
            <td>${target.diseases}/11</td>
            <td>${target.pathway}</td>
            <td>${target.drugs}</td>
        `;
        tbody.appendChild(row);
    });
}

// Drug Cards
function initDrugCards() {
    const container = document.getElementById('drugCards');

    drugCandidates.forEach(drug => {
        const card = document.createElement('div');
        card.className = 'drug-card';
        card.innerHTML = `
            <h3>${drug.name}</h3>
            <div class="mechanism">${drug.mechanism}</div>
            <div class="meta">
                <span>💊 ${drug.diseases} diseases</span>
                <span>₹${drug.cost}/month</span>
                ${drug.nlem ? '<span class="nlem-badge">NLEM</span>' : ''}
            </div>
        `;
        container.appendChild(card);
    });
}

// Charts
function initCharts() {
    // Disease Burden Chart
    const diseaseCtx = document.getElementById('diseaseChart').getContext('2d');
    new Chart(diseaseCtx, {
        type: 'bar',
        data: {
            labels: diseases.map(d => d.name),
            datasets: [{
                label: 'Annual Cases (India)',
                data: diseases.map(d => {
                    const num = d.cases.replace(/[^0-9]/g, '');
                    return parseInt(num) || 0;
                }),
                backgroundColor: diseases.map(d => {
                    if (d.type === 'bacterial') return 'rgba(239, 68, 68, 0.7)';
                    if (d.type === 'viral') return 'rgba(59, 130, 246, 0.7)';
                    return 'rgba(16, 185, 129, 0.7)';
                }),
                borderColor: diseases.map(d => {
                    if (d.type === 'bacterial') return 'rgb(239, 68, 68)';
                    if (d.type === 'viral') return 'rgb(59, 130, 246)';
                    return 'rgb(16, 185, 129)';
                }),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    type: 'logarithmic',
                    title: { display: true, text: 'Cases (log scale)', color: '#94a3b8' },
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                },
                x: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                }
            },
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Disease Burden in India (Annual Cases)',
                    color: '#f8fafc',
                    font: { size: 16 }
                }
            }
        }
    });

    // Target Frequency Chart
    const targetCtx = document.getElementById('targetChart').getContext('2d');
    new Chart(targetCtx, {
        type: 'bar',
        data: {
            labels: commonTargets.map(t => t.target),
            datasets: [{
                label: 'Number of Diseases',
                data: commonTargets.map(t => t.diseases),
                backgroundColor: 'rgba(37, 99, 235, 0.7)',
                borderColor: 'rgb(37, 99, 235)',
                borderWidth: 2
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            scales: {
                x: {
                    max: 11,
                    title: { display: true, text: 'Number of Diseases', color: '#94a3b8' },
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                },
                y: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                }
            },
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Common HDT Targets Across Diseases',
                    color: '#f8fafc',
                    font: { size: 16 }
                }
            }
        }
    });

    // Drug Frequency Chart
    const drugCtx = document.getElementById('drugChart').getContext('2d');
    new Chart(drugCtx, {
        type: 'bar',
        data: {
            labels: drugCandidates.map(d => d.name),
            datasets: [{
                label: 'Number of Diseases',
                data: drugCandidates.map(d => d.diseases),
                backgroundColor: 'rgba(16, 185, 129, 0.7)',
                borderColor: 'rgb(16, 185, 129)',
                borderWidth: 2
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            scales: {
                x: {
                    title: { display: true, text: 'Number of Diseases', color: '#94a3b8' },
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                },
                y: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                }
            },
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Drug Repurposing Candidates',
                    color: '#f8fafc',
                    font: { size: 16 }
                }
            }
        }
    });

    // Pathway Distribution Chart
    const pathwayCtx = document.getElementById('pathwayChart').getContext('2d');
    const pathwayCounts = {};
    diseases.forEach(d => {
        pathwayCounts[d.pathway] = (pathwayCounts[d.pathway] || 0) + 1;
    });

    new Chart(pathwayCtx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(pathwayCounts),
            datasets: [{
                data: Object.values(pathwayCounts),
                backgroundColor: [
                    'rgba(239, 68, 68, 0.7)',
                    'rgba(59, 130, 246, 0.7)',
                    'rgba(16, 185, 129, 0.7)',
                    'rgba(245, 158, 11, 0.7)',
                    'rgba(139, 92, 246, 0.7)',
                    'rgba(236, 72, 153, 0.7)',
                    'rgba(20, 184, 166, 0.7)',
                    'rgba(251, 146, 60, 0.7)',
                    'rgba(168, 162, 158, 0.7)',
                    'rgba(34, 197, 94, 0.7)',
                    'rgba(99, 102, 241, 0.7)'
                ],
                borderWidth: 2,
                borderColor: '#1e293b'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { color: '#94a3b8' }
                },
                title: {
                    display: true,
                    text: 'Primary Pathway Focus',
                    color: '#f8fafc',
                    font: { size: 16 }
                }
            }
        }
    });
}

// Search and Filter
function initSearch() {
    const searchInput = document.getElementById('diseaseSearch');
    const filterSelect = document.getElementById('pathogenFilter');

    function filterDiseases() {
        const searchTerm = searchInput.value.toLowerCase();
        const filterType = filterSelect.value;

        document.querySelectorAll('.disease-card').forEach(card => {
            const name = card.querySelector('h3').textContent.toLowerCase();
            const type = card.dataset.type;

            const matchesSearch = name.includes(searchTerm);
            const matchesFilter = filterType === 'all' || type === filterType;

            card.style.display = matchesSearch && matchesFilter ? 'block' : 'none';
        });
    }

    searchInput.addEventListener('input', filterDiseases);
    filterSelect.addEventListener('change', filterDiseases);
}

// Export Functions
function exportData(format) {
    const data = {
        diseases: diseases,
        targets: commonTargets,
        drugs: drugCandidates
    };

    if (format === 'json') {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        downloadBlob(blob, 'hdt_portfolio_data.json');
    } else if (format === 'csv') {
        let csv = 'Disease,Pathogen,Type,Cases,Top Targets,Top Drugs,Pathway\n';
        diseases.forEach(d => {
            csv += `"${d.name}","${d.pathogen}","${d.type}","${d.cases}","${d.targets.join('; ')}","${d.drugs.join('; ')}","${d.pathway}"\n`;
        });
        const blob = new Blob([csv], { type: 'text/csv' });
        downloadBlob(blob, 'hdt_portfolio_data.csv');
    }
}

function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
