export interface TestUser {
  name: string;
  email: string;
  password: string;
}

export async function createUserViaApi(): Promise<TestUser> {
  const timestamp = Date.now();
  const user = {
    name: `TestUser${timestamp}`,
    email: `testuser+${timestamp}@example.com`,
    password: 'Test1234!',
    title: 'Mr',
    birth_date: '01',
    birth_month: 'January',
    birth_year: '1990',
    firstname: 'Test',
    lastname: 'User',
    company: 'DemoCompany',
    address1: '123 Demo St',
    address2: '',
    country: 'United States',
    zipcode: '12345',
    state: 'California',
    city: 'Los Angeles',
    mobile_number: '1234567890',
  };

  //FormData is required to mimic the multipart/form-data encoding
  const form = new FormData();
  for (const [key, value] of Object.entries(user)) {
    form.append(key, value);
  }

  const response = await fetch('https://automationexercise.com/api/createAccount', {
    method: 'POST',
    body: form,
  });

  // Define the expected structure of the API response
  interface CreateAccountResponse {
    responseCode: number;
    message: string;
  }

  const rawData = await response.json();

  // Validate reponse
  if (
    typeof rawData !== 'object' ||
    rawData === null ||
    !('responseCode' in rawData) ||
    !('message' in rawData)
  ) {
    throw new Error(`Unexpected API response: ${JSON.stringify(rawData)}`);
  }

  const data = rawData as CreateAccountResponse;
  
  if (data.responseCode !== 201) {
    throw new Error(`Failed to create user: ${await response.text()}`);
  }

  return user;
}
