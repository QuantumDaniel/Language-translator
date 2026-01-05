  // Character counter
        const sourceText = document.getElementById('source-text');
        const charCount = document.getElementById('char-count');
        const sourceLang = document.getElementById('source-lang');
        const targetLang = document.getElementById('target-lang');
        const translateBtn = document.getElementById('translate-btn');
        const clearBtn = document.getElementById('clear-btn');
        const targetText = document.getElementById('target-text');

        const dictionary = {
            come:'Va',
            go : 'yem'
        };


        sourceText.addEventListener('input', () => {
            sourceCheck();
            charCount.textContent = sourceText.value.length;
            
            

        });

        //checking source language and target language
        sourceLang.addEventListener('input', () => {
            if(sourceLang.value === targetLang.value){
            alert('You can translate between same language');
            translateBtn.disabled = true;
        }
        else {
            translateBtn.disabled = false;

        }

        });

                targetLang.addEventListener('input', () => {
            if(sourceLang.value === targetLang.value){
            alert('Error');
            translateBtn.disabled = true;
        }
        else {
            translateBtn.disabled = false;
        }

        });

        //clear text input
        clearBtn.addEventListener('click',()=>{
            sourceText.value = ' ';
            charCount.innerHTML = 0;
        });

        //checking source text area
        const sourceCheck = ()=>{
            if (sourceText.value === ''){
            translateBtn.disabled = true;
        }
        else{
             translateBtn.disabled = false;
        }

        };
        sourceCheck();
            
               

        // JavaScript translation logic
        translateBtn.addEventListener('click',()=>{
            if(sourceText.value === 'come'){
            targetText.value = 'va';
        };
    
        });

        

        console.log('Translator interface loaded. Add your translation logic.');