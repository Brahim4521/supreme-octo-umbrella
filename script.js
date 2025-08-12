    // Example: Filtering products (very basic)
    const categorySelect = document.getElementById('category');
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            const selectedCategory = categorySelect.value;
            // In a real application, you'd fetch data based on the selected category
            // and update the product grid dynamically.  This is just a placeholder.
            console.log('Selected category:', selectedCategory);
            alert('Filtering by category: ' + selectedCategory + '.  (This is just a placeholder.)');
        });
    }
