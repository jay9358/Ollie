
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import UserPersonaCard from './components/UserPersonaCard';
import MobilePreview from './components/MobilePreview';
import AttributeSection from './components/AttributeSection';
import SessionInfo from './components/SessionInfo';
import BackendTest from './components/BackendTest';
import { useSessionData } from './hooks/useSessionData';

const App = () => {
  const { sessions, loading, error } = useSessionData();
  const [activeSession, setActiveSession] = useState(0);
  const [activePersonaId, setActivePersonaId] = useState(null);

  // Set initial activePersonaId when sessions load
  useEffect(() => {
    if (sessions.length > 0 && !activePersonaId) {
      setActivePersonaId(sessions[0].users[0].id);
    }
  }, [sessions, activePersonaId]);

  // Wait for data to load
  if (loading) {
    return (
      <div className="bg-[#F9FAFB] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Loading session data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#F9FAFB] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const currentSession = sessions[activeSession];
  const activePersona = currentSession?.users.find(user => user.id === activePersonaId) || currentSession?.users[0];
  
  // Map active persona to a static image in public/assests
  const personaIndex = currentSession?.users.findIndex(u => u.id === activePersonaId) ?? 0;
  const personaImage = `/assests/persona${(personaIndex % 3) + 1}.png`;

  return (
    <div className="bg-[#F9FAFB] min-h-screen text-gray-900 font-sans">
      <Header />
      <main className="max-w-screen-2xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6 p-6">
        {/* Left Panel */}
        <div className="xl:col-span-3">
          <h2 className="text-base font-medium mb-4 text-gray-600">Select User Persona</h2>
          <div className="space-y-4">
            {currentSession.users.map(persona => (
              <UserPersonaCard 
                key={persona.id} 
                user={persona} 
                isActive={persona.id === activePersonaId}
                onClick={() => setActivePersonaId(persona.id)} 
              />
            ))}
          </div>
        </div>

        {/* Center Panel */}
        <div className="xl:col-span-5 flex flex-col">
            <div className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-full py-2 px-3 mb-6 shadow-sm">
                <span className="pl-4 text-sm text-gray-700">We've studied what makes you, you—now here's what you'll love</span>
                <div className="flex gap-2">
                  {sessions.map((session, index) => (
                    <button
                      key={session.id}
                      onClick={() => {
                        setActiveSession(index);
                        setActivePersonaId(session.users[0].id);
                      }}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                        activeSession === index
                          ? 'bg-black text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Session {session.session}
                    </button>
                  ))}
                </div>
            </div>
            <div className="flex-1 min-h-0 pt-2 pr-20 pb-20 pl-20">

              <MobilePreview 
                products={currentSession.products} 
                layout={currentSession.layout}
                activeUser={activePersona}
                personaImage={personaImage}
              />
            </div>
        </div>

        {/* Right Panel */}
        <div className="xl:col-span-4 space-y-6">
          <BackendTest />
          <SessionInfo 
            session={currentSession} 
            activeUserCount={currentSession.users.length} 
          />
          <AttributeSection 
            title="Products Attributes" 
            subtitle="Tags created based on your experience" 
            attributes={currentSession.productAttributes} 
          />
          <AttributeSection 
            title="User Attributes" 
            subtitle="Tags created based on your experience" 
            attributes={currentSession.userAttributes} 
          />
        </div>
      </main>
    </div>
  );
};

export default App;
