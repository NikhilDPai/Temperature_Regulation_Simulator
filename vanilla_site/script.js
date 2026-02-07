// Initialize Icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // --- ANS Blueprint Logic ---
    const btnSymp = document.getElementById('btn-symp');
    const btnPara = document.getElementById('btn-para');
    const infoPanel = document.getElementById('ans-info-panel');
    const ansTitle = document.getElementById('ans-title');
    const ansSubtitle = document.getElementById('ans-subtitle');
    const ansDesc = document.getElementById('ans-desc');
    const effectsGrid = document.getElementById('effects-grid');
    const coreCircle = document.getElementById('core-circle');
    const coreLabel = document.getElementById('core-label');

    const ansData = {
        sympathetic: {
            color: 'var(--color-heat)',
            title: 'Sympathetic Nervous System',
            subtitle: 'Fight or Flight',
            desc: 'Prepares the body for intense physical activity or threat response.',
            coreScale: 'scale(1.1)',
            coreShadow: '0 0 50px var(--color-heat)',
            label: 'Core Activity: HIGH',
            effects: [
                { icon: 'heart', text: 'Heart: Accelerates Rate' },
                { icon: 'eye', text: 'Eyes: Dilates Pupils' },
                { icon: 'wind', text: 'Lungs: Dilates Bronchi' },
                { icon: 'activity', text: 'Digest: Inhibited' }
            ]
        },
        parasympathetic: {
            color: 'var(--color-cool)',
            title: 'Parasympathetic Nervous System',
            subtitle: 'Rest and Digest',
            desc: 'Conserves energy as it slows the heart rate and relaxes muscles.',
            coreScale: 'scale(1)',
            coreShadow: '0 0 30px var(--color-cool)',
            label: 'Core Activity: LOW',
            effects: [
                { icon: 'heart', text: 'Heart: Slows Rate' },
                { icon: 'eye', text: 'Eyes: Constricts Pupils' },
                { icon: 'wind', text: 'Lungs: Constricts Bronchi' },
                { icon: 'activity', text: 'Digest: Stimulated' }
            ]
        }
    };

    const updateANS = (type) => {
        const data = ansData[type];
        const isSymp = type === 'sympathetic';

        // Buttons
        btnSymp.classList.toggle('active', isSymp);
        btnPara.classList.toggle('active', !isSymp);

        // Info Panel
        infoPanel.style.borderLeftColor = data.color;
        ansTitle.style.color = data.color;
        ansTitle.textContent = data.title;
        ansSubtitle.textContent = data.subtitle;
        ansDesc.textContent = data.desc;

        // Core
        coreCircle.style.background = data.color;
        coreCircle.style.transform = data.coreScale;
        coreCircle.style.boxShadow = data.coreShadow;
        coreLabel.textContent = data.label;

        // Effects
        effectsGrid.innerHTML = data.effects.map(eff => `
      <div class="effect-card">
        <div style="color:${data.color}; margin-bottom:0.5rem"><i data-lucide="${eff.icon}"></i></div>
        <span>${eff.text}</span>
      </div>
    `).join('');
        lucide.createIcons(); // Re-init icons
    };

    btnSymp.addEventListener('click', () => updateANS('sympathetic'));
    btnPara.addEventListener('click', () => updateANS('parasympathetic'));

    // Init
    updateANS('sympathetic');


    // --- Temperature Lab Logic (Heat Map) ---
    const slider = document.getElementById('temp-slider');
    const tempDisplay = document.getElementById('temp-display');
    const tempInfoBox = document.getElementById('temp-info-box');
    const tempStateLabel = document.getElementById('temp-state-label');
    const tempAction = document.getElementById('temp-action');
    const tempDesc = document.getElementById('temp-desc');
    const statusBadge = document.getElementById('temp-status-badge');

    // Visual Elements
    const shiverEffect = document.getElementById('shiver-effect');
    const sweatEffect = document.getElementById('sweat-effect');
    const visualTempText = document.getElementById('visual-temp-text');
    const humanBodyGroup = document.getElementById('human-body-group');

    // Gradient Stops
    const gradCore = document.getElementById('grad-core');
    const gradMid = document.getElementById('grad-mid');
    const gradEdge = document.getElementById('grad-edge');

    slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        tempDisplay.textContent = val.toFixed(1) + '°C';
        visualTempText.textContent = val.toFixed(1) + '°';

        // Update Gradient based on Temp
        // 35 (Cold) -> 37 (Normal) -> 41 (Hot)

        // Core Color Logic
        if (val < 36.5) {
            // Cold: Deep Red Core, Blue/Cyan Edges
            gradCore.setAttribute('stop-color', '#ff0000');
            gradMid.setAttribute('stop-color', '#55aaff');
            gradEdge.setAttribute('stop-color', '#00f0ff');
        } else if (val > 37.5) {
            // Hot: Bright Red/Orange Core, Yellow Edges
            gradCore.setAttribute('stop-color', '#880000');
            gradMid.setAttribute('stop-color', '#ff4400');
            gradEdge.setAttribute('stop-color', '#ffcc00');
        } else {
            // Normal: Red Core, Orange Mid, Yellow Edge (Thermal Cam look)
            gradCore.setAttribute('stop-color', '#ff0000');
            gradMid.setAttribute('stop-color', '#ffaa00');
            gradEdge.setAttribute('stop-color', '#ffff00');
        }

        // State Logic
        let state = 'normal';
        if (val < 36.5) state = 'cold';
        if (val > 37.5) state = 'hot';

        if (state === 'cold') {
            tempDisplay.style.color = 'var(--color-cool)';
            tempInfoBox.style.borderColor = 'var(--color-cool)';
            tempStateLabel.textContent = 'Hypothermia Risk';
            tempAction.textContent = 'Shivering & Vasoconstriction';
            tempDesc.textContent = 'Muscles shake to generate heat. Blood vessels constrict.';

            statusBadge.textContent = 'STATUS: COLD';
            statusBadge.style.color = 'var(--color-cool)';

            // Visuals
            humanBodyGroup.classList.add('shiver-active');
            shiverEffect.style.opacity = '1';
            sweatEffect.style.opacity = '0';

        } else if (state === 'hot') {
            tempDisplay.style.color = 'var(--color-heat)';
            tempInfoBox.style.borderColor = 'var(--color-heat)';
            tempStateLabel.textContent = 'Hyperthermia Risk';
            tempAction.textContent = 'Sweating & Vasodilation';
            tempDesc.textContent = 'Sweat glands active. Blood vessels widen to release heat.';

            statusBadge.textContent = 'STATUS: HOT';
            statusBadge.style.color = 'var(--color-heat)';

            // Visuals
            humanBodyGroup.classList.remove('shiver-active');
            shiverEffect.style.opacity = '0';
            sweatEffect.style.opacity = '1';

        } else {
            tempDisplay.style.color = '#00ff9d';
            tempInfoBox.style.borderColor = '#00ff9d';
            tempStateLabel.textContent = 'Homeostasis';
            tempAction.textContent = 'Balanced';
            tempDesc.textContent = 'Optimal operating temperature.';

            statusBadge.textContent = 'STATUS: NORMAL';
            statusBadge.style.color = '#00ff9d';

            // Visuals
            humanBodyGroup.classList.remove('shiver-active');
            shiverEffect.style.opacity = '0';
            sweatEffect.style.opacity = '0';
        }
    });
});


