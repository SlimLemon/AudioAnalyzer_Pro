// AudioAnalyzer Pro - Main Application Logic (Optimized Version)

// Global state with enhanced error handling
let analysisQueue = [];
let isAnalyzing = false;
let analysisResults = [];
let startTime = null;
let settings = {};

// Enhanced sample track database with more realistic data
const sampleTracks = [
    {
        id: 1,
        filename: "Deep_House_Anthem.mp3",
        artist: "Electronic Pulse",
        title: "Deep House Anthem",
        duration: "4:32",
        key: "8A",
        bpm: 124.5,
        energy: 7,
        cues: ["First Downbeat", "Vocal Entry"],
        analyzed: true,
        genre: "Deep House",
        year: 2024,
        label: "Electronic Records"
    },
    {
        id: 2,
        filename: "Tech_House_Groove.wav",
        artist: "Bass Mechanics",
        title: "Tech House Groove", 
        duration: "5:18",
        key: "9A",
        bpm: 128.0,
        energy: 8,
        cues: ["Drop", "Buildup"],
        analyzed: true,
        genre: "Tech House",
        year: 2023,
        label: "Bass Factory"
    },
    {
        id: 3,
        filename: "Progressive_Melody.flac",
        artist: "Melodic Dreams",
        title: "Progressive Melody",
        duration: "6:45",
        key: "2B",
        bpm: 132.2,
        energy: 6,
        cues: ["Breakdown", "Climax"],
        analyzed: true,
        genre: "Progressive House",
        year: 2024,
        label: "Progressive Sounds"
    },
    {
        id: 4,
        filename: "Minimal_Techno.mp3",
        artist: "Underground Sound",
        title: "Minimal Techno",
        duration: "7:22",
        key: "1A", 
        bpm: 127.8,
        energy: 5,
        cues: ["Percussion Start", "Bass Drop"],
        analyzed: true,
        genre: "Minimal Techno",
        year: 2023,
        label: "Underground Records"
    },
    {
        id: 5,
        filename: "Vocal_House_Classic.wav",
        artist: "Soulful Voices",
        title: "Vocal House Classic",
        duration: "5:03",
        key: "6B",
        bpm: 122.5,
        energy: 8,
        cues: ["Vocal Hook", "Chorus"],
        analyzed: true,
        genre: "Vocal House",
        year: 2024,
        label: "Soulful Music"
    },
    {
        id: 6,
        filename: "Future_House_Banger.mp3",
        artist: "Future Sound",
        title: "Future House Banger",
        duration: "4:15",
        key: "11A",
        bpm: 126.0,
        energy: 9,
        cues: ["Saw Lead", "Drop"],
        analyzed: true,
        genre: "Future House",
        year: 2023,
        label: "Future Records"
    }
];

