const genderChart = {
        18: ['Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Girl', 'Boy', 'Girl', 'Boy'],
        19: ['Girl', 'Boy', 'Girl', 'Girl', 'Boy', 'Girl', 'Girl', 'Boy', 'Boy', 'Girl', 'Boy', 'Girl'],
        20: ['Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Girl', 'Boy', 'Boy', 'Girl', 'Girl', 'Boy'],
        21: ['Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Girl', 'Boy', 'Girl', 'Boy'],
        22: ['Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Boy', 'Girl'],
        23: ['Girl', 'Boy', 'Girl', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Boy'],
        24: ['Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Girl', 'Boy', 'Boy', 'Girl', 'Boy'],
        25: ['Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Boy', 'Girl'],
        26: ['Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Girl', 'Boy', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy'],
        27: ['Girl', 'Boy', 'Girl', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Boy'],
        28: ['Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy'],
        29: ['Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy'],
        30: ['Boy', 'Girl', 'Boy', 'Boy', 'Girl', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl', 'Boy', 'Girl']
    };

    function predictGender() {
        const age = document.getElementById('age').value;
        const month = document.getElementById('month').value;
        const predictionDiv = document.getElementById('prediction');  
        const genderMessageDiv = document.getElementById('genderMessage');  
        const imgDiv = document.getElementById('img');  

        // Validate age and month inputs
        if (isNaN(age) || isNaN(month) || age < 18 || age > 30 || month < 1 || month > 12) {
            predictionDiv.innerHTML = 'Please enter valid age and month.';
            genderMessageDiv.innerHTML = ''; 
            imgDiv.innerHTML = ''; 
        }

        // If age and month are valid
        if (genderChart[age]) {
            const gender = genderChart[age][month - 1];  
            // Clear previous messages and images
            predictionDiv.innerHTML = ''; 
            genderMessageDiv.innerHTML = ''; 
            imgDiv.innerHTML = ''; 

            // Set the congratulations message in PredictionDiv
            predictionDiv.innerHTML = `Congratulations! You are having a baby ${gender}!`;

            // Set the gender-specific message in GenderMessageDiv
            let genderMessage = '';  
            let color = '';

            if (gender === 'Boy') {
                genderMessage = 'Prepare for your little prince!';
                imgDiv.innerHTML = '<img src="images/boy.png" alt="Boy" style="width:100px;height:100px;">'; 
                color = 'blue';
            }

            if (gender === 'Girl') {
                genderMessage = 'Prepare for your little princess!';
                imgDiv.innerHTML = '<img src="images/girl.png" alt="Girl" style="width:100px;height:100px;">'; 
                color = 'purple';
            }

            // Display the gender-specific message in GenderMessageDiv
            genderMessageDiv.innerHTML = genderMessage;
            genderMessageDiv.style.color = color;
        } else {
            predictionDiv.innerHTML = 'Age not found.';
            genderMessageDiv.innerHTML = ''; 
            imgDiv.innerHTML = '';  
        }
    }
