document.addEventListener("DOMContentLoaded", () => {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => {
                t.classList.remove('text-black', 'border-b-2', 'border-black');
                t.classList.add('text-gray-400', 'hover:text-black');
            });
            
            tab.classList.remove('text-gray-400', 'hover:text-black');
            tab.classList.add('text-black', 'border-b-2', 'border-black');
        });
    });

    const verticalTabs = document.querySelectorAll('.vertical-tab');
    
    verticalTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            verticalTabs.forEach(t => {
                t.classList.remove('text-black', 'border-l-2', 'border-black', 'pl-4');
                t.classList.add('text-gray-400', 'hover:text-black');
            });
            
            tab.classList.remove('text-gray-400', 'hover:text-black');
            tab.classList.add('text-black', 'border-l-2', 'border-black', 'pl-4');
        });
    });

    const phoneButtons = document.querySelectorAll('.phone-btn');
    
    phoneButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentText = this.textContent;
            
            if(currentText.includes('...')) {
                this.textContent = currentText.replace('...', '4892');
                this.classList.add('bg-black', 'text-white', 'border-black');
            }
        });
    });
});