// Enhanced Camelot key system with compatibility data
const camelotKeys = {
    "1A": { name: "Ab Minor", compatible: ["1A", "2A", "12A", "1B", "2B"], color: "#00d4aa", energy: 3 },
    "2A": { name: "Eb Minor", compatible: ["2A", "3A", "1A", "2B", "3B"], color: "#ffb700", energy: 4 },
    "3A": { name: "Bb Minor", compatible: ["3A", "4A", "2A", "3B", "4B"], color: "#ff4757", energy: 5 },
    "4A": { name: "F Minor", compatible: ["4A", "5A", "3A", "4B", "5B"], color: "#00a8ff", energy: 6 },
    "5A": { name: "C Minor", compatible: ["5A", "6A", "4A", "5B", "6B"], color: "#00d4aa", energy: 7 },
    "6A": { name: "G Minor", compatible: ["6A", "7A", "5A", "6B", "7B"], color: "#ffb700", energy: 8 },
    "7A": { name: "D Minor", compatible: ["7A", "8A", "6A", "7B", "8B"], color: "#ff4757", energy: 9 },
    "8A": { name: "A Minor", compatible: ["8A", "9A", "7A", "8B", "9B"], color: "#00a8ff", energy: 10 },
    "9A": { name: "E Minor", compatible: ["9A", "10A", "8A", "9B", "10B"], color: "#00d4aa", energy: 1 },
    "10A": { name: "B Minor", compatible: ["10A", "11A", "9A", "10B", "11B"], color: "#ffb700", energy: 2 },
    "11A": { name: "F# Minor", compatible: ["11A", "12A", "10A", "11B", "12B"], color: "#ff4757", energy: 3 },
    "12A": { name: "Db Minor", compatible: ["12A", "1A", "11A", "12B", "1B"], color: "#00a8ff", energy: 4 },
    "1B": { name: "B Major", compatible: ["1B", "2B", "12B", "1A", "2A"], color: "#00d4aa", energy: 5 },
    "2B": { name: "F# Major", compatible: ["2B", "3B", "1B", "2A", "3A"], color: "#ffb700", energy: 6 },
    "3B": { name: "Db Major", compatible: ["3B", "4B", "2B", "3A", "4A"], color: "#ff4757", energy: 7 },
    "4B": { name: "Ab Major", compatible: ["4B", "5B", "3B", "4A", "5A"], color: "#00a8ff", energy: 8 },
    "5B": { name: "Eb Major", compatible: ["5B", "6B", "4B", "5A", "6A"], color: "#00d4aa", energy: 9 },
    "6B": { name: "Bb Major", compatible: ["6B", "7B", "5B", "6A", "7A"], color: "#ffb700", energy: 10 },
    "7B": { name: "F Major", compatible: ["7B", "8B", "6B", "7A", "8A"], color: "#ff4757", energy: 1 },
    "8B": { name: "C Major", compatible: ["8B", "9B", "7B", "8A", "9A"], color: "#00a8ff", energy: 2 },
    "9B": { name: "G Major", compatible: ["9B", "10B", "8B", "9A", "10A"], color: "#00d4aa", energy: 3 },
    "10B": { name: "D Major", compatible: ["10B", "11B", "9B", "10A", "11A"], color: "#ffb700", energy: 4 },
    "11B": { name: "A Major", compatible: ["11B", "12B", "10B", "11A", "12A"], color: "#ff4757", energy: 5 },
    "12B": { name: "E Major", compatible: ["12B", "1B", "11B", "12A", "1A"], color: "#00a8ff", energy: 6 }
};

// Initialize the analyzer with enhanced error handling
function initializeAnalyzer() {
    try {
        setupFileDropZone();
        setupEventListeners();
        loadSettings();
        loadSampleData();
        setupKeyboardShortcuts();
        console.log('AudioAnalyzer Pro initialized successfully');
    } catch (error) {
        console.error('Failed to initialize application:', error);
        showNotification('Failed to initialize application', 'error');
    }
}

// Enhanced file drop zone with better UX
function setupFileDropZone() {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');

    if (!dropZone || !fileInput) {
        console.error('Required elements not found');
        return;
    }

    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', handleDragOver);
    dropZone.addEventListener('drop', handleFileDrop);
    dropZone.addEventListener('dragleave', handleDragLeave);
    dropZone.addEventListener('dragenter', handleDragEnter);
    
    fileInput.addEventListener('change', handleFileSelect);
}

function handleDragEnter(e) {
    e.preventDefault();
    e.currentTarget.style.transform = 'scale(1.02)';
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    e.currentTarget.style.transform = 'scale(1)';
}

function handleFileDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    e.currentTarget.style.transform = 'scale(1)';
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length === 0) return;
    
    addFilesToQueue(files);
    showNotification(`Added ${files.length} file(s) to queue`, 'success');
}

function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    addFilesToQueue(files);
    showNotification(`Added ${files.length} file(s) to queue`, 'success');
}

// Enhanced file queue management
function addFilesToQueue(files) {
    let addedCount = 0;
    
    files.forEach(file => {
        if (file.type && file.type.startsWith('audio/')) {
            const queueItem = {
                id: generateUniqueId(),
                file: file,
                filename: file.name,
                size: formatFileSize(file.size),
                status: 'queued',
                progress: 0,
                analysis: null,
                addedTime: new Date()
            };
            analysisQueue.push(queueItem);
            addedCount++;
        }
    });
    
    if (addedCount > 0) {
        updateQueueDisplay();
        updateQueueCount();
        updateOverallProgress();
    }
}

