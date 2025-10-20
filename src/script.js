// 初始化所有功能
document.addEventListener('DOMContentLoaded', function() {
    initGoalCalculation();
    initCounterButtons();
    initSalaryValidation();
});

// 目標自動加總功能
function initGoalCalculation() {
    const playerCards = document.querySelectorAll('.player-card');
    
    playerCards.forEach(card => {
        const starInput = card.querySelector('.goal-star');
        const heartInput = card.querySelector('.goal-heart');
        const cashInput = card.querySelector('.goal-cash');
        const totalInput = card.querySelector('.goal-total');
        
        function calculateTotal() {
            const star = parseInt(starInput.value) || 0;
            const heart = parseInt(heartInput.value) || 0;
            const cash = parseInt(cashInput.value) || 0;
            totalInput.value = star + heart + cash;
        }
        
        starInput.addEventListener('input', calculateTotal);
        heartInput.addEventListener('input', calculateTotal);
        cashInput.addEventListener('input', calculateTotal);
    });
}

// 加減按鈕功能
function initCounterButtons() {
    const buttons = document.querySelectorAll('.btn-plus, .btn-minus');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const input = document.getElementById(targetId);
            
            if (!input) return;
            
            const isPlus = this.classList.contains('btn-plus');
            const isSalary = input.classList.contains('salary');
            
            let currentValue = parseInt(input.value) || 0;
            let minValue = parseInt(input.getAttribute('min')) || 0;
            let step = isSalary ? 1000 : 1;
            
            if (isPlus) {
                currentValue += step;
            } else {
                currentValue -= step;
                if (currentValue < minValue) {
                    currentValue = minValue;
                }
            }
            
            input.value = currentValue;
            
            // 觸發 input 事件以更新其他計算
            input.dispatchEvent(new Event('input'));
        });
    });
}

// 薪級輸入驗證（只能輸入1000的倍數，最低2000）
function initSalaryValidation() {
    const salaryInputs = document.querySelectorAll('.salary');
    
    salaryInputs.forEach(input => {
        input.addEventListener('blur', function() {
            let value = parseInt(this.value) || 2000;
            
            // 確保最低值為2000
            if (value < 2000) {
                value = 2000;
            }
            
            // 確保是1000的倍數
            value = Math.round(value / 1000) * 1000;
            
            this.value = value;
        });
        
        input.addEventListener('input', function() {
            // 移除非數字字符
            this.value = this.value.replace(/[^\d]/g, '');
        });
    });
}

// 確保數字輸入框不能輸入負數
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        const min = parseInt(this.getAttribute('min')) || 0;
        const value = parseInt(this.value);
        
        if (value < min) {
            this.value = min;
        }
    });
});

// 數字輸入框只允許輸入數字
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('keypress', function(e) {
        // 只允許數字鍵
        if (e.charCode < 48 || e.charCode > 57) {
            e.preventDefault();
        }
    });
});
