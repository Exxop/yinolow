const handleSubmit = async (e) => {
  e.preventDefault();
  if (!email) {
    toast.error('Please enter your email address');
    return;
  }
  try {
    const response = await fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        productId: selectedProduct?.id,
        productName: selectedProduct?.name,
        requestedSize: selectedProduct?.requestedSize,
      }),
    });
    if (response.ok) {
      toast.success(`We'll notify you when ${selectedProduct?.name} in size ${selectedProduct?.requestedSize} is back in stock!`);
      setEmail('');
      closeRequest();
    } else {
      toast.error('Failed to submit request');
    }
  } catch (error) {
    toast.error('An error occurred');
    console.error('Request submission error:', error);
  }
};