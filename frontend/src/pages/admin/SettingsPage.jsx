import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { db } from '../../config/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const SettingsPage = () => {
  const [settings, setSettings] = useState({ siteName: 'Kaushal School Furniture', email: 'info@kaushalschoolfurniture.com', phone: '+91-8307477229', address: 'Shergarh Rd, Gali Number # 01/02, Kaithal, Haryana -136027', whatsapp: '+91-8307477229', facebook: '', instagram: '', linkedin: '', youtube: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'general');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) setSettings(docSnap.data());
        setLoading(false);
      } catch (error) {
        console.error('Error:', error);
        setLoading(false);
      }
    };
    
    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'general'), settings);
      alert('Settings saved!');
      setSaving(false);
    } catch (error) {
      console.error('Error:', error);
      alert('Error saving');
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="spinner"></div></div>;

  return (
    <div className="p-4 md:p-0">
      <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Settings</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="card p-4 md:p-6 mb-4 md:mb-6">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">General Information</h2>
          <div className="space-y-3 md:space-y-4">
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">Site Name</label>
              <input type="text" value={settings.siteName} onChange={(e) => setSettings({...settings, siteName: e.target.value})} className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">Email</label>
              <input type="email" value={settings.email} onChange={(e) => setSettings({...settings, email: e.target.value})} className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">Phone</label>
              <input type="text" value={settings.phone} onChange={(e) => setSettings({...settings, phone: e.target.value})} className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">WhatsApp</label>
              <input type="text" value={settings.whatsapp} onChange={(e) => setSettings({...settings, whatsapp: e.target.value})} className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">Address</label>
              <textarea rows="3" value={settings.address} onChange={(e) => setSettings({...settings, address: e.target.value})} className="input-field text-sm" />
            </div>
          </div>
        </div>
        <div className="card p-4 md:p-6 mb-4 md:mb-6">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Social Media</h2>
          <div className="space-y-3 md:space-y-4">
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">Facebook</label>
              <input type="url" value={settings.facebook} onChange={(e) => setSettings({...settings, facebook: e.target.value})} className="input-field text-sm" placeholder="https://facebook.com/..." />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">Instagram</label>
              <input type="url" value={settings.instagram} onChange={(e) => setSettings({...settings, instagram: e.target.value})} className="input-field text-sm" placeholder="https://instagram.com/..." />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">LinkedIn</label>
              <input type="url" value={settings.linkedin} onChange={(e) => setSettings({...settings, linkedin: e.target.value})} className="input-field text-sm" placeholder="https://linkedin.com/..." />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium mb-2">YouTube</label>
              <input type="url" value={settings.youtube} onChange={(e) => setSettings({...settings, youtube: e.target.value})} className="input-field text-sm" placeholder="https://youtube.com/..." />
            </div>
          </div>
        </div>
        <button type="submit" disabled={saving} className="btn-primary flex items-center justify-center gap-2 w-full md:w-auto text-sm md:text-base">
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
};

export default SettingsPage;
