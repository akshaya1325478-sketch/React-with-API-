export const fetchTips = async () => {
  try {
    const response = await fetch('/api/tips');
    return await response.json();
  } catch (error) {
    console.error('Error fetching tips:', error);
    return [];
  }
};