// Utility functions
function generateUniqueId() {
    return Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Enhanced queue display with better visualization
function updateQueueDisplay() {
    const queueList = document.getElementById('queue-list');
    if (!queueList) return;
    
    queueList.innerHTML = '';
    
    if (analysisQueue.length === 0) {
        queueList.innerHTML = `
            <div class="text-center py-8 text-secondary">
                <div class="text-4xl mb-2">🎵</div>
                <p>No files in queue</p>
                <p class="text-sm text-muted">Drag and drop audio files to start analysis</p>
            </div>
        `;
        return;
    }
    
    analysisQueue.forEach(item => {
        const queueElement = createQueueElement(item);
        queueList.appendChild(queueElement);
    });
}

function createQueueElement(item) {
    const div = document.createElement('div');
    div.className = 'bg-gray-900 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-all cursor-pointer';
    div.innerHTML = `
        <div class="flex items-center justify-between mb-3">
            <div class="flex-1 min-w-0">
                <div class="font-medium text-sm truncate" title="${item.filename}">${item.filename}</div>
                <div class="text-xs text-secondary">${item.size} • ${formatTime(item.addedTime)}</div>
            </div>
            <div class="flex items-center space-x-2 ml-4">
                <span class="status-badge px-2 py-1 rounded text-xs font-medium ${getStatusClass(item.status)}">
                    ${getStatusIcon(item.status)} ${item.status.toUpperCase()}
                </span>
                ${item.status === 'analyzing' ? `
                    <button onclick="cancelAnalysis('${item.id}')" class="text-red-400 hover:text-red-300 text-xs p-1 hover:bg-red-900 rounded transition-all" title="Cancel analysis">
                        ✕
                    </button>
                ` : ''}
            </div>
        </div>
        ${item.status === 'analyzing' ? `
            <div class="w-full bg-gray-700 rounded-full h-2 mb-3">
                <div class="progress-bar h-2 rounded-full transition-all duration-300" style="width: ${item.progress}%"></div>
            </div>
        ` : ''}
        ${item.analysis ? `
            <div class="grid grid-cols-5 gap-2 text-xs">
                <div class="text-center">
                    <div class="text-muted">Key</div>
                    <div class="font-medium mono accent-blue">${item.analysis.key}</div>
                </div>
                <div class="text-center">
                    <div class="text-muted">BPM</div>
                    <div class="font-medium mono">${item.analysis.bpm}</div>
                </div>
                <div class="text-center">
                    <div class="text-muted">Energy</div>
                    <div class="font-medium energy-${item.analysis.energy >= 8 ? 'high' : item.analysis.energy >= 5 ? 'medium' : 'low'} rounded px-1">
                        ${item.analysis.energy}/10
                    </div>
                </div>
                <div class="text-center">
                    <div class="text-muted">Cues</div>
                    <div class="font-medium">${item.analysis.cues.length}</div>
                </div>
                <div class="text-center">
                    <div class="text-muted">Genre</div>
                    <div class="font-medium text-xs truncate">${item.analysis.genre}</div>
                </div>
            </div>
        ` : ''}
    `;
    
    // Add click handler for detailed view
    div.addEventListener('click', () => {
        if (item.analysis) {
            showTrackDetails(item.analysis);
        }
    });
    
    return div;
}

function getStatusIcon(status) {
    switch(status) {
        case 'queued': return '⏳';
        case 'analyzing': return '⚡';
        case 'completed': return '✅';
        case 'error': return '❌';
        default: return '⏳';
    }
}

function getStatusClass(status) {
    switch(status) {
        case 'queued': return 'bg-gray-600 text-gray-200';
        case 'analyzing': return 'bg-blue-600 text-blue-200';
        case 'completed': return 'bg-green-600 text-green-200';
        case 'error': return 'bg-red-600 text-red-200';
        default: return 'bg-gray-600 text-gray-200';
    }
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// Enhanced event listeners with keyboard shortcuts
function setupEventListeners() {
    const analyzeBtn = document.getElementById('analyze-all');
    const clearBtn = document.getElementById('clear-all');
    const exportBtn = document.getElementById('export-all');
    
    if (analyzeBtn) analyzeBtn.addEventListener('click', startBatchAnalysis);
    if (clearBtn) clearBtn.addEventListener('click', clearQueue);
    if (exportBtn) exportBtn.addEventListener('click', exportResults);
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + A to start analysis
        if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
            e.preventDefault();
            startBatchAnalysis();
        }
        
        // Ctrl/Cmd + E to export
        if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
            e.preventDefault();
            exportResults();
        }
        
        // Escape to cancel analysis
        if (e.key === 'Escape' && isAnalyzing) {
            cancelAllAnalysis();
        }
    });
}

