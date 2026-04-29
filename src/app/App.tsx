import { useState } from 'react';
import { Toaster } from 'sonner';
import { SplashScreen } from './components/SplashScreen';
import { HomeScreen } from './components/HomeScreen';
import { AllSpacesScreen } from './components/AllSpacesScreen';
import { SpaceDetailScreen } from './components/SpaceDetailScreen';
import { ActivityFilterModal } from './components/ActivityFilterModal';
import { ScheduleScreen } from './components/ScheduleScreen';
import { AlertsScreen } from './components/AlertsScreen';
import { BottomNav } from './components/BottomNav';

export type Screen = 'splash' | 'home' | 'all-spaces' | 'space-detail' | 'schedule' | 'alerts';
export type SpaceType = 'pool-tables' | 'table-tennis' | 'squash-courts' | 'multipurpose-courts';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [selectedSpace, setSelectedSpace] = useState<SpaceType | null>(null);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [activeNavTab, setActiveNavTab] = useState<'home' | 'spaces' | 'schedule' | 'alerts'>('home');

  const handleGetStarted = () => {
    setCurrentScreen('home');
  };

  const handleSpaceClick = (space: SpaceType) => {
    setSelectedSpace(space);
    setCurrentScreen('space-detail');
    setActiveNavTab('spaces');
  };

  const handleBack = () => {
    if (currentScreen === 'space-detail') {
      setCurrentScreen('home');
      setActiveNavTab('home');
      setSelectedSpace(null);
    } else if (currentScreen === 'all-spaces') {
      setCurrentScreen('home');
      setActiveNavTab('home');
      setActiveFilter(null);
    } else if (currentScreen === 'schedule') {
      if (selectedSpace) {
        setCurrentScreen('space-detail');
      } else {
        setCurrentScreen('home');
        setActiveNavTab('home');
      }
    } else if (currentScreen === 'alerts') {
      setCurrentScreen('home');
      setActiveNavTab('home');
    }
  };

  const handleNavChange = (tab: 'home' | 'spaces' | 'schedule' | 'alerts') => {
    if (tab === activeNavTab && currentScreen !== 'space-detail') return; // Don't re-navigate if already on that tab

    setActiveNavTab(tab);
    if (tab === 'home') {
      setCurrentScreen('home');
      setSelectedSpace(null);
      setActiveFilter(null);
    } else if (tab === 'spaces') {
      setCurrentScreen('all-spaces');
    } else if (tab === 'schedule') {
      setCurrentScreen('schedule');
      // Set to null to show all schedules
      setSelectedSpace(null);
    } else if (tab === 'alerts') {
      setCurrentScreen('alerts');
    }
  };

  const handleFilterApply = (activity: string) => {
    setActiveFilter(activity);
    setShowFilterModal(false);
    // Navigate to all-spaces to show filtered results
    if (activity) {
      setCurrentScreen('all-spaces');
    }
  };

  const showBottomNav = currentScreen !== 'splash';

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="relative w-full max-w-[375px] h-[812px] bg-[#2d2d2d] rounded-[50px] shadow-2xl overflow-hidden border-8 border-[#1a1a1a]">
        <Toaster position="top-center" theme="dark" richColors toastOptions={{ style: { marginTop: '60px' } }} />
        {/* Status Bar */}
        {currentScreen !== 'splash' && (
          <div className="absolute top-0 left-0 right-0 h-11 bg-[#2d2d2d] z-50 flex items-center justify-between px-6 text-white text-sm">
            <span>9:41</span>
            <div className="flex gap-1.5">
              <div className="w-4 h-3 border border-white rounded-sm" />
              <div className="w-4 h-3 border border-white rounded-sm" />
              <div className="w-4 h-3 border border-white rounded-sm" />
            </div>
          </div>
        )}

        {/* Screen Content */}
        <div className={`h-full ${currentScreen !== 'splash' ? 'pt-11 pb-20' : ''}`}>
          {currentScreen === 'splash' && <SplashScreen onGetStarted={handleGetStarted} />}
          {currentScreen === 'home' && (
            <HomeScreen
              onSpaceClick={handleSpaceClick}
              onViewAllSpaces={() => setCurrentScreen('all-spaces')}
              onFilterClick={() => setShowFilterModal(true)}
              activeFilter={activeFilter}
              onClearFilter={() => setActiveFilter(null)}
            />
          )}
          {currentScreen === 'all-spaces' && (
            <AllSpacesScreen
              onBack={handleBack}
              onSpaceClick={handleSpaceClick}
              onFilterClick={() => setShowFilterModal(true)}
              activeFilter={activeFilter}
              onClearFilter={() => setActiveFilter(null)}
            />
          )}
          {currentScreen === 'space-detail' && selectedSpace && (
            <SpaceDetailScreen
              space={selectedSpace}
              onBack={handleBack}
              onScheduleClick={() => setCurrentScreen('schedule')}
              onAlertClick={() => setCurrentScreen('alerts')}
            />
          )}
          {currentScreen === 'schedule' && (
            <ScheduleScreen
              onBack={handleBack}
              space={selectedSpace}
            />
          )}
          {currentScreen === 'alerts' && (
            <AlertsScreen
              onBack={handleBack}
              onSave={() => {
                handleBack();
              }}
            />
          )}
        </div>

        {/* Bottom Navigation */}
        {showBottomNav && (
          <BottomNav
            activeTab={activeNavTab}
            onTabChange={handleNavChange}
          />
        )}

        {/* Filter Modal */}
        {showFilterModal && (
          <ActivityFilterModal
            onClose={() => setShowFilterModal(false)}
            onApply={handleFilterApply}
            currentFilter={activeFilter}
          />
        )}
        </div>
    </div>
  );
}