// --- Activity Comparison (Chart.js) ---
const ctx = document.getElementById('activityChart').getContext('2d');
let chartInstance;

const generateChartData = (type) => {
    const labels = Array.from({ length: 31 }, (_, i) => i);
    let hrData = [], tempData = [];
    let hr = 70, temp = 37.0;

    for (let i = 0; i <= 30; i++) {
        if (type === 'run') {
            hr = Math.min(170, hr + (i < 5 ? 15 : i < 15 ? 2 : 0.5));
            temp = Math.min(39.0, temp + (i < 10 ? 0.05 : 0.08));
        } else {
            hr = Math.min(110, hr + (i < 5 ? 5 : 0.5));
            temp = Math.min(37.4, temp + (i < 10 ? 0.02 : 0.01));
        }
        hrData.push(hr);
        tempData.push(temp);
    }
    return { labels, hrData, tempData };
};

const renderChart = (type) => {
    const { labels, hrData, tempData } = generateChartData(type);

    if (chartInstance) chartInstance.destroy();

    const color1 = getComputedStyle(document.body).getPropertyValue('--color-heat');
    const color2 = getComputedStyle(document.body).getPropertyValue('--color-cool');

    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Heart Rate (bpm)',
                    data: hrData,
                    borderColor: '#ff2a00',
                    yAxisID: 'y'
                },
                {
                    label: 'Body Temp (°C)',
                    data: tempData,
                    borderColor: '#00f0ff',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            interaction: { mode: 'index', intersect: false },
            scales: {
                x: { grid: { color: '#333' } },
                y: {
                    type: 'linear', display: true, position: 'left', min: 60, max: 180,
                    grid: { color: '#333' },
                    title: { display: true, text: 'Heart Rate' }
                },
                y1: {
                    type: 'linear', display: true, position: 'right', min: 36, max: 40,
                    grid: { drawOnChartArea: false },
                    title: { display: true, text: 'Temp (°C)' }
                }
            }
        }
    });

    // Update Stats
    const statsGrid = document.getElementById('stats-grid');
    if (type === 'run') {
        statsGrid.innerHTML = `
         <div class="stat-box"><span class="stat-label">Avg HR</span><span class="stat-val" style="color:#ff2a00">155 bpm</span></div>
         <div class="stat-box"><span class="stat-label">Temp Rise</span><span class="stat-val" style="color:#ff2a00">+1.8 °C</span></div>
         <div class="stat-box"><span class="stat-label">Sweat</span><span class="stat-val">High</span></div>
       `;
    } else {
        statsGrid.innerHTML = `
         <div class="stat-box"><span class="stat-label">Avg HR</span><span class="stat-val" style="color:#00ff9d">95 bpm</span></div>
         <div class="stat-box"><span class="stat-label">Temp Rise</span><span class="stat-val" style="color:#00ff9d">+0.4 °C</span></div>
         <div class="stat-box"><span class="stat-label">Sweat</span><span class="stat-val">Low</span></div>
       `;
    }
};

// Activity Switchers
const btns = document.querySelectorAll('.comp-btn');
btns.forEach(btn => {
    btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderChart(btn.dataset.activity);
    });
});

renderChart('walk');
