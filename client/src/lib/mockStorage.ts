
const STORAGE_KEY_APPLICATIONS = 'mock_applications';
const STORAGE_KEY_SUBSCRIBERS = 'mock_subscribers';

export const mockStorage = {
  applications: {
    create: (data: any) => {
      const current = JSON.parse(localStorage.getItem(STORAGE_KEY_APPLICATIONS) || '[]');
      const newItem = { ...data, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY_APPLICATIONS, JSON.stringify([...current, newItem]));
      return newItem;
    }
  },
  subscribers: {
    create: (data: any) => {
      const current = JSON.parse(localStorage.getItem(STORAGE_KEY_SUBSCRIBERS) || '[]');
      if (current.some((s: any) => s.email === data.email)) {
        throw new Error('Email already exists');
      }
      const newItem = { ...data, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY_SUBSCRIBERS, JSON.stringify([...current, newItem]));
      return newItem;
    }
  }
};
