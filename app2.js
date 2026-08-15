      document.getElementById('calculate-btn').addEventListener('click', function() {
            const dobInput = document.getElementById('dob').value;
            const resultText = document.getElementById('result-text');
            
            if (!dobInput) {
                resultText.style.color = "#e57373";
                resultText.innerText = "Please select a valid date!";
                resultText.classList.add('show');
                return;
            }

            const dob = new Date(dobInput);
            const today = new Date();
            
            let age = today.getFullYear() - dob.getFullYear();
            const monthDiff = today.getMonth() - dob.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
                age--;
            }
            resultText.classList.remove('show');
            resultText.style.color = "#63b3ed"; 
           
            void resultText.offsetWidth; 
            
           
            resultText.innerText = `Your age is ${age} years old`;
            resultText.classList.add('show');
        });