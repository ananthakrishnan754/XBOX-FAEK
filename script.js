document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const codeInput = document.getElementById('code-input');
    const charCount = document.getElementById('char-count');
    const btnNext = document.getElementById('btn-next');
    const btnConfirm = document.getElementById('btn-confirm');
    const btnBack = document.getElementById('btn-back');

    const viewRedeem = document.getElementById('view-redeem');
    const viewConfirm = document.getElementById('view-confirm');
    const viewSuccess = document.getElementById('view-success');

    /**
     * Formatting and Validation Logic
     */
    codeInput.addEventListener('input', (e) => {
        // Remove all non-alphanumeric characters and convert to uppercase
        let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        
        // Limit to 25 raw characters
        if (value.length > 25) {
            value = value.substring(0, 25);
        }

        // Apply Xbox formatting: XXXXX-XXXXX-XXXXX-XXXXX-XXXXX
        let formattedValue = '';
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 5 === 0) {
                formattedValue += '-';
            }
            formattedValue += value[i];
        }

        // Update the input field
        e.target.value = formattedValue;

        // Update character count display
        const rawLength = value.length;
        charCount.innerText = `${rawLength} / 25`;

        // Enable/Disable button
        if (rawLength === 25) {
            btnNext.disabled = false;
            charCount.style.color = '#107C10';
        } else {
            btnNext.disabled = true;
            charCount.style.color = '#a0a0a0';
        }
    });

    /**
     * Navigation Logic
     */
    function switchView(hideView, showView) {
        // Simple fade out
        hideView.style.opacity = '0';
        
        setTimeout(() => {
            hideView.classList.remove('active');
            showView.classList.add('active');
            // Reset opacity via CSS animation in 'active' class
            showView.style.opacity = '1';
        }, 300);
    }

    btnNext.addEventListener('click', () => {
        switchView(viewRedeem, viewConfirm);
    });

    btnBack.addEventListener('click', () => {
        switchView(viewConfirm, viewRedeem);
    });

    btnConfirm.addEventListener('click', () => {
        switchView(viewConfirm, viewSuccess);
    });

    // Handle backspace behavior for dashes (optional UX polish)
    codeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace') {
            const val = e.target.value;
            if (val.endsWith('-')) {
                e.preventDefault();
                e.target.value = val.substring(0, val.length - 2);
            }
        }
    });
});