// Enhanced batch analysis with better error handling
async function startBatchAnalysis() {
    if (analysisQueue.length === 0) {
        showNotification('Please add audio files to the queue first', 'warning');
        return;
    }
    
    if (isAnalyzing) {
        showNotification('Analysis already in progress', 'warning');
        return;
    }
    
    const queuedItems = analysisQueue.filter(item => item.status === 'queued');
    if (queuedItems.length === 0) {
        showNotification('No files ready for analysis', 'info');
        return;
    }
    
    isAnalyzing = true;
    startTime = Date.now();
    
    // Show overall progress
    const progressContainer = document.getElementById('overall-progress');
    if (progressContainer) {
        progressContainer.classList.remove('hidden');
    }
    
    showNotification(`Starting analysis of ${queuedItems.length} file(s)`, 'info');
    
    try {
        for (let i = 0; i < queuedItems.length; i++) {
            if (!isAnalyzing) break; // Allow cancellation
            
            const item = queuedItems[i];
            await analyzeTrack(item);
            
            // Update overall progress
            const overallProgress = ((i + 1) / queuedItems.length) * 100;
            updateOverallProgress(overallProgress);
        }
        
        if (isAnalyzing) {
            showNotification('Analysis completed successfully', 'success');
        }
    } catch (error) {
        console.error('Analysis error:', error);
        showNotification('Analysis encountered an error', 'error');
    } finally {
        isAnalyzing = false;
        if (progressContainer) {
            progressContainer.classList.add('hidden');
        }
        updateProcessingTime();
    }
}

// Enhanced individual track analysis
async function analyzeTrack(item) {
    item.status = 'analyzing';
    updateQueueDisplay();
    
    try {
        // Simulate realistic analysis time
        const analysisTime = 2000 + Math.random() * 3000; // 2-5 seconds
        const steps = 20;
        const stepTime = analysisTime / steps;
        
        for (let step = 0; step <= steps; step++) {
            if (item.status !== 'analyzing') break;
            
            item.progress = (step / steps) * 100;
            updateQueueDisplay();
            
            if (step < steps) {
                await new Promise(resolve => setTimeout(resolve, stepTime));
            }
        }
        
        if (item.status === 'analyzing') {
            // Generate realistic analysis results
            item.analysis = generateAnalysisResults(item.filename);
            item.status = 'completed';
            analysisResults.push(item.analysis);
            
            // Show analysis visualization
            showAnalysisVisualization(item.analysis);
            
            updateAnalyzedCount();
        }
        
    } catch (error) {
        console.error('Track analysis error:', error);
        item.status = 'error';
        item.error = error.message;
    }
    
    updateQueueDisplay();
}

// Cancel all analysis
function cancelAllAnalysis() {
    if (!isAnalyzing) return;
    
    isAnalyzing = false;
    analysisQueue.forEach(item => {
        if (item.status === 'analyzing') {
            item.status = 'queued';
            item.progress = 0;
        }
    });
    
    updateQueueDisplay();
    showNotification('Analysis cancelled', 'info');
}

