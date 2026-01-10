window.onload = function() {
    // Canvas setup
    const canvas = document.getElementById('chartCanvas');
    const context = canvas.getContext('2d');
    const tooltip = document.getElementById('tooltip');

    const width = canvas.width;
    const height = canvas.height;

    // Grid settings
    const xIncrement = 150;
    const yIncrement = 100;
    const valueIncrement = 20;
    const textOffset = 5;

    // Theme colors (will be updated based on CSS variables)
    let themes = {
        dark: {
            gridColor: 'rgba(255, 255, 255, 0.1)',
            textColor: '#a0a0a0',
            bgColor: '#0a0a1a',
            series1: '#00ff88',
            series2: '#00d4ff',
            series3: '#ff6b6b'
        },
        light: {
            gridColor: 'rgba(0, 0, 0, 0.1)',
            textColor: '#666666',
            bgColor: '#ffffff',
            series1: '#10b981',
            series2: '#3b82f6',
            series3: '#ef4444'
        },
        'high-contrast': {
            gridColor: 'rgba(255, 255, 255, 0.3)',
            textColor: '#ffff00',
            bgColor: '#000000',
            series1: '#00ff00',
            series2: '#00ffff',
            series3: '#ff0000'
        }
    };

    // State variables
    let currentTheme = 'dark';
    let chartType = 'line';
    let isPlaying = true;
    let showGrid = true;
    let smoothing = false;
    let updateSpeed = 1000;
    let minValue = 0;
    let maxValue = 500;
    let intervalId = null;

    // Data for 3 series
    let dataSeries = [[], [], []];
    const seriesColors = ['series1', 'series2', 'series3'];

    // Get current theme colors
    function getThemeColors() {
        return themes[currentTheme];
    }

    // Generate random number within range
    function generateRandomNumber(seriesIndex) {
        const range = maxValue - minValue;
        let base = Math.random() * range + minValue;
        
        // Add different patterns for each series
        switch(seriesIndex) {
            case 0: // Smooth wave pattern
                if (dataSeries[0].length > 0) {
                    const lastVal = dataSeries[0][dataSeries[0].length - 1];
                    base = lastVal + (Math.random() - 0.5) * 50;
                }
                break;
            case 1: // More volatile
                base = Math.random() * range + minValue;
                break;
            case 2: // Trending upward with noise
                if (dataSeries[2].length > 0) {
                    const lastVal = dataSeries[2][dataSeries[2].length - 1];
                    base = lastVal + (Math.random() - 0.4) * 40;
                }
                break;
        }
        
        // Clamp to min/max
        return Math.max(minValue, Math.min(maxValue, base));
    }

    // Initialize data for all series
    function generateData() {
        for (let s = 0; s < 3; s++) {
            dataSeries[s] = [];
            for (let i = 0; i <= width / valueIncrement; i++) {
                dataSeries[s].push(generateRandomNumber(s));
            }
        }
    }

    // Generate new value and shift data
    function generateNewValues() {
        for (let s = 0; s < 3; s++) {
            let newValue = generateRandomNumber(s);
            dataSeries[s].push(newValue);
            dataSeries[s].shift();
        }
    }

    // Apply moving average smoothing
    function applySmoothing(data, windowSize = 3) {
        const smoothed = [];
        for (let i = 0; i < data.length; i++) {
            let sum = 0;
            let count = 0;
            for (let j = Math.max(0, i - windowSize); j <= Math.min(data.length - 1, i + windowSize); j++) {
                sum += data[j];
                count++;
            }
            smoothed.push(sum / count);
        }
        return smoothed;
    }

    // Draw grid lines
    function drawVerticalLines() {
        const colors = getThemeColors();
        context.strokeStyle = colors.gridColor;
        context.lineWidth = 1;
        
        for (let i = 0; i < width; i += xIncrement) {
            context.beginPath();
            context.moveTo(i, 0);
            context.lineTo(i, height);
            context.stroke();
        }
    }

    function drawHorizontalLines() {
        const colors = getThemeColors();
        context.strokeStyle = colors.gridColor;
        context.lineWidth = 1;

        for (let i = 0; i < height; i += yIncrement) {
            context.beginPath();
            context.moveTo(0, i);
            context.lineTo(width, i);
            context.stroke();
        }
    }

    // Draw labels
    function drawVerticalLabels() {
        const colors = getThemeColors();
        context.fillStyle = colors.textColor;
        context.font = '12px Segoe UI';
        
        for (let i = 0; i < height; i += yIncrement) {
            const value = Math.round(maxValue - (i / height) * (maxValue - minValue));
            context.fillText(value.toString(), textOffset, i + 2 * textOffset);
        }
    }

    function drawHorizontalLabels() {
        const colors = getThemeColors();
        context.fillStyle = colors.textColor;
        context.font = '12px Segoe UI';
        
        for (let i = 0; i < width; i += xIncrement) {
            context.fillText(i.toString(), i + textOffset, height - textOffset);
        }
    }

    // Convert data value to canvas Y coordinate
    function valueToY(value) {
        const range = maxValue - minValue;
        return height - ((value - minValue) / range) * height;
    }

    // Draw line chart
    function drawLineChart(data, color, lineWidth = 3) {
        const colors = getThemeColors();
        context.strokeStyle = colors[color];
        context.lineWidth = lineWidth;
        context.lineCap = 'round';
        context.lineJoin = 'round';

        const displayData = smoothing ? applySmoothing(data) : data;

        if (smoothing) {
            // Draw bezier curves for smoother lines
            context.beginPath();
            context.moveTo(0, valueToY(displayData[0]));

            for (let i = 0; i < displayData.length - 1; i++) {
                const x1 = i * valueIncrement;
                const y1 = valueToY(displayData[i]);
                const x2 = (i + 1) * valueIncrement;
                const y2 = valueToY(displayData[i + 1]);
                
                const cpx = (x1 + x2) / 2;
                context.bezierCurveTo(cpx, y1, cpx, y2, x2, y2);
            }
            context.stroke();
        } else {
            context.beginPath();
            context.moveTo(0, valueToY(displayData[0]));

            for (let i = 1; i < displayData.length; i++) {
                context.lineTo(i * valueIncrement, valueToY(displayData[i]));
            }
            context.stroke();
        }
    }

    // Draw bar chart
    function drawBarChart(data, color, offset = 0) {
        const colors = getThemeColors();
        context.fillStyle = colors[color];
        const barWidth = (valueIncrement - 6) / 3;
        const displayData = smoothing ? applySmoothing(data) : data;

        for (let i = 0; i < displayData.length; i++) {
            const x = i * valueIncrement + offset * barWidth + 1;
            const y = valueToY(displayData[i]);
            const barHeight = height - y;
            
            context.globalAlpha = 0.8;
            context.fillRect(x, y, barWidth - 1, barHeight);
            context.globalAlpha = 1;
        }
    }

    // Draw area chart
    function drawAreaChart(data, color) {
        const colors = getThemeColors();
        const displayData = smoothing ? applySmoothing(data) : data;

        context.beginPath();
        context.moveTo(0, height);
        context.lineTo(0, valueToY(displayData[0]));

        if (smoothing) {
            for (let i = 0; i < displayData.length - 1; i++) {
                const x1 = i * valueIncrement;
                const y1 = valueToY(displayData[i]);
                const x2 = (i + 1) * valueIncrement;
                const y2 = valueToY(displayData[i + 1]);
                
                const cpx = (x1 + x2) / 2;
                context.bezierCurveTo(cpx, y1, cpx, y2, x2, y2);
            }
        } else {
            for (let i = 1; i < displayData.length; i++) {
                context.lineTo(i * valueIncrement, valueToY(displayData[i]));
            }
        }

        context.lineTo((displayData.length - 1) * valueIncrement, height);
        context.closePath();

        context.fillStyle = colors[color];
        context.globalAlpha = 0.3;
        context.fill();
        context.globalAlpha = 1;

        // Draw the line on top
        drawLineChart(data, color, 2);
    }

    // Draw scatter plot
    function drawScatterPlot(data, color) {
        const colors = getThemeColors();
        context.fillStyle = colors[color];
        const displayData = smoothing ? applySmoothing(data) : data;

        for (let i = 0; i < displayData.length; i++) {
            const x = i * valueIncrement;
            const y = valueToY(displayData[i]);
            
            context.beginPath();
            context.arc(x, y, 5, 0, Math.PI * 2);
            context.fill();
            
            // Add glow effect
            context.globalAlpha = 0.3;
            context.beginPath();
            context.arc(x, y, 8, 0, Math.PI * 2);
            context.fill();
            context.globalAlpha = 1;
        }
    }

    // Main draw function
    function draw() {
        const colors = getThemeColors();
        
        // Clear canvas with background color
        context.fillStyle = colors.bgColor;
        context.fillRect(0, 0, width, height);

        // Draw grid if enabled
        if (showGrid) {
            drawVerticalLines();
            drawHorizontalLines();
        }
        drawVerticalLabels();
        drawHorizontalLabels();

        // Draw all series based on chart type
        for (let s = 0; s < 3; s++) {
            switch (chartType) {
                case 'line':
                    drawLineChart(dataSeries[s], seriesColors[s]);
                    break;
                case 'bar':
                    drawBarChart(dataSeries[s], seriesColors[s], s);
                    break;
                case 'area':
                    drawAreaChart(dataSeries[s], seriesColors[s]);
                    break;
                case 'scatter':
                    drawScatterPlot(dataSeries[s], seriesColors[s]);
                    break;
            }
        }

        // Update statistics
        updateStatistics();
    }

    // Calculate statistics
    function calculateStats(data) {
        const current = data[data.length - 1];
        const min = Math.min(...data);
        const max = Math.max(...data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        
        // Trend based on last 5 values
        const last5 = data.slice(-5);
        let trend = 'stable';
        if (last5.length >= 5) {
            const diff = last5[4] - last5[0];
            if (diff > 10) trend = 'rising';
            else if (diff < -10) trend = 'falling';
        }

        return { current, min, max, avg, trend };
    }

    // Update statistics panel
    function updateStatistics() {
        for (let s = 0; s < 3; s++) {
            const stats = calculateStats(dataSeries[s]);
            const idx = s + 1;
            
            document.getElementById(`current${idx}`).textContent = Math.round(stats.current);
            document.getElementById(`min${idx}`).textContent = Math.round(stats.min);
            document.getElementById(`max${idx}`).textContent = Math.round(stats.max);
            document.getElementById(`avg${idx}`).textContent = stats.avg.toFixed(1);
            
            const trendEl = document.getElementById(`trend${idx}`);
            trendEl.textContent = stats.trend === 'rising' ? '↑ Rising' : 
                                  stats.trend === 'falling' ? '↓ Falling' : '→ Stable';
            trendEl.className = `trend ${stats.trend}`;
        }
    }

    // Tooltip handling
    function handleMouseMove(e) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;

        // Find nearest data point
        let nearestPoint = null;
        let nearestDistance = Infinity;
        let nearestSeries = 0;

        for (let s = 0; s < 3; s++) {
            const data = smoothing ? applySmoothing(dataSeries[s]) : dataSeries[s];
            for (let i = 0; i < data.length; i++) {
                const x = i * valueIncrement;
                const y = valueToY(data[i]);
                const distance = Math.sqrt((mouseX - x) ** 2 + (mouseY - y) ** 2);

                if (distance < nearestDistance) {
                    nearestDistance = distance;
                    nearestPoint = { x, y, value: data[i], index: i };
                    nearestSeries = s;
                }
            }
        }

        if (nearestDistance < 30) {
            const seriesNames = ['Series 1', 'Series 2', 'Series 3'];
            const colors = getThemeColors();
            
            tooltip.innerHTML = `
                <div class="tooltip-title">${seriesNames[nearestSeries]}</div>
                <div class="tooltip-value">Value: ${Math.round(nearestPoint.value)}</div>
                <div class="tooltip-value">Position: (${nearestPoint.index}, ${Math.round(nearestPoint.value)})</div>
            `;
            
            // Convert canvas coordinates back to page coordinates
            const tooltipX = nearestPoint.x / scaleX + rect.left - canvas.parentElement.getBoundingClientRect().left + 15;
            const tooltipY = nearestPoint.y / scaleY + 15;
            
            tooltip.style.left = tooltipX + 'px';
            tooltip.style.top = tooltipY + 'px';
            tooltip.classList.add('visible');
        } else {
            tooltip.classList.remove('visible');
        }
    }

    function handleMouseLeave() {
        tooltip.classList.remove('visible');
    }

    // Animation control
    function startAnimation() {
        if (intervalId) clearInterval(intervalId);
        intervalId = setInterval(function() {
            generateNewValues();
            draw();
        }, updateSpeed);
    }

    function stopAnimation() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    }

    function togglePlayPause() {
        isPlaying = !isPlaying;
        const btn = document.getElementById('playPauseBtn');
        const icon = document.getElementById('playPauseIcon');
        
        if (isPlaying) {
            icon.textContent = '⏸';
            btn.innerHTML = '<span id="playPauseIcon">⏸</span> Pause';
            startAnimation();
        } else {
            icon.textContent = '▶';
            btn.innerHTML = '<span id="playPauseIcon">▶</span> Play';
            stopAnimation();
        }
    }

    // Reset data
    function resetData() {
        generateData();
        draw();
    }

    // Export to PNG
    function exportToPNG() {
        const link = document.createElement('a');
        link.download = 'chart-export.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    }

    // Theme handling
    function setTheme(theme) {
        currentTheme = theme;
        document.body.setAttribute('data-theme', theme);
        draw();
    }

    // Set up event listeners
    function setupEventListeners() {
        // Play/Pause
        document.getElementById('playPauseBtn').addEventListener('click', togglePlayPause);

        // Reset
        document.getElementById('resetBtn').addEventListener('click', resetData);

        // Speed slider
        document.getElementById('speedSlider').addEventListener('input', function(e) {
            updateSpeed = parseInt(e.target.value);
            document.getElementById('speedValue').textContent = updateSpeed + 'ms';
            if (isPlaying) {
                stopAnimation();
                startAnimation();
            }
        });

        // Min/Max sliders
        document.getElementById('minSlider').addEventListener('input', function(e) {
            minValue = parseInt(e.target.value);
            document.getElementById('minValue').textContent = minValue;
            if (minValue >= maxValue - 50) {
                minValue = maxValue - 50;
                e.target.value = minValue;
                document.getElementById('minValue').textContent = minValue;
            }
            draw();
        });

        document.getElementById('maxSlider').addEventListener('input', function(e) {
            maxValue = parseInt(e.target.value);
            document.getElementById('maxValue').textContent = maxValue;
            if (maxValue <= minValue + 50) {
                maxValue = minValue + 50;
                e.target.value = maxValue;
                document.getElementById('maxValue').textContent = maxValue;
            }
            draw();
        });

        // Grid toggle
        document.getElementById('gridToggle').addEventListener('change', function(e) {
            showGrid = e.target.checked;
            draw();
        });

        // Smoothing toggle
        document.getElementById('smoothToggle').addEventListener('change', function(e) {
            smoothing = e.target.checked;
            draw();
        });

        // Chart type buttons
        const chartButtons = ['lineBtn', 'barBtn', 'areaBtn', 'scatterBtn'];
        const chartTypes = ['line', 'bar', 'area', 'scatter'];
        
        chartButtons.forEach((btnId, index) => {
            document.getElementById(btnId).addEventListener('click', function() {
                chartType = chartTypes[index];
                chartButtons.forEach(id => document.getElementById(id).classList.remove('active'));
                this.classList.add('active');
                draw();
            });
        });

        // Export
        document.getElementById('exportBtn').addEventListener('click', exportToPNG);

        // Theme selector
        document.getElementById('themeSelect').addEventListener('change', function(e) {
            setTheme(e.target.value);
        });

        // Canvas mouse events for tooltip
        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseleave', handleMouseLeave);
    }

    // Initialize
    function init() {
        setupEventListeners();
        generateData();
        draw();
        startAnimation();
    }

    init();
};