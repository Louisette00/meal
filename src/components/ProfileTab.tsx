import { useState, FormEvent } from 'react';

export default function ProfileTab() {
  const [allergies, setAllergies] = useState<string[]>(['우유', '달걀']);
  const [newAllergy, setNewAllergy] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [notifEnabled, setNotifEnabled] = useState<boolean>(true);
  
  const handleRemoveAllergy = (allergy: string) => {
    setAllergies(allergies.filter(a => a !== allergy));
  };

  const handleAddAllergySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (newAllergy.trim() && !allergies.includes(newAllergy.trim())) {
      setAllergies([...allergies, newAllergy.trim()]);
      setNewAllergy('');
      setShowAddForm(false);
    }
  };

  return (
    <div className="space-y-6 pb-28 animate-in fade-in duration-500">
      {/* Profile Card */}
      <section className="bg-gradient-to-br from-white to-[#dde8b2] p-8 rounded-lg shadow-sm border border-secondary-fixed/20 flex items-center justify-between group relative overflow-hidden">
        <div className="flex items-center gap-6 relative z-10 select-none">
          <div className="relative">
            <img 
              className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCmRNcqHU9kfVSVAmwUPVj5EDA7qZuWe-wTKoXUUn2G4Ulek3EW5wpmDDznXtAK2CTHCyV_-h4tomlOc0FyreGEXJsq_U8g5tF-AEQyVaA170ACFx1Ee9YLSyxgnUB1ex8g7sZfCv3ZYFis5oAyHvRd58BLSZ_g1AflsxwB7xuz441T6mRZdQWZCfa3bG2yhi6bjssfhCBVyF4ukPGblYJWiCiAnUXs-SgJN2-KWWXq1b8eAM-rxL1zj7HGJmDajS2F4xsf_dscbd8" 
              alt="Student Portrait"
            />
            <div className="absolute bottom-0 right-0 bg-primary text-on-primary p-1.5 rounded-full shadow-md border-2 border-white cursor-pointer active:scale-90 transition-all flex items-center justify-center">
              <span className="material-symbols-outlined !text-[14px]">edit</span>
            </div>
          </div>
          <div>
            <h2 className="text-headline-lg-mobile font-gmarket font-bold text-primary">김학생</h2>
            <p className="font-body-md text-body-md text-on-surface-variant font-medium">2학년 3반 15번</p>
          </div>
        </div>
        
        <button 
          type="button"
          className="p-2.5 rounded-full bg-white/60 hover:bg-white transition-colors relative z-10 shadow-sm flex items-center justify-center active:scale-90"
        >
          <span className="material-symbols-outlined text-primary text-[22px]">chevron_right</span>
        </button>

        {/* Decorative elements */}
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none"></div>
      </section>

      {/* Settings Grid Container */}
      <div className="space-y-4">
        {/* Allergy Section */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-secondary-fixed/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 select-none">
              <span className="material-symbols-outlined text-error text-[24px]">warning</span>
              <h3 className="text-headline-sm font-semibold text-on-surface">알레르기 경고 알림</h3>
            </div>
            <span className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-label-sm font-bold select-none text-xs">
              {allergies.length > 0 ? '설정됨' : '설정 없음'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            {allergies.map((allergy) => (
              <div 
                key={allergy} 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container rounded-full text-on-surface-variant font-label-md text-label-md text-sm select-none"
              >
                <span>{allergy}</span>
                <button 
                  type="button" 
                  onClick={() => handleRemoveAllergy(allergy)}
                  className="material-symbols-outlined !text-[14px] hover:text-error transition-all cursor-pointer flex items-center justify-center p-0.5 rounded-full"
                >
                  close
                </button>
              </div>
            ))}

            {showAddForm ? (
              <form onSubmit={handleAddAllergySubmit} className="flex items-center gap-1.5 border border-outline rounded-full pl-3 pr-1 py-1">
                <input 
                  type="text" 
                  value={newAllergy} 
                  onChange={(e) => setNewAllergy(e.target.value)} 
                  placeholder="알레르기명" 
                  className="bg-transparent border-none text-xs outline-none w-20 p-0 text-on-surface-variant font-medium select-text"
                  autoFocus 
                />
                <button 
                  type="submit" 
                  className="material-symbols-outlined !text-[16px] bg-primary text-on-primary rounded-full p-1 cursor-pointer flex items-center justify-center"
                >
                  check
                </button>
              </form>
            ) : (
              <button 
                type="button"
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-1 px-3 py-1.5 border border-dashed border-outline-variant rounded-full text-outline font-label-md text-label-md text-sm hover:bg-surface-variant/20 transition-colors cursor-pointer select-none"
              >
                <span className="material-symbols-outlined !text-[14px]">add</span>
                추가
              </button>
            )}
          </div>
        </div>

        {/* Toggle & Navigation Controls */}
        <div className="bg-white rounded-lg shadow-sm border border-secondary-fixed/20 divide-y divide-surface-container overflow-hidden">
          {/* Default Daily Alarm Switch */}
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4 select-none">
              <div className="p-3 bg-secondary-fixed rounded-xl text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">notifications_active</span>
              </div>
              <div>
                <p className="text-headline-sm font-semibold text-on-surface text-base">일일 식단 알림</p>
                <p className="text-[12px] text-on-surface-variant font-medium mt-0.5">매일 아침 7시 30분 전송</p>
              </div>
            </div>

            {/* Custom iOS Toggle */}
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={notifEnabled} 
                onChange={(e) => setNotifEnabled(e.target.checked)} 
                className="sr-only peer"
              />
              <div className={`w-11 h-6 rounded-full transition-colors relative ${notifEnabled ? 'bg-primary' : 'bg-outline-variant'}`}>
                <div className={`absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-5 w-5 transition-transform duration-200 ${notifEnabled ? 'translate-x-5' : 'translate-x-0'}`}></div>
              </div>
            </label>
          </div>

          {/* Customer Center Button */}
          <button 
            type="button" 
            className="w-full p-6 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-surface-container rounded-xl text-on-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">support_agent</span>
              </div>
              <span className="text-headline-sm font-semibold text-on-surface text-base">고객센터</span>
            </div>
            <span className="material-symbols-outlined text-outline text-[18px]">arrow_forward_ios</span>
          </button>

          {/* Terms Button */}
          <button 
            type="button" 
            className="w-full p-6 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-surface-container rounded-xl text-on-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">description</span>
              </div>
              <span className="text-headline-sm font-semibold text-on-surface text-base">이용약관</span>
            </div>
            <span className="material-symbols-outlined text-outline text-[18px]">arrow_forward_ios</span>
          </button>

          {/* Logout Button */}
          <button 
            type="button" 
            onClick={() => alert('로그아웃 되었습니다.')}
            className="w-full p-6 flex items-center justify-between hover:bg-error-container/10 transition-colors text-left cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-error-container rounded-xl text-error flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  logout
                </span>
              </div>
              <span className="text-headline-sm font-semibold text-error text-base">로그아웃</span>
            </div>
            <span className="material-symbols-outlined text-error/50 text-[18px] group-hover:translate-x-0.5 transition-transform">
              arrow_forward_ios
            </span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center space-y-1.5 border-t border-surface-container-high mt-12 select-none">
        <p className="font-label-md text-label-md text-on-surface-variant font-medium text-sm">
          © 2024 씨마스고등학교 급식.
        </p>
        <p className="font-label-sm text-label-sm text-outline text-xs">
          건강하고 맛있는 학교 식단을 지원합니다.
        </p>
      </footer>
    </div>
  );
}
