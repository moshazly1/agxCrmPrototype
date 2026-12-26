import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين');
      return;
    }
    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-agx-darkest text-agx-silver flex items-center justify-center p-4 font-['Cairo'] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-agx-blue/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-agx-bright/5 rounded-full blur-3xl"></div>

      <div className="bg-agx-card/80 backdrop-blur-md border border-agx-border rounded-3xl p-10 w-full max-w-md relative z-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-4xl font-black text-white tracking-wider flex items-center justify-center gap-2">
            <span className="text-agx-bright">&lt;/&gt;</span> AGX CRM
          </div>
          <p className="text-xs text-agx-silver mt-2 tracking-[0.2em]">ALGORIONIX REAL ESTATE</p>
        </div>

        <h1 className="text-2xl font-bold text-white text-center mb-1">إنشاء حساب جديد</h1>
        <p className="text-sm text-agx-silver/70 text-center mb-8">انضم إلى منصة Algorionix CRM</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-agx-silver mb-1.5">الاسم الكامل</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="الاسم" className="w-full bg-agx-darkest border border-agx-border rounded-xl px-4 py-3 text-sm text-white placeholder-agx-silver/40 focus:outline-none focus:border-agx-bright transition" />
          </div>
          <div>
            <label className="block text-xs font-medium text-agx-silver mb-1.5">البريد الإلكتروني</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="email@company.com" className="w-full bg-agx-darkest border border-agx-border rounded-xl px-4 py-3 text-sm text-white placeholder-agx-silver/40 focus:outline-none focus:border-agx-bright transition" />
          </div>
          <div>
            <label className="block text-xs font-medium text-agx-silver mb-1.5">كلمة المرور</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" className="w-full bg-agx-darkest border border-agx-border rounded-xl px-4 py-3 text-sm text-white placeholder-agx-silver/40 focus:outline-none focus:border-agx-bright transition" />
          </div>
          <div>
            <label className="block text-xs font-medium text-agx-silver mb-1.5">تأكيد كلمة المرور</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required placeholder="••••••••" className="w-full bg-agx-darkest border border-agx-border rounded-xl px-4 py-3 text-sm text-white placeholder-agx-silver/40 focus:outline-none focus:border-agx-bright transition" />
          </div>

          {error && <div className="text-rose-400 text-xs bg-rose-500/10 border border-rose-500/30 rounded-lg p-3">{error}</div>}

          <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-gradient-to-r from-agx-blue to-agx-bright text-white font-bold shadow-lg shadow-agx-blue/30 hover:shadow-agx-blue/50 hover:scale-[1.01] transition-all disabled:opacity-50">
            {loading ? 'جاري إنشاء الحساب...' : 'إنشاء الحساب'}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-agx-silver/60">
          لديك حساب بالفعل؟ <a href="/" className="text-agx-bright hover:underline">تسجيل الدخول</a>
        </div>
      </div>
    </div>
  );
};

export default Register;
