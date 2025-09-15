import { useState } from 'react';

const useSubmit = () => {
  const [isLoading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const submit = async (url, data) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      const success = Math.random() > 0.5;
      if (success) {
        setResponse({ type: 'success', message: 'Thanks for your submission!' });
      } else {
        setResponse({ type: 'error', message: 'Something went wrong, please try again later!' });
      }
    } catch (error) {
      setResponse({ type: 'error', message: 'Something went wrong, please try again later!' });
    } finally {
      setLoading(false);
    }
  };

  return { isLoading, response, submit };
};

export default useSubmit;