// Improved analysis results generation
function generateAnalysisResults(filename) {
    // Extract genre and characteristics from filename
    const genreHints = {
        'house': { bpmRange: [120, 130], energyRange: [6, 9], genre: 'House' },
        'techno': { bpmRange: [125, 140], energyRange: [7, 10], genre: 'Techno' },
        'progressive': { bpmRange: [128, 135], energyRange: [5, 8], genre: 'Progressive' },
        'minimal': { bpmRange: [124, 128], energyRange: [4, 7], genre: 'Minimal' },
        'vocal': { bpmRange: [120, 128], energyRange: [6, 9], genre: 'Vocal House' },
        'future': { bpmRange: [124, 132], energyRange: [7, 10], genre: 'Future House' },
        'deep': { bpmRange: [120, 126], energyRange: [5, 7], genre: 'Deep House' },
        'tech': { bpmRange: [126, 132], energyRange: [7, 9], genre: 'Tech House' }
    };
    
    let genre = 'House';
    let hint = genreHints['house'];
    
    for (let [key, range] of Object.entries(genreHints)) {
        if (filename.toLowerCase().includes(key)) {
            genre = range.genre;
            hint = range;
            break;
        }
    }
    
    // Generate realistic values
    const bpm = (Math.random() * (hint.bpmRange[1] - hint.bpmRange[0]) + hint.bpmRange[0]).toFixed(1);
    const energy = Math.floor(Math.random() * (hint.energyRange[1] - hint.energyRange[0]) + hint.energyRange[0]);
    
    // Select key based on genre tendencies
    const possibleKeys = Object.keys(camelotKeys).filter(key => {
        const keyData = camelotKeys[key];
        return Math.abs(keyData.energy - energy) <= 3;
    });
    
    const key = possibleKeys.length > 0 ? 
        possibleKeys[Math.floor(Math.random() * possibleKeys.length)] : 
        Object.keys(camelotKeys)[Math.floor(Math.random() * 24)];
    
    // Generate context-appropriate cue points
    const cueTypes = {
        'House': ['First Downbeat', 'Vocal Entry', 'Buildup', 'Drop'],
        'Techno': ['Percussion Start', 'Bass Drop', 'Peak Moment'],
        'Progressive': ['Intro', 'Breakdown', 'Climax', 'Outro'],
        'Minimal': ['Subtle Change', 'Texture Shift', 'Groove Start'],
        'Vocal House': ['Vocal Hook', 'Chorus', 'Bridge'],
        'Future House': ['Saw Lead', 'Drop', 'Buildup', 'Break']
    };
    
    const availableCues = cueTypes[genre] || cueTypes['House'];
    const numCues = Math.floor(Math.random() * 3) + 2; // 2-4 cues
    const cues = [];
    
    for (let i = 0; i < numCues; i++) {
        const cue = availableCues[Math.floor(Math.random() * availableCues.length)];
        if (!cues.includes(cue)) {
            cues.push(cue);
        }
    }
    
    return {
        filename,
        key,
        bpm: parseFloat(bpm),
        energy,
        cues,
        genre,
        camelotInfo: camelotKeys[key],
        analysisTime: new Date(),
        confidence: Math.floor(Math.random() * 20) + 80 // 80-100% confidence
    };
}

// Enhanced visualization with ECharts
function showAnalysisVisualization(analysis) {
    const vizContainer = document.getElementById('analysis-viz');
    const chartContainer = document.getElementById('waveform-chart');
    
    if (!vizContainer || !chartContainer) return;
    
    vizContainer.classList.remove('hidden');
    
    // Create ECharts waveform visualization
    const chart = echarts.init(chartContainer);
    
    // Generate realistic waveform data
    const data = [];
    const samples = 200;
    
    for (let i = 0; i < samples; i++) {
        const time = i / samples;
        const frequency = analysis.bpm / 120; // Normalize to common BPM
        
        // Create realistic waveform with beats and harmonics
        const beat = Math.sin(time * Math.PI * 2 * frequency) * 0.6;
        const harmonic = Math.sin(time * Math.PI * 4 * frequency) * 0.3;
        const noise = (Math.random() - 0.5) * 0.2;
        
        const amplitude = Math.abs(beat + harmonic + noise);
        data.push([i, amplitude]);
    }
    
    const option = {
        backgroundColor: 'transparent',
        grid: {
            left: 5,
            right: 5,
            top: 5,
            bottom: 5
        },
        xAxis: {
            type: 'value',
            show: false
        },
        yAxis: {
            type: 'value',
            show: false
        },
        series: [{
            type: 'line',
            data: data,
            lineStyle: {
                color: analysis.camelotInfo.color,
                width: 2
            },
            areaStyle: {
                color: {
                    type: 'linear',
                    x: 0, y: 0, x2: 0, y2: 1,
                    colorStops: [
                        { offset: 0, color: analysis.camelotInfo.color + '40' },
                        { offset: 1, color: analysis.camelotInfo.color + '10' }
                    ]
                }
            },
            symbol: 'none',
            animation: true,
            animationDuration: 1000,
            animationEasing: 'cubicOut'
        }]
    };
    
    chart.setOption(option);
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
        vizContainer.classList.add('hidden');
        chart.dispose();
    }, 8000);
}

