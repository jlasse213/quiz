window.onload = function() {
    drawGraph();
    // setupDraggableDot();
    drawGraph3();
function drawGraph3() {
    const canvas = document.getElementById('graph3-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const margin = 40;
    const scale = (width - 2 * margin) / 20;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Draw axes
    ctx.strokeStyle = '#888';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // x-axis
    ctx.moveTo(margin, height/2);
    ctx.lineTo(width - margin, height/2);
    // y-axis
    ctx.moveTo(width/2, margin);
    ctx.lineTo(width/2, height - margin);
    ctx.stroke();

    // Draw arrows on y-axis
    ctx.beginPath();
    ctx.moveTo(width/2, margin);
    ctx.lineTo(width/2 - 8, margin + 16);
    ctx.moveTo(width/2, margin);
    ctx.lineTo(width/2 + 8, margin + 16);
    ctx.moveTo(width/2, height - margin);
    ctx.lineTo(width/2 - 8, height - margin - 16);
    ctx.moveTo(width/2, height - margin);
    ctx.lineTo(width/2 + 8, height - margin - 16);
    ctx.stroke();

    // Draw y ticks and labels
    ctx.font = '12px Arial';
    ctx.fillStyle = '#333';
    for (let i = -10; i <= 10; i += 2) {
        if (i !== 0) {
            let y = height/2 - i * scale;
            ctx.beginPath();
            ctx.moveTo(width/2 - 5, y);
            ctx.lineTo(width/2 + 5, y);
            ctx.stroke();
            ctx.fillText(i, width/2 + 10, y + 4);
        }
    }
    // Draw x ticks and labels
    for (let i = -10; i <= 10; i += 2) {
        if (i !== 0) {
            let x = width/2 + i * scale;
            ctx.beginPath();
            ctx.moveTo(x, height/2 - 5);
            ctx.lineTo(x, height/2 + 5);
            ctx.stroke();
            ctx.fillText(i, x - 8, height/2 + 20);
        }
    }

    // Draw the line y = 7x + 3 (with arrows at ends)
    ctx.strokeStyle = '#28a745';
    ctx.lineWidth = 3;
    let x1 = -10, x2 = 10;
    let y1 = 7 * x1 + 3;
    let y2 = 7 * x2 + 3;
    // Clamp y to -10 to 10 for display
    if (y1 < -10) y1 = -10;
    if (y1 > 10) y1 = 10;
    if (y2 < -10) y2 = -10;
    if (y2 > 10) y2 = 10;
    const px1 = width/2 + x1 * scale;
    const py1 = height/2 - y1 * scale;
    const px2 = width/2 + x2 * scale;
    const py2 = height/2 - y2 * scale;
    ctx.beginPath();
    ctx.moveTo(px1, py1);
    ctx.lineTo(px2, py2);
    ctx.stroke();

    // Draw arrows at both ends of the green line
    function drawArrow(x0, y0, x1, y1, color) {
        const headlen = 12;
        const angle = Math.atan2(y1 - y0, x1 - x0);
        ctx.save();
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x1 - headlen * Math.cos(angle - Math.PI / 8), y1 - headlen * Math.sin(angle - Math.PI / 8));
        ctx.lineTo(x1 - headlen * Math.cos(angle + Math.PI / 8), y1 - headlen * Math.sin(angle + Math.PI / 8));
        ctx.lineTo(x1, y1);
        ctx.lineTo(x1 - headlen * Math.cos(angle - Math.PI / 8), y1 - headlen * Math.sin(angle - Math.PI / 8));
        ctx.stroke();
        ctx.fill();
        ctx.restore();
    }
    drawArrow(px2, py2, px1, py1, '#28a745');
    drawArrow(px1, py1, px2, py2, '#28a745');

    // Draw equation label
    ctx.font = 'bold 16px Arial';
    ctx.fillStyle = '#28a745';
    ctx.fillText('y = 7x + 3', width - margin - 120, margin + 20);
    document.getElementById('submit-btn').addEventListener('click', gradeQuiz);
};

function drawGraph() {
    const canvas = document.getElementById('graph-canvas');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const margin = 40;
    const scale = (width - 2 * margin) / 20; // 20 units from -10 to 10

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Draw axes
    ctx.strokeStyle = '#888';
    ctx.lineWidth = 1;
    ctx.beginPath();
    // x-axis
    ctx.moveTo(margin, height/2);
    ctx.lineTo(width - margin, height/2);
    // y-axis
    ctx.moveTo(width/2, margin);
    ctx.lineTo(width/2, height - margin);
    ctx.stroke();

    // Draw ticks
    ctx.font = '12px Arial';
    ctx.fillStyle = '#333';
    for (let i = -10; i <= 10; i += 2) {
        // x ticks
        let x = width/2 + i * scale;
        ctx.beginPath();
        ctx.moveTo(x, height/2 - 5);
        ctx.lineTo(x, height/2 + 5);
        ctx.stroke();
        if (i !== 0) ctx.fillText(i, x - 8, height/2 + 20);
        // y ticks
        let y = height/2 - i * scale;
        ctx.beginPath();
        ctx.moveTo(width/2 - 5, y);
        ctx.lineTo(width/2 + 5, y);
        ctx.stroke();
        if (i !== 0) ctx.fillText(i, width/2 + 10, y + 4);
    }

    // Draw line segment from (-3,4) to (2,6)
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width/2 + (-3)*scale, height/2 - 4*scale);
    ctx.lineTo(width/2 + 2*scale, height/2 - 6*scale);
    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#d9534f';
    ctx.beginPath();
    ctx.arc(width/2 + (-3)*scale, height/2 - 4*scale, 6, 0, 2*Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(width/2 + 2*scale, height/2 - 6*scale, 6, 0, 2*Math.PI);
    ctx.fill();
}

function gradeQuiz() {
    const resultsDiv = document.getElementById('results');
    let score = 0;
    let feedback = '';
    // Question 1: slope
    const q1 = document.querySelector('input[name="q1"]:checked');
    if (q1 && q1.value === '0.4') {
        score++;
        feedback += '<p>1. <strong>Correct!</strong> The slope is (6-4)/(2-(-3)) = 2/5 = 0.4.</p>';
    } else {
        feedback += '<p>1. <strong>Incorrect.</strong> The correct answer is 0.4. The slope is (6-4)/(2-(-3)) = 2/5 = 0.4.</p>';
    }
    // Question 2: slope of 5x + y = 7
    const q2 = document.querySelector('input[name="q2"]:checked');
    if (q2 && q2.value === '-5') {
        score++;
        feedback += '<p>2. <strong>Correct!</strong> The slope is -5. (y = -5x + 7)</p>';
    } else {
        feedback += '<p>2. <strong>Incorrect.</strong> The correct answer is -5. (y = -5x + 7)</p>';
    }
    resultsDiv.innerHTML = `<strong>Your score: ${score}/2</strong><br>${feedback}`;
    resultsDiv.style.display = 'block';
    document.getElementById('submit-btn').disabled = true;
    // Show correct answers (highlight)
    document.querySelectorAll('input[name="q1"]').forEach(input => {
        if (input.value === '0.4') {
            input.parentElement.style.fontWeight = 'bold';
            input.parentElement.style.color = '#007bff';
        }
    });
    // Question 3: slope sign for y = 7x + 3
    const q3 = document.querySelector('input[name="q3"]:checked');
    if (q3 && q3.value === 'positive') {
        score++;
        feedback += '<p>3. <strong>Correct!</strong> The slope is positive (7).</p>';
    } else {
        feedback += '<p>3. <strong>Incorrect.</strong> The correct answer is positive (7).</p>';
    }
    // Question 4: Does (2,9) exist on y=3x+4?
    const q4 = document.querySelector('input[name="q4"]:checked');
    if (q4 && q4.value === 'no') {
        score++;
        feedback += '<p>4. <strong>Correct!</strong> (2,9) is not on the line y = 3x + 4 because 3*2+4=10, not 9.</p>';
    } else {
        feedback += '<p>4. <strong>Incorrect.</strong> The correct answer is No. (2,9) is not on the line y = 3x + 4 because 3*2+4=10, not 9.</p>';
    }
    // Question 5: Slope between (6,9) and (-7,8)
    const q5 = document.getElementById('q5').value.trim();
    // Slope = (9-8)/(6-(-7)) = 1/13 ≈ 0.0769
    const correctSlope = 1/13;
    let q5Correct = false;
    if (q5 !== "") {
        // Accept 1/13, 0.0769, 0.077, .077, .0769, 0.08, 0.077
        const normalized = q5.replace(/\s+/g, '').replace(',', '.');
        if (normalized === "1/13") {
            q5Correct = true;
        } else {
            let num = parseFloat(normalized);
            if (!isNaN(num) && Math.abs(num - correctSlope) < 0.005) {
                q5Correct = true;
            }
        }
    }
    if (q5Correct) {
        score++;
        feedback += '<p>5. <strong>Correct!</strong> The slope is (9-8)/(6-(-7)) = 1/13 ≈ 0.077.</p>';
    } else {
        feedback += '<p>5. <strong>Incorrect.</strong> The correct answer is 1/13 or approximately 0.077. The slope is (9-8)/(6-(-7)) = 1/13.</p>';
    }
    resultsDiv.innerHTML = `<strong>Your score: ${score}/5</strong><br>${feedback}`;
    // Confetti if perfect score
    if (score === 5) {
        showSageConfetti();
    }
}

// Sage green confetti
function showSageConfetti() {
    // Remove any existing confetti
    document.querySelectorAll('.confetti').forEach(e => e.remove());
    const colors = ['#b7cbb7', '#7ca982', '#5e8c61', '#e6f2e6', '#c1e1c1'];
    const numConfetti = 180;
    for (let i = 0; i < numConfetti; i++) {
        const conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.position = 'fixed';
        conf.style.left = (Math.random() * 100) + 'vw';
        conf.style.top = '-20px';
        conf.style.width = (8 + Math.random() * 8) + 'px';
        conf.style.height = (8 + Math.random() * 8) + 'px';
        conf.style.background = colors[Math.floor(Math.random() * colors.length)];
        conf.style.opacity = 0.85;
        conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '20%';
        conf.style.zIndex = 1000;
        conf.style.pointerEvents = 'none';
        conf.style.transition = 'transform 2.2s linear, opacity 2.2s linear';
        document.body.appendChild(conf);
        setTimeout(() => {
            conf.style.transform = `translateY(${90 + Math.random()*10}vh) rotate(${Math.random()*360}deg)`;
            conf.style.opacity = 0;
        }, 30);
        setTimeout(() => conf.remove(), 2400);
    }
}
}
