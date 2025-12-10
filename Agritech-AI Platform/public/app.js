document.addEventListener('DOMContentLoaded', function() {
    const cropImageInput = document.getElementById('cropImageInput');
    const cropUploadArea = document.getElementById('cropUploadArea');
    const soilForm = document.getElementById('soilForm');
    const marketForm = document.getElementById('marketForm');

    cropUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        cropUploadArea.style.backgroundColor = '#e8f5e8';
    });

    cropUploadArea.addEventListener('dragleave', () => {
        cropUploadArea.style.backgroundColor = '#f8f9fa';
    });

    cropUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        cropUploadArea.style.backgroundColor = '#f8f9fa';
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleCropImage(files[0]);
        }
    });

    cropImageInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleCropImage(e.target.files[0]);
        }
    });

    soilForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await analyzeSoil();
    });

    marketForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await getMarketPrices();
    });

    function handleCropImage(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file');
            return;
        }

        const reader = new FileReader();
        reader.onload = async function(e) {
            const imageData = e.target.result;
            const cropType = document.getElementById('cropType').value;
            const location = document.getElementById('cropLocation').value;

            if (!cropType || !location) {
                alert('Please select crop type and enter location');
                return;
            }

            await analyzeCrop(imageData, cropType, location);
        };
        reader.readAsDataURL(file);
    }

    async function analyzeCrop(imageData, cropType, location) {
        showLoading('cropResult');
        
        try {
            const response = await fetch('/api/analyze-crop', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    imageData: imageData,
                    location: location,
                    cropType: cropType
                })
            });

            const result = await response.json();
            
            if (result.success) {
                displayResult('cropResult', 'cropAnalysisContent', result.analysis);
            } else {
                showError('cropResult', result.error || 'Unknown error occurred');
            }
        } catch (error) {
            showError('cropResult', 'Failed to analyze crop: ' + error.message);
        }
    }

    async function analyzeSoil() {
        showLoading('soilResult');
        
        const soilData = {
            ph: parseFloat(document.getElementById('soilPH').value),
            nitrogen: parseInt(document.getElementById('soilNitrogen').value),
            phosphorus: parseInt(document.getElementById('soilPhosphorus').value),
            potassium: parseInt(document.getElementById('soilPotassium').value)
        };
        
        const location = document.getElementById('soilLocation').value;
        const cropPlans = document.getElementById('plannedCrops').value;

        try {
            const response = await fetch('/api/soil-analysis', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    soilData: soilData,
                    location: location,
                    cropPlans: cropPlans
                })
            });

            const result = await response.json();
            
            if (result.success) {
                displayResult('soilResult', 'soilAnalysisContent', result.recommendations);
            } else {
                showError('soilResult', result.error || 'Unknown error occurred');
            }
        } catch (error) {
            showError('soilResult', 'Failed to analyze soil: ' + error.message);
        }
    }

    async function getMarketPrices() {
        showLoading('marketResult');
        
        const crop = document.getElementById('marketCrop').value;
        const location = document.getElementById('marketLocation').value;
        const timeframe = document.getElementById('timeframe').value;

        try {
            const response = await fetch('/api/market-prices', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    crop: crop,
                    location: location,
                    timeframe: timeframe
                })
            });

            const result = await response.json();
            
            if (result.success) {
                displayResult('marketResult', 'marketAnalysisContent', result.forecast);
            } else {
                showError('marketResult', result.error || 'Unknown error occurred');
            }
        } catch (error) {
            showError('marketResult', 'Failed to get market prices: ' + error.message);
        }
    }

    function showLoading(resultId) {
        const resultSection = document.getElementById(resultId);
        const contentDiv = resultSection.querySelector('div');
        contentDiv.innerHTML = '<div class="spinner-border text-success" role="status"><span class="visually-hidden">Loading...</span></div>';
        resultSection.style.display = 'block';
    }

    function displayResult(resultId, contentId, content) {
        const resultSection = document.getElementById(resultId);
        const contentDiv = document.getElementById(contentId);
        
        const formattedContent = content.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        contentDiv.innerHTML = `<div class="alert alert-success">${formattedContent}</div>`;
        resultSection.style.display = 'block';
    }

    function showError(resultId, error) {
        const resultSection = document.getElementById(resultId);
        const contentDiv = resultSection.querySelector('div');
        contentDiv.innerHTML = `<div class="alert alert-danger"><i class="fas fa-exclamation-triangle"></i> ${error}</div>`;
        resultSection.style.display = 'block';
    }
});
