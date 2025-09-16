import { useState, useEffect } from 'react';
import { SESSION_DATA, generateUserData } from '../constant';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const useSessionData = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        // Simulate API call delay
        await delay(1000);
        
        // Simulate dynamic data generation
        const dynamicSessions = SESSION_DATA.map(session => ({
          ...session,
          users: session.users.map(user => ({
            ...user,
            // Add some randomization to make it feel more dynamic
            platform: ['Google', 'Facebook', 'Instagram', 'TikTok'][Math.floor(Math.random() * 4)],
            device: user.name.includes('male') || user.name === 'Gautam' || user.name === 'Arjun' || user.name === 'Rahul' || user.name === 'Vikram' || user.name === 'Karan' 
              ? 'Samsung Galaxy S23' 
              : 'iPhone 16',
          }))
        }));
        
        setSessions(dynamicSessions);
        setError(null);
      } catch (err) {
        setError('Failed to fetch session data');
        console.error('Error fetching sessions:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  const addNewUser = (sessionId, gender, name, city) => {
    const newUser = generateUserData(gender, name, city);
    setSessions(prevSessions => 
      prevSessions.map(session => 
        session.id === sessionId 
          ? { ...session, users: [...session.users, newUser] }
          : session
      )
    );
  };

  const updateUser = (sessionId, userId, updates) => {
    setSessions(prevSessions => 
      prevSessions.map(session => 
        session.id === sessionId 
          ? { 
              ...session, 
              users: session.users.map(user => 
                user.id === userId ? { ...user, ...updates } : user
              )
            }
          : session
      )
    );
  };

  return {
    sessions,
    loading,
    error,
    addNewUser,
    updateUser
  };
};