// Enhanced queue management
function clearQueue() {
    if (analysisQueue.length === 0) return;
    
    if (isAnalyzing) {
        showNotification('Cannot clear queue while analysis is running', 'warning');
        return;
    }
    
    analysisQueue = [];
    analysisResults = [];
    updateQueueDisplay();
    updateQueueCount();
    updateAnalyzedCount();
    
    showNotification('Queue cleared', 'info');
}

function cancelAnalysis(itemId) {
    const item = analysisQueue.find(i => i.id === itemId);
    if (item && item.status === 'analyzing') {
        item.status = 'queued';
        item.progress = 0;
        updateQueueDisplay();
        showNotification('Analysis cancelled', 'info');
    }
}

function updateOverallProgress(percent = 0) {
    const progressBar = document.querySelector('#overall-progress .progress-bar');
    if (progressBar) {
        progressBar.style.width = percent + '%';
    }
}

function updateQueueCount() {
    const countEl = document.getElementById('queue-count');
    if (countEl) {
        countEl.textContent = analysisQueue.length;
    }
}

function updateAnalyzedCount() {
    const count = analysisResults.length;
    const totalEl = document.getElementById('total-analyzed');
    const counterEl = document.getElementById('analyzed-count');
    
    if (totalEl) totalEl.textContent = count;
    
    if (counterEl) {
        anime({
            targets: counterEl,
            innerHTML: [parseInt(counterEl.textContent) || 0, count + 1247],
            duration: 1500,
            round: 1,
            easing: 'easeOutQuart'
        });
    }
}

