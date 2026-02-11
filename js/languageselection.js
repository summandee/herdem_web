        function switchLanguage(languageCode, flagUrl) {
            // Update the current language display
            const btn = document.getElementById('langBtn');
            btn.innerHTML = `
                <img src="${flagUrl}" alt="${languageCode} Flag" class="flag-icon">
                <span>${languageCode}</span>
                <svg class="chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
                </svg>
            `;
            
            // Close dropdown
            const dropdown = bootstrap.Dropdown.getInstance(btn);
            if (dropdown) dropdown.hide();
            
            // Update dropdown menu to show the OTHER language
            const dropdownMenu = btn.nextElementSibling; // <ul class="dropdown-menu">
            const currentItem = dropdownMenu.querySelector('.dropdown-item');
            
            if (languageCode === 'TR-TR') {
                // If we just switched to TR-TR, show EN-US in dropdown next time
                currentItem.innerHTML = `
                    <img src="https://flagcdn.com/w20/us.png" alt="US Flag" class="flag-icon">
                    EN-US
                `;
                currentItem.onclick = function() { switchLanguage('EN-US', 'https://flagcdn.com/w20/us.png'); };
            } else {
                // If we just switched to EN-US, show TR-TR in dropdown next time
                currentItem.innerHTML = `
                    <img src="https://flagcdn.com/w20/tr.png" alt="Turkey Flag" class="flag-icon">
                    TR-TR
                `;
                currentItem.onclick = function() { switchLanguage('TR-TR', 'https://flagcdn.com/w20/tr.png'); };
            }
            
            console.log(`Language switched to: ${languageCode}`);
        }