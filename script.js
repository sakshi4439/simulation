// script.js - Enhanced with more interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Layer data for the modal
    const layerData = {
        1: {
            name: "Denim",
            material: "Heavyweight cotton denim with tight weave construction",
            function: "Primary protective layer against abrasion and initial heat exposure",
            why: "Provides durable outer shell that resists tears and cuts while offering first line of defense against heat",
            benefit: "Exceptional durability combined with initial thermal resistance makes this layer crucial for industrial applications",
            color: "#4361ee",
            icon: "fa-shield-alt"
        },
        2: {
            name: "Treated Cotton + Charcoal",
            material: "Cotton fabric impregnated with activated charcoal particles and fire-retardant chemicals",
            function: "Heat absorption and filtration layer, capturing radiant heat and filtering harmful gases",
            why: "Charcoal absorbs radiant heat and filters harmful gases, while treated cotton provides additional thermal resistance",
            benefit: "Dual-function layer that both absorbs heat and provides chemical protection in hazardous environments",
            color: "#7209b7",
            icon: "fa-filter"
        },
        3: {
            name: "Aluminum Foil",
            material: "Thin aluminum foil laminated to a flexible fabric substrate",
            function: "Reflective barrier against radiant heat, deflecting thermal energy away from the body",
            why: "Reflects up to 90% of radiant heat away from the body, significantly reducing heat transfer to inner layers",
            benefit: "Critical for protection against radiant heat sources like fires and molten metal splashes",
            color: "#f8961e",
            icon: "fa-sun"
        },
        4: {
            name: "Inner Muslin",
            material: "Soft, breathable cotton muslin with moisture-wicking properties",
            function: "Comfort layer and moisture management, providing insulation and skin protection",
            why: "Provides comfort against skin, wicks away moisture, and adds final insulating layer while maintaining breathability",
            benefit: "Ensures wearer comfort during extended use while adding an extra thermal barrier",
            color: "#4cc9f0",
            icon: "fa-user-shield"
        }
    };
    
    // DOM Elements
    const layers = document.querySelectorAll('.layer');
    const layerModal = document.getElementById('layer-modal');
    const closeModal = document.getElementById('close-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalName = document.getElementById('modal-name');
    const modalMaterial = document.getElementById('modal-material');
    const modalFunction = document.getElementById('modal-function');
    const modalWhy = document.getElementById('modal-why');
    const modalBenefit = document.getElementById('modal-benefit');
    const modalLayerPreview = document.getElementById('modal-layer-preview');
    const modalLayerIcon = document.getElementById('modal-layer-icon');
    const modalLayerNumber = document.getElementById('modal-layer-number');
    
    const startHeatBtn = document.getElementById('start-heat');
    const resetHeatBtn = document.getElementById('reset-heat');
    const heatIcon = document.getElementById('heat-icon');
    const temperatureFill = document.getElementById('temperature-fill');
    const currentTemp = document.getElementById('current-temp');
    const tempStatus = document.getElementById('temp-status');
    const fabricPanel = document.getElementById('fabric-panel');
    
    const startComparisonBtn = document.getElementById('start-comparison');
    const resetComparisonBtn = document.getElementById('reset-comparison');
    const regularHeat = document.getElementById('regular-heat');
    const compositeHeat = document.getElementById('composite-heat');
    const regularCloth = document.getElementById('regular-cloth');
    const compositeCloth = document.getElementById('composite-cloth');
    const regularWarning = document.getElementById('regular-warning');
    const compositeWarning = document.getElementById('composite-warning');
    const regularStat = document.getElementById('regular-stat');
    const compositeStat = document.getElementById('composite-stat');
    const differenceStat = document.getElementById('difference-stat');
    const timeElapsed = document.getElementById('time-elapsed');
    
    const demoAllBtn = document.getElementById('demo-all');
    const learnMoreBtn = document.getElementById('learn-more');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    // Variables for animations
    let heatTestRunning = false;
    let comparisonRunning = false;
    let heatTestInterval;
    let comparisonInterval;
    let timeCounter = 0;
    
    // Show initial toast
    setTimeout(() => {
        showToast("Welcome! Click on any layer to explore the composite fabric structure.");
    }, 1000);
    
    // Layer click handlers
    layers.forEach(layer => {
        layer.addEventListener('click', function() {
            const layerId = this.getAttribute('data-layer');
            const data = layerData[layerId];
            
            // Set modal content
            modalTitle.innerHTML = `<i class="fas ${data.icon}"></i> Layer ${layerId}: ${data.name}`;
            modalName.textContent = data.name;
            modalMaterial.textContent = data.material;
            modalFunction.textContent = data.function;
            modalWhy.textContent = data.why;
            modalBenefit.textContent = data.benefit;
            modalLayerNumber.textContent = layerId;
            
            // Set appropriate preview background and icon
            modalLayerPreview.className = 'layer-preview';
            modalLayerPreview.style.background = `linear-gradient(135deg, ${data.color}, ${darkenColor(data.color, 20)})`;
            
            modalLayerIcon.className = 'layer-icon-large';
            modalLayerIcon.innerHTML = `<i class="fas ${data.icon}"></i>`;
            
            // Show modal
            layerModal.classList.add('active');
            
            // Show toast
            showToast(`Exploring Layer ${layerId}: ${data.name}`);
        });
    });
    
    // Helper function to darken color
    function darkenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) - amt;
        const G = (num >> 8 & 0x00FF) - amt;
        const B = (num & 0x0000FF) - amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + 
                     (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 + 
                     (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }
    
    // Close modal
    closeModal.addEventListener('click', function() {
        layerModal.classList.remove('active');
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === layerModal) {
            layerModal.classList.remove('active');
        }
    });
    
    // Heat test functionality
    startHeatBtn.addEventListener('click', function() {
        if (heatTestRunning) return;
        
        heatTestRunning = true;
        startHeatBtn.disabled = true;
        resetHeatBtn.disabled = true;
        
        // Add glow to heat source
        heatIcon.classList.add('glow');
        fabricPanel.classList.add('heating');
        
        // Reset temperature to starting point
        temperatureFill.style.width = '25%';
        currentTemp.textContent = '25°C';
        currentTemp.className = 'current-temp safe';
        tempStatus.textContent = 'SAFE';
        tempStatus.className = 'temp-status safe';
        
        // Add visual effect to fabric panel
        fabricPanel.style.boxShadow = '0 0 40px rgba(249, 65, 68, 0.5)';
        
        // Animate temperature increase
        let temp = 25;
        const maxTemp = 100;
        const duration = 8000; // 8 seconds
        const steps = duration / 100;
        const increment = (maxTemp - temp) / steps;
        
        let step = 0;
        heatTestInterval = setInterval(() => {
            if (temp >= maxTemp) {
                clearInterval(heatTestInterval);
                startHeatBtn.disabled = false;
                resetHeatBtn.disabled = false;
                heatTestRunning = false;
                showToast("Heat test complete! Composite fabric showed excellent heat resistance.");
                return;
            }
            
            step++;
            temp += increment;
            const currentTempRounded = Math.round(temp);
            temperatureFill.style.width = `${temp}%`;
            currentTemp.textContent = `${currentTempRounded}°C`;
            
            // Update temperature status and color
            if (temp > 75) {
                currentTemp.className = 'current-temp danger';
                tempStatus.textContent = 'DANGER';
                tempStatus.className = 'temp-status danger';
            } else if (temp > 50) {
                currentTemp.className = 'current-temp warning';
                tempStatus.textContent = 'WARNING';
                tempStatus.className = 'temp-status warning';
            }
            
            // Change color based on temperature
            if (temp > 75) {
                temperatureFill.style.background = 'rgba(255, 255, 255, 0.95)';
                fabricPanel.style.background = 'linear-gradient(135deg, #e63946 0%, #f94144 100%)';
            } else if (temp > 50) {
                temperatureFill.style.background = 'rgba(255, 255, 255, 0.9)';
            }
        }, 100);
    });
    
    resetHeatBtn.addEventListener('click', function() {
        clearInterval(heatTestInterval);
        heatTestRunning = false;
        
        // Remove glow
        heatIcon.classList.remove('glow');
        fabricPanel.classList.remove('heating');
        
        // Reset temperature
        temperatureFill.style.width = '25%';
        temperatureFill.style.background = 'rgba(255, 255, 255, 0.9)';
        currentTemp.textContent = '25°C';
        currentTemp.className = 'current-temp safe';
        tempStatus.textContent = 'SAFE';
        tempStatus.className = 'temp-status safe';
        
        // Reset fabric panel
        fabricPanel.style.boxShadow = '';
        fabricPanel.style.background = 'linear-gradient(135deg, #3a56d4 0%, #4361ee 100%)';
        
        // Enable buttons
        startHeatBtn.disabled = false;
        resetHeatBtn.disabled = false;
    });
    
    // Comparison functionality
    startComparisonBtn.addEventListener('click', function() {
        if (comparisonRunning) return;
        
        comparisonRunning = true;
        startComparisonBtn.disabled = true;
        resetComparisonBtn.disabled = true;
        
        // Reset heights and stats
        regularHeat.style.height = '0';
        compositeHeat.style.height = '0';
        regularStat.textContent = '0%';
        compositeStat.textContent = '0%';
        differenceStat.textContent = '0%';
        timeCounter = 0;
        timeElapsed.textContent = '0s';
        
        // Add visual effects
        regularCloth.style.boxShadow = '0 0 30px rgba(249, 65, 68, 0.6)';
        compositeCloth.style.boxShadow = '0 0 30px rgba(76, 201, 240, 0.6)';
        
        // Update warnings
        regularWarning.innerHTML = '<i class="fas fa-exclamation"></i> Rapid Heat Transfer';
        compositeWarning.innerHTML = '<i class="fas fa-shield-alt"></i> Heat Protection Active';
        
        // Animate regular cloth heat transfer (fast)
        let regularHeight = 0;
        let compositeHeight = 0;
        let regularComplete = false;
        let compositeComplete = false;
        
        comparisonInterval = setInterval(() => {
            timeCounter++;
            timeElapsed.textContent = `${timeCounter}s`;
            
            // Update regular cloth (fast heat transfer)
            if (regularHeight < 100) {
                regularHeight += 2.5;
                regularHeat.style.height = `${regularHeight}%`;
                regularStat.textContent = `${Math.round(regularHeight)}%`;
            } else if (!regularComplete) {
                regularComplete = true;
                regularWarning.innerHTML = '<i class="fas fa-skull-crossbones"></i> Heat Penetration Complete';
                regularWarning.style.background = 'rgba(249, 65, 68, 0.4)';
            }
            
            // Update composite cloth (slow heat transfer)
            if (compositeHeight < 100) {
                compositeHeight += 1;
                compositeHeat.style.height = `${compositeHeight}%`;
                compositeStat.textContent = `${Math.round(compositeHeight)}%`;
                
                // Calculate and update difference
                const difference = Math.round(regularHeight - compositeHeight);
                differenceStat.textContent = `${difference}%`;
            } else if (!compositeComplete) {
                compositeComplete = true;
                compositeWarning.innerHTML = '<i class="fas fa-shield-alt"></i> Maximum Protection Reached';
                compositeWarning.style.background = 'rgba(76, 201, 240, 0.4)';
            }
            
            // Check if both are complete
            if (regularComplete && compositeComplete) {
                clearInterval(comparisonInterval);
                startComparisonBtn.disabled = false;
                resetComparisonBtn.disabled = false;
                comparisonRunning = false;
                showToast("Comparison complete! Composite fabric provides significantly better heat protection.");
            }
        }, 100);
    });
    
    resetComparisonBtn.addEventListener('click', function() {
        clearInterval(comparisonInterval);
        comparisonRunning = false;
        
        // Reset heights
        regularHeat.style.height = '0';
        compositeHeat.style.height = '0';
        regularStat.textContent = '0%';
        compositeStat.textContent = '0%';
        differenceStat.textContent = '0%';
        timeCounter = 0;
        timeElapsed.textContent = '0s';
        
        // Remove visual effects
        regularCloth.style.boxShadow = '';
        compositeCloth.style.boxShadow = '';
        
        // Reset warnings
        regularWarning.innerHTML = '<i class="fas fa-exclamation"></i> Rapid Heat Transfer';
        regularWarning.style.background = 'rgba(255, 255, 255, 0.2)';
        compositeWarning.innerHTML = '<i class="fas fa-shield-alt"></i> Heat Protection Active';
        compositeWarning.style.background = 'rgba(255, 255, 255, 0.2)';
        
        // Enable buttons
        startComparisonBtn.disabled = false;
        resetComparisonBtn.disabled = false;
    });
    
    // Demo all functionality
    demoAllBtn.addEventListener('click', function() {
        showToast("Starting full demonstration of all features...");
        
        // Open first layer modal
        setTimeout(() => {
            const firstLayer = document.querySelector('.layer[data-layer="1"]');
            firstLayer.click();
        }, 500);
        
        // Close modal and start heat test
        setTimeout(() => {
            layerModal.classList.remove('active');
            setTimeout(() => {
                startHeatBtn.click();
            }, 1000);
        }, 3000);
        
        // After heat test, start comparison
        setTimeout(() => {
            resetHeatBtn.click();
            setTimeout(() => {
                startComparisonBtn.click();
            }, 1000);
        }, 12000);
    });
    
    learnMoreBtn.addEventListener('click', function() {
        showToast("Learn more about composite fabric technology in industrial applications");
        
        // Scroll to info section
        document.querySelector('.info-section').scrollIntoView({
            behavior: 'smooth'
        });
        
        // Highlight info cards
        const infoCards = document.querySelectorAll('.info-card');
        infoCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'scale(1.05)';
                card.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.2)';
                
                setTimeout(() => {
                    card.style.transform = '';
                    card.style.boxShadow = '';
                }, 1000);
            }, index * 300);
        });
    });
    
    // Toast notification function
    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
    
    // Add keyboard support for modal
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && layerModal.classList.contains('active')) {
            layerModal.classList.remove('active');
        }
        
        // Spacebar to start heat test when focused
        if (event.key === ' ' && document.activeElement === startHeatBtn && !heatTestRunning) {
            event.preventDefault();
            startHeatBtn.click();
        }
    });
    
    // Add hover effects to layers
    layers.forEach(layer => {
        layer.addEventListener('mouseenter', function() {
            const layerId = this.getAttribute('data-layer');
            const data = layerData[layerId];
            
            // Highlight corresponding layer in fabric panel
            const layerIndicators = document.querySelectorAll('.layer-indicator');
            if (layerIndicators.length >= layerId) {
                layerIndicators.forEach(indicator => indicator.style.transform = 'scale(1)');
                layerIndicators[layerId - 1].style.transform = 'scale(1.3)';
                layerIndicators[layerId - 1].style.boxShadow = '0 0 15px rgba(255, 255, 255, 0.8)';
            }
        });
        
        layer.addEventListener('mouseleave', function() {
            // Reset layer indicators
            const layerIndicators = document.querySelectorAll('.layer-indicator');
            layerIndicators.forEach(indicator => {
                indicator.style.transform = 'scale(1)';
                indicator.style.boxShadow = 'none';
            });
        });
    });
    
    // Initialize with some interactive hints
    setTimeout(() => {
        // Pulse effect on first layer
        layers[0].style.transform = 'translateY(-10px) scale(1.02)';
        layers[0].style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.2)';
        
        setTimeout(() => {
            layers[0].style.transform = '';
            layers[0].style.boxShadow = '';
            
            // Show CTA pulse
            setTimeout(() => {
                demoAllBtn.style.transform = 'scale(1.05)';
                demoAllBtn.style.boxShadow = '0 10px 30px rgba(67, 97, 238, 0.6)';
                
                setTimeout(() => {
                    demoAllBtn.style.transform = '';
                    demoAllBtn.style.boxShadow = '';
                }, 1000);
            }, 500);
        }, 1500);
    }, 2000);
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
});