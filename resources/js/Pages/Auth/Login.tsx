import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { AuthIllustrationPanel } from '@/Components/auth/AuthIllustrationPanel';
import { Toaster } from '@/Components/ui/sonner';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('login.store'));
    };

    const handleFillDemoAccount = () => {
        setData({
            email: 'budi@thesisflow.test',
            password: 'password',
            remember: true,
        });
        toast.success('Akun demo Budi Santoso terisi. Klik tombol Login!');
    };

    return (
        <>
            <Head title="Masuk" />
            <div className="min-h-screen bg-white text-[#191834] font-sans antialiased flex items-stretch">
                <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-screen p-4 sm:p-6 lg:p-8 gap-6 lg:gap-8">
                    {/* LEFT COLUMN: CLEAN SPLIT-SCREEN AUTH FORM */}
                    <section className="flex flex-col justify-between items-center py-6 sm:py-10 px-4 sm:px-8">
                        <div className="w-full max-w-[390px] my-auto">
                            <div className="text-center mb-8">
                                <h1 className="text-3xl sm:text-[36px] font-extrabold text-[#191834] tracking-tight leading-tight">
                                    Welcome back!
                                </h1>
                                <p className="text-xs sm:text-[13px] text-[#6E7287] mt-2.5 leading-relaxed max-w-[320px] mx-auto">
                                    Sederhanakan alur penulisan skripsimu dan pantau revisi lebih rapi bersama{' '}
                                    <strong className="font-bold text-[#191834]">ThesisFlow</strong>.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-3.5">
                                <div>
                                    <input
                                        type="text"
                                        required
                                        autoFocus
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="NIM atau Email Kampus"
                                        autoComplete="username"
                                        className="w-full h-12 px-5 text-xs sm:text-sm rounded-full border border-[#CBD0E4] bg-white text-[#191834] placeholder:text-[#8E92A4] outline-none focus:border-[#6C6CE5] transition-colors"
                                    />
                                </div>

                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Password"
                                        autoComplete="current-password"
                                        className="w-full h-12 pl-5 pr-12 text-xs sm:text-sm rounded-full border border-[#CBD0E4] bg-white text-[#191834] placeholder:text-[#8E92A4] outline-none focus:border-[#6C6CE5] transition-colors"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6E7287] hover:text-[#191834] transition-colors cursor-pointer"
                                        aria-label="Tampilkan kata sandi"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="w-4 h-4" />
                                        ) : (
                                            <Eye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>

                                {(errors.email || errors.password) && (
                                    <p className="text-xs font-semibold text-[#D14357] bg-[#FDE8E8] border border-[#FACDD3] rounded-2xl px-4 py-2.5 text-center">
                                        {errors.email || errors.password}
                                    </p>
                                )}

                                <div className="flex items-center justify-between px-1 pt-0.5 text-[11px] font-bold">
                                    <button
                                        type="button"
                                        onClick={handleFillDemoAccount}
                                        className="text-[#6C6CE5] hover:text-[#5B5BD6] transition-colors cursor-pointer"
                                    >
                                        Pakai akun demo
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            toast.info('Hubungi admin prodi atau gunakan akun demo: budi@thesisflow.test')
                                        }
                                        className="text-[#191834] hover:text-[#6C6CE5] transition-colors cursor-pointer"
                                    >
                                        Lupa Password?
                                    </button>
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full h-12 rounded-full text-xs sm:text-sm font-bold bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white disabled:opacity-60 transition-colors cursor-pointer"
                                    >
                                        {processing ? 'Memproses...' : 'Login'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        <p className="text-xs text-[#6E7287] mt-8 text-center">
                            Belum punya akun?{' '}
                            <Link
                                href={route('register')}
                                className="font-bold text-[#6C6CE5] hover:text-[#5B5BD6]"
                            >
                                Daftar sekarang
                            </Link>
                        </p>
                    </section>

                    <AuthIllustrationPanel />
                </div>
            </div>
            <Toaster />
        </>
    );
}
