
const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=24';

export async function fetchCourses() {
  const response = await fetch(API_URL);


  if (!response.ok) {
    throw new Error(`Lỗi máy chủ: ${response.status}`);
  }
  const data = await response.json();

  
  if (!Array.isArray(data)) {
    throw new Error('Dữ liệu API không hợp lệ.');
  }

  
  const validData = data.every(
    (item) =>
      item &&
      item.id !== undefined &&
      typeof item.title === 'string' &&
      typeof item.body === 'string'
  );

  if (!validData) {
    throw new Error('Dữ liệu bài viết bị thiếu thông tin.');
  }

  return data;
}
