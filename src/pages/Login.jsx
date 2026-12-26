import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (email === 'admin@alfath.com' && password === 'admin123') {
      setTimeout(() => {
        setLoading(false);
        navigate('/dashboard');
      }, 800);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-agx-darkest text-agx-silver flex items-center justify-center p-4 font-['Cairo'] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-agx-blue/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-agx-bright/5 rounded-full blur-3xl"></div>

      <div className="bg-agx-card/80 backdrop-blur-md border border-agx-border rounded-3xl p-10 w-full max-w-md relative z-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-4xl font-black text-white tracking-wider flex items-center justify-center gap-2">
            <span className="text-agx-bright">&lt;/&gt;</span> AGX CRM
          </div>
          <p className="text-xs text-agx-silver mt-2 tracking-[0.2em]">ALGORIONIX REAL ESTATE</p>
        </div>

        <h1 className="text-2xl font-bold text-white text-center mb-1">تسجيل الدخول</h1>
        <p className="text-sm text-agx-silver/70 text-center mb-8">مرحباً بعودتك، أدخل بياناتك للمتابعة</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-agx-silver mb-1.5">البريد الإلكتروني</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@alfath.com"
              className="w-full bg-agx-darkest border border-agx-border rounded-xl px-4 py-3 text-sm text-white placeholder-agx-silver/40 focus:outline-none focus:border-agx-bright transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-agx-silver mb-1.5">كلمة المرور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full bg-agx-darkest border border-agx-border rounded-xl px-4 py-3 text-sm text-white placeholder-agx-silver/40 focus:outline-none focus:border-agx-bright transition"
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-agx-silver cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-agx-border bg-agx-card text-agx-bright" />
              تذكرني
            </label>
            <a href="#" className="text-agx-bright hover:underline">نسيت كلمة المرور؟</a>
          </div>

          {error && <div className="text-rose-400 text-xs bg-rose-500/10 border border-rose-500/30 rounded-lg p-3">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-agx-blue to-agx-bright text-white font-bold shadow-lg shadow-agx-blue/30 hover:shadow-agx-blue/50 hover:scale-[1.01] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-agx-silver/60">
          لا تملك حساباً؟ <a href="/register" className="text-agx-bright hover:underline">أنشئ حساباً جديداً</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
