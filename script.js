document.addEventListener('DOMContentLoaded', () => {
    // 1. Progress Bar Logic
    const targetAmount = 50000;
    const currentAmount = 35400; // Change this value as needed, realistically this comes from a backend
    const daysLeft = 14;
    const currentAmountEl = document.getElementById('current-amount');
    const progressBar = document.getElementById('progress-bar');
    const percentValue = document.getElementById('percent-value');
    const daysLeftEl = document.getElementById('days-left');
    function updateProgress() {
        // Calculate percentage
        let percentage = (currentAmount / targetAmount) * 100;
        if (percentage > 100) percentage = 100;
        // Animate progress bar width
        setTimeout(() => {
            progressBar.style.width = `${percentage}%`;
        }, 300);
        // Update static texts instantly if fallback needed, though we animate mostly
        percentValue.textContent = `${Math.round(percentage)}%`;
        
        if (daysLeftEl) {
            daysLeftEl.textContent = daysLeft;
        }
    }
    // Number counting animation
    function animateNumbers(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Ease out quad
            const easeProgress = progress * (2 - progress);
            
            const currentObj = Math.floor(easeProgress * (end - start) + start);
            
            element.textContent = currentObj.toLocaleString('ru-RU');
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = end.toLocaleString('ru-RU');
            }
        };
        window.requestAnimationFrame(step);
    }
    updateProgress();
    animateNumbers(currentAmountEl, 0, currentAmount, 2000);
    // 2. Copy Requisites Logic
    const copyButtons = document.querySelectorAll('.btn-copy');
    copyButtons.forEach(btn => {
        btn.addEventListener('click', async () => {
            const textToCopy = btn.getAttribute('data-copy');
            const originalHTML = btn.innerHTML;
            
            try {
                await navigator.clipboard.writeText(textToCopy);
                
                // Visual feedback
                btn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Скопировано
                `;
                btn.classList.add('copied');
                
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
                alert('Не удалось скопировать текст. Пожалуйста, скопируйте вручную.');
            }
        });
    });
    // 3. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if(this.getAttribute('href') !== '#') {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if(target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});
