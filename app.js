document.addEventListener('DOMContentLoaded', () => {
    const basePriceInput = document.getElementById('basePrice');
    const processFeeInput = document.getElementById('processFee');
    const materialSelect = document.getElementById('materialType');
    const logisticsFeeInput = document.getElementById('logisticsFee');
    const landedCostDisplay = document.getElementById('landedCost');
    const displayDuty = document.getElementById('displayDuty');
    const displayAD = document.getElementById('displayAD');

    const rates = {
        nickel: { duty: 0, ad: 0 },
        sus: { duty: 0, ad: 15 }, // Assume some medium AD for SUS as per md
        steel: { duty: 0, ad: 37.13 } // High risk for SPCC/EGI/GI
    };

    function calculate() {
        const base = parseFloat(basePriceInput.value) || 0;
        const process = parseFloat(processFeeInput.value) || 0;
        const material = materialSelect.value;
        const logistics = parseFloat(logisticsFeeInput.value) || 0;
        
        // Custom clearance (fixed estimate or integrated)
        const clearance = 20; // $20 fixed per unit/ton for demonstration

        const dutyRate = rates[material].duty / 100;
        const adRate = rates[material].ad / 100;

        // Formula from metal.md:
        // Landed Cost = [ (Base + Process) * (1 + AD + Duty) ] + Logistics + Customs
        const cost = ((base + process) * (1 + adRate + dutyRate)) + logistics + clearance;

        // UI Updates
        displayDuty.textContent = rates[material].duty;
        displayAD.textContent = rates[material].ad;
        
        // Count up animation for cost
        animateValue(landedCostDisplay, cost);
    }

    function animateValue(obj, value) {
        let startTimestamp = null;
        const duration = 500;
        const startValue = parseFloat(obj.textContent.replace('$', '').replace(',', '')) || 0;
        
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = progress * (value - startValue) + startValue;
            obj.innerHTML = `$ ${current.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Event Listeners
    [basePriceInput, processFeeInput, materialSelect, logisticsFeeInput].forEach(el => {
        el.addEventListener('input', calculate);
    });

    // Initial calculation
    calculate();
});
