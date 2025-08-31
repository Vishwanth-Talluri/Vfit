export const exerciseOptions = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': process.env.REACT_APP_RAPID_API_KEY,
      'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
    }
  };

  export const youtubeOptions = {
    method: 'GET',
    url: 'https://youtube-search-and-download.p.rapidapi.com/video/download',
    params: {id: 'dQw4w9WgXcQ'},
    headers: {
      'x-rapidapi-key': 'e9f8c34928mshc814d4505c790a1p17a484jsn8f27d81da789',
      'x-rapidapi-host': 'youtube-search-and-download.p.rapidapi.com'
    }
  };

export const fetchData = async (url, options) => {
    try {
        // Check if API key is set
        if (!process.env.REACT_APP_RAPID_API_KEY) {
            console.error('REACT_APP_RAPID_API_KEY is not set! Please create a .env file with your RapidAPI key.');
            throw new Error('API key not configured. Please set REACT_APP_RAPID_API_KEY in your .env file.');
        }

        console.log('Fetching from:', url);
        console.log('API Key present:', !!process.env.REACT_APP_RAPID_API_KEY);
        console.log('API Key length:', process.env.REACT_APP_RAPID_API_KEY?.length || 0);
        
        const response = await fetch(url, options);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Response Error:', response.status, response.statusText, errorText);
            
            // Handle specific error cases
            if (response.status === 422) {
                throw new Error(`Invalid request parameters. The API endpoint may not support the requested data.`);
            } else if (response.status === 401) {
                throw new Error(`Unauthorized. Please check your API key.`);
            } else if (response.status === 429) {
                throw new Error(`Rate limit exceeded. Please try again later.`);
            } else {
                throw new Error(`API request failed: ${response.status} ${response.statusText}`);
            }
        }
        
        const data = await response.json();
        console.log('API Response:', data);
        
        return data;
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
}