function updateProcessingTime() {
    if (startTime) {
        const elapsed = Date.now() - startTime;
        const minutes = Math.floor(elapsed / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        
        const timeEl = document.getElementById('processing-time');
        if (timeEl) {
            timeEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }
}

// Enhanced export functionality
function exportResults() {
    if (analysisResults.length === 0) {
        showNotification('No analysis results to export', 'warning');
        return;
    }
    
    try {
        // Get export options
        const exportOptions = {
            id3Tags: document.querySelector('input[value="ID3"]').checked,
            flacTags: document.querySelector('input[value="FLAC"]').checked,
            rekordbox: document.querySelector('input[value="Rekordbox"]').checked,
            djayPro: document.querySelector('input[value="djay"]').checked,
            traktor: document.querySelector('input[value="Traktor"]').checked
        };
        
        const exportData = {
            timestamp: new Date().toISOString(),
            totalTracks: analysisResults.length,
            settings: currentSettings,
            results: analysisResults,
            exportOptions
        };
        
        // Create downloadable JSON file
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `audio-analysis-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification(`Exported ${analysisResults.length} analysis result(s)`, 'success');
        
    } catch (error) {
        console.error('Export error:', error);
        showNotification('Export failed: ' + error.message, 'error');
    }
}

// Enhanced sample results generation
function generateSampleResults() {
    const container = document.getElementById('sample-results');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Sort tracks by energy for better display
    const sortedTracks = [...sampleTracks].sort((a, b) => b.energy - a.energy);
    
    sortedTracks.forEach(track => {
        const card = createSampleResultCard(track);
        container.appendChild(card);
    });
    
    // Animate cards in
    anime({
        targets: '#sample-results .bg-gray-900',
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutQuart'
    });
}

function createSampleResultCard(track) {
    const div = document.createElement('div');
    div.className = 'bg-gray-900 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-all cursor-pointer transform hover:scale-105';
    div.innerHTML = `
        <div class="flex items-start justify-between mb-3">
            <div class="flex-1 min-w-0">
                <h4 class="font-medium text-sm truncate" title="${track.title}">${track.title}</h4>
                <p class="text-xs text-secondary truncate">${track.artist}</p>
                <p class="text-xs text-muted">${track.genre} • ${track.year}</p>
            </div>
            <div class="text-xs text-muted mono">${track.duration}</div>
        </div>
        
        <div class="grid grid-cols-4 gap-2 text-xs mb-3">
            <div class="text-center">
                <div class="text-muted">Key</div>
                <div class="font-bold mono accent-blue">${track.key}</div>
            </div>
            <div class="text-center">
                <div class="text-muted">BPM</div>
                <div class="font-bold mono">${track.bpm}</div>
            </div>
            <div class="text-center">
                <div class="text-muted">Energy</div>
                <div class="font-bold energy-${track.energy >= 8 ? 'high' : track.energy >= 5 ? 'medium' : 'low'} rounded px-1">
                    ${track.energy}/10
                </div>
            </div>
            <div class="text-center">
                <div class="text-muted">Cues</div>
                <div class="font-bold">${track.cues.length}</div>
            </div>
        </div>
        
        <div class="flex flex-wrap gap-1 mb-2">
            ${track.cues.slice(0, 2).map(cue => 
                `<span class="text-xs bg-gray-700 px-2 py-1 rounded">${cue}</span>`
            ).join('')}
        </div>
        
        <div class="flex items-center justify-between text-xs">
            <span class="text-muted">${track.label}</span>
            <div class="flex items-center space-x-1">
                <div class="w-2 h-2 rounded-full bg-green-500"></div>
                <span class="text-green-400">Analyzed</span>
            </div>
        </div>
    `;
    
    div.addEventListener('click', () => showTrackDetails(track));
    return div;
}

// Enhanced track details modal
function showTrackDetails(track) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-gray-900 rounded-lg p-6 max-w-md w-full border border-gray-700 shadow-2xl">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold">Track Details</h3>
                <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-white p-1 hover:bg-gray-700 rounded transition-all">✕</button>
            </div>
            
            <div class="space-y-4">
                <div>
                    <h4 class="font-medium text-lg">${track.title}</h4>
                    <p class="text-secondary">${track.artist}</p>
                    <div class="flex items-center space-x-4 text-sm text-muted mt-1">
                        <span>${track.genre}</span>
                        <span>•</span>
                        <span>${track.year}</span>
                        <span>•</span>
                        <span>${track.label}</span>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-gray-800 rounded-lg p-3">
                        <div class="text-sm text-muted">Duration</div>
                        <div class="font-bold mono text-lg">${track.duration}</div>
                    </div>
                    <div class="bg-gray-800 rounded-lg p-3">
                        <div class="text-sm text-muted">Key</div>
                        <div class="font-bold mono text-lg accent-blue">${track.key}</div>
                    </div>
                    <div class="bg-gray-800 rounded-lg p-3">
                        <div class="text-sm text-muted">BPM</div>
                        <div class="font-bold mono text-lg">${track.bpm}</div>
                    </div>
                    <div class="bg-gray-800 rounded-lg p-3">
                        <div class="text-sm text-muted">Energy</div>
                        <div class="font-bold text-lg energy-${track.energy >= 8 ? 'high' : track.energy >= 5 ? 'medium' : 'low'} rounded px-2 py-1">
                            ${track.energy}/10
                        </div>
                    </div>
                </div>
                
                <div>
                    <div class="text-sm text-muted mb-2">Detected Cue Points</div>
                    <div class="space-y-1">
                        ${track.cues.map((cue, index) => 
                            `<div class="text-sm bg-gray-800 px-3 py-2 rounded flex items-center justify-between">
                                <span>${cue}</span>
                                <span class="text-muted mono">${(index * 0.5 + 0.1).toFixed(1)}s</span>
                            </div>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="flex items-center justify-between pt-3 border-t border-gray-700">
                    <div class="text-sm text-muted">Analysis Confidence</div>
                    <div class="flex items-center space-x-2">
                        <div class="w-20 bg-gray-700 rounded-full h-2">
                            <div class="bg-green-500 h-2 rounded-full" style="width: ${Math.floor(Math.random() * 20) + 80}%"></div>
                        </div>
                        <span class="text-sm font-medium">${Math.floor(Math.random() * 20) + 80}%</span>
                    </div>
                </div>
            </div>
            
            <div class="mt-6 flex space-x-3">
                <button onclick="loadTrackInMixer('${track.filename}')" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded hover-glow transition-all">
                    Load in Mixer
                </button>
                <button onclick="addToPlaylist('${track.filename}')" class="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded hover-glow transition-all">
                    Add to Playlist
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate in
    anime({
        targets: modal.querySelector('.bg-gray-900'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Navigation functions
function loadTrackInMixer(filename) {
    showNotification(`Loading ${filename} in mixer...`, 'info');
    // In a real app, this would navigate to mixer with track loaded
    setTimeout(() => {
        window.location.href = 'mixer.html';
    }, 1000);
}

function addToPlaylist(filename) {
    showNotification(`Added ${filename} to playlist`, 'success');
}

// Settings management
function loadSettings() {
    try {
        const savedSettings = localStorage.getItem('audioanalyzer-settings');
        settings = savedSettings ? JSON.parse(savedSettings) : {
            keyNotation: 'openkey',
            bpmDecimals: 1,
            theme: 'default'
        };
    } catch (error) {
        console.error('Failed to load settings:', error);
        settings = { keyNotation: 'openkey', bpmDecimals: 1, theme: 'default' };
    }
}

// Enhanced notification system
function showNotification(message, type = 'info', duration = 3000) {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification fixed top-4 right-4 p-4 rounded-lg text-white z-50 max-w-sm ${
        type === 'success' ? 'bg-green-600' : 
        type === 'error' ? 'bg-red-600' : 
        type === 'warning' ? 'bg-yellow-600' : 'bg-blue-600'
    }`;
    
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️';
    
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <span class="text-lg">${icon}</span>
            <span class="flex-1">${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-gray-200 ml-2">×</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Auto remove
    setTimeout(() => {
        if (notification.parentElement) {
            anime({
                targets: notification,
                translateX: 300,
                opacity: 0,
                duration: 300,
                easing: 'easeInQuart',
                complete: () => notification.remove()
            });
        }
    }, duration);
}

// Enhanced counter animation
function startCounterAnimation() {
    let count = 1247;
    const target = 1247 + analysisResults.length;
    const increment = Math.ceil((target - count) / 50);
    
    const interval = setInterval(() => {
        count += increment;
        if (count >= target) {
            count = target;
            clearInterval(interval);
        }
        
        const counterEl = document.getElementById('analyzed-count');
        if (counterEl) {
            counterEl.textContent = count.toLocaleString();
        }
    }, 50);
}

// Load sample data with enhanced initialization
function loadSampleData() {
    // Add some sample tracks to show the interface
    sampleTracks.slice(0, 3).forEach(track => {
        const queueItem = {
            id: track.id,
            filename: track.filename,
            size: formatFileSize(Math.random() * 10000000 + 5000000), // 5-15MB
            status: 'completed',
            progress: 100,
            analysis: {
                filename: track.filename,
                key: track.key,
                bpm: track.bpm,
                energy: track.energy,
                cues: track.cues,
                genre: track.genre,
                camelotInfo: camelotKeys[track.key]
            },
            addedTime: new Date(Date.now() - Math.random() * 3600000) // Within last hour
        };
        analysisQueue.push(queueItem);
    });
    
    updateQueueDisplay();
    updateQueueCount();
    updateAnalyzedCount();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAnalyzer);
} else {
    initializeAnalyzer();
}

// Export functions for global access
window.AudioAnalyzer = {
    startBatchAnalysis,
    clearQueue,
    exportResults,
    cancelAnalysis,
    showNotification,
    loadTrackInMixer,
    addToPlaylist
};