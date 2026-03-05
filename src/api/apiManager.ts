type Method = 'get' | 'post' | 'put' | 'delete';

type APIDataType = {
  endPoint: string;
  method?: Method;
  params?: object;
};
const token = 'reqres_dc1f17be92b54444998248023dfd9bf9';

const apiManager = async ({
  endPoint,
  method = 'get',
  params,
}: APIDataType) => {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'x-api-key': token,
  };

  const fetchParams: RequestInit =
    method === 'get'
      ? { method, headers }
      : { method, headers, body: JSON.stringify(params) };

  try {
    const response = await fetch(endPoint, fetchParams);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('API Error:', error);
    throw error;
  }
};

export default apiManager;
