import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { AuthIllustrationPanel } from '@/Components/auth/AuthIllustrationPanel';
import { Toaster } from '@/Components/ui/sonner';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        nim: '',
        prodi: 'S1 Sistem Informasi',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('register.store'));
    };

    return (
        <>
            <Head title="Daftar Akun" />
            <div className="min-h-screen bg-white text-[#191834] font-sans antialiased flex items-stretch">
                <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-screen p-4 sm:p-6 lg:p-8 gap-6 lg:gap-8">
                    <section className="flex flex-col justify-between items-center py-6 sm:py-10 px-4 sm:px-8">
                        <div className="w-full max-w-[400px] my-auto">
                            <div className="text-center mb-7">
                                <h1 className="text-3xl sm:text-[34px] font-extrabold text-[#191834] tracking-tight leading-tight">
                                    Buat Akun Baru
                                </h1>
                                <p className="text-xs sm:text-[13px] text-[#6E7287] mt-2 leading-relaxed max-w-[330px] mx-auto">
                                    Mulai kelola progres skripsimu secara rapi dan terukur bersama{' '}
                                    <strong className="font-bold text-[#191834]">ThesisFlow</strong>.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-3">
                                <div>
                                    <input
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Nama Lengkap Mahasiswa"
                                        className="w-full h-11 px-5 text-xs sm:text-sm rounded-full border border-[#CBD0E4] bg-white text-[#191834] placeholder:text-[#8E92A4] outline-none focus:border-[#6C6CE5]"
                                    />
                                    {errors.name && (
                                        <p className="text-[11px] text-[#D14357] px-3 mt-1">{errors.name}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-2.5">
                                    <div>
                                        <input
                                            type="text"
                                            value={data.nim}
                                            onChange={(e) => setData('nim', e.target.value)}
                                            placeholder="NIM"
                                            className="w-full h-11 px-4 text-xs sm:text-sm rounded-full border border-[#CBD0E4] bg-white text-[#191834] placeholder:text-[#8E92A4] outline-none focus:border-[#6C6CE5]"
                                        />
                                        {errors.nim && (
                                            <p className="text-[11px] text-[#D14357] px-3 mt-1">{errors.nim}</p>
                                        )}
                                    </div>
                                    <div>
                                        <input
                                            type="text"
                                            value={data.prodi}
                                            onChange={(e) => setData('prodi', e.target.value)}
                                            placeholder="Program Studi"
                                            className="w-full h-11 px-4 text-xs sm:text-sm rounded-full border border-[#CBD0E4] bg-white text-[#191834] placeholder:text-[#8E92A4] outline-none focus:border-[#6C6CE5]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <input
                                        type="email"
                                        required
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="Email Kampus"
                                        className="w-full h-11 px-5 text-xs sm:text-sm rounded-full border border-[#CBD0E4] bg-white text-[#191834] placeholder:text-[#8E92A4] outline-none focus:border-[#6C6CE5]"
                                    />
                                    {errors.email && (
                                        <p className="text-[11px] text-[#D14357] px-3 mt-1">{errors.email}</p>
                                    )}
                                </div>

                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Password"
                                        className="w-full h-11 pl-5 pr-11 text-xs sm:text-sm rounded-full border border-[#CBD0E4] bg-white text-[#191834] placeholder:text-[#8E92A4] outline-none focus:border-[#6C6CE5]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6E7287] hover:text-[#191834] cursor-pointer"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                    {errors.password && (
                                        <p className="text-[11px] text-[#D14357] px-3 mt-1">{errors.password}</p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        placeholder="Konfirmasi Password"
                                        className="w-full h-11 px-5 text-xs sm:text-sm rounded-full border border-[#CBD0E4] bg-white text-[#191834] placeholder:text-[#8E92A4] outline-none focus:border-[#6C6CE5]"
                                    />
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full h-12 rounded-full text-xs sm:text-sm font-bold bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white disabled:opacity-60 transition-colors cursor-pointer"
                                    >
                                        {processing ? 'Mendaftarkan...' : 'Daftar Sekarang'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        <p className="text-xs text-[#6E7287] mt-8 text-center">
                            Sudah punya akun?{' '}
                            <Link
                                href={route('login')}
                                className="font-bold text-[#6C6CE5] hover:text-[#5B5BD6]"
                            >
                                Login di sini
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
