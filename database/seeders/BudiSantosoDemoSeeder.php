<?php

namespace Database\Seeders;

use App\Models\BimbinganItem;
use App\Models\BimbinganSession;
use App\Models\Chapter;
use App\Models\DefenseSlide;
use App\Models\KanbanTask;
use App\Models\Milestone;
use App\Models\Paragraph;
use App\Models\ParagraphHistory;
use App\Models\QaCard;
use App\Models\RedThread;
use App\Models\Reference;
use App\Models\Reminder;
use App\Models\ThesisProject;
use App\Models\User;
use App\Models\WordDocument;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class BudiSantosoDemoSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::updateOrCreate(
            ['email' => 'budi@thesisflow.test'],
            [
                'name' => 'Budi Santoso',
                'nim' => '225150401111024',
                'prodi' => 'S1 Sistem Informasi',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // Bersihkan proyek lama jika seeder dijalankan ulang tanpa migrate:fresh
        $user->thesisProjects()->delete();

        $project = ThesisProject::create([
            'user_id' => $user->id,
            'title' => 'Rancang Bangun Sistem Operational CRM Berbasis Web dengan Metode Rank Order Centroid (ROC) dan Simple Additive Weighting (SAW) untuk Prioritas Penanganan Keluhan Pelanggan',
            'dosbing_1' => 'Dr. Eng. Hendra Wijaya, S.Kom., M.T.',
            'dosbing_2' => 'Siti Aminah, S.SI., M.Kom.',
            'target_event' => 'Seminar Proposal (Sempro)',
            'target_date' => '2026-12-19',
            'gdocs_url' => 'https://docs.google.com/document/d/1BudiSantoso-Skripsi-CRM-ROC-SAW-2026',
            'share_token' => Str::random(32),
            'is_share_active' => true,
            'streak_days' => 14,
            'last_active_date' => '2026-12-07',
        ]);

        // 1. Chapters (Bobot total = 100)
        $chapters = [
            ['code' => 'Proposal', 'name' => 'Draf Proposal Lengkap', 'status' => 'ACC', 'weight' => 10, 'dosen_label' => 'Dosbing 1 & 2', 'sort_order' => 1],
            ['code' => 'Bab 1', 'name' => 'Pendahuluan & Latar Belakang', 'status' => 'Revisi', 'weight' => 20, 'dosen_label' => 'Dr. Hendra Wijaya', 'sort_order' => 2],
            ['code' => 'Bab 2', 'name' => 'Tinjauan Pustaka (CRM, ROC, SAW)', 'status' => 'Review Dosen', 'weight' => 20, 'dosen_label' => 'Siti Aminah, M.Kom.', 'sort_order' => 3],
            ['code' => 'Bab 3', 'name' => 'Metodologi Penelitian', 'status' => 'Drafting', 'weight' => 20, 'dosen_label' => 'Dr. Hendra Wijaya', 'sort_order' => 4],
            ['code' => 'Bab 4', 'name' => 'Hasil & Pembahasan Sistem', 'status' => 'Drafting', 'weight' => 20, 'dosen_label' => 'Siti Aminah, M.Kom.', 'sort_order' => 5],
            ['code' => 'Bab 5', 'name' => 'Kesimpulan & Saran', 'status' => 'Not Started', 'weight' => 10, 'dosen_label' => 'Dosbing 1 & 2', 'sort_order' => 6],
        ];

        foreach ($chapters as $chapterData) {
            Chapter::create([
                'thesis_project_id' => $project->id,
                ...$chapterData,
            ]);
        }

        // 2. Paragraphs + History
        $p1 = Paragraph::create([
            'thesis_project_id' => $project->id,
            'chapter_name' => 'Bab 1: Pendahuluan',
            'sub_chapter' => '1.1 Latar Belakang',
            'paragraph_number' => 1,
            'status' => 'ACC',
            'revision_source' => null,
            'revision_note' => '',
            'previous_text' => 'Perkembangan teknologi digital di layanan pelanggan menuntut perusahaan untuk merespons keluhan secara cepat. Operational Customer Relationship Management (CRM) hadir sebagai solusi yang mengintegrasikan proses front-office dalam mengelola interaksi pelanggan.',
            'original_text' => 'Perkembangan transformasi digital di sektor layanan pelanggan menuntut perusahaan untuk merespons setiap keluhan secara cepat, terukur, dan transparan. Operational Customer Relationship Management (CRM) hadir sebagai pendekatan strategis yang mengintegrasikan proses bisnis front-office dalam mengelola interaksi pelanggan secara terpusat.',
            'current_text' => 'Perkembangan transformasi digital di sektor layanan pelanggan menuntut perusahaan untuk merespons setiap keluhan secara cepat, terukur, dan transparan. Operational Customer Relationship Management (CRM) hadir sebagai pendekatan strategis yang mengintegrasikan proses bisnis front-office dalam mengelola interaksi pelanggan secara terpusat.',
            'suggested_draft' => null,
            'version' => 2,
        ]);

        ParagraphHistory::create([
            'paragraph_id' => $p1->id,
            'version' => 1,
            'old_text' => $p1->previous_text,
            'new_text' => $p1->current_text,
            'note' => 'Penguatan diksi akademik & penekanan integrasi front-office',
            'created_at' => Carbon::parse('2026-12-04 10:15:00'),
            'updated_at' => Carbon::parse('2026-12-04 10:15:00'),
        ]);

        $p2 = Paragraph::create([
            'thesis_project_id' => $project->id,
            'chapter_name' => 'Bab 1: Pendahuluan',
            'sub_chapter' => '1.1 Latar Belakang',
            'paragraph_number' => 2,
            'status' => 'Revisi',
            'revision_source' => 'Dosbing 1',
            'revision_note' => 'Sertakan data kuantitatif hasil observasi awal pada objek studi kasus (rata-rata tiket & persentase keterlambatan SLA) agar urgensi masalah tidak bersifat asumsi.',
            'previous_text' => null,
            'original_text' => 'Berdasarkan observasi pada PT Nusantara Digital Solusi, pengelolaan tiket keluhan pelanggan saat ini masih dilakukan secara konvensional menggunakan prinsip First-In First-Out (FIFO). Akibatnya, banyak keluhan pelanggan bernilai tinggi atau berdampak luas tertunda penanganannya karena tertutup oleh antrean keluhan ringan.',
            'current_text' => 'Berdasarkan hasil observasi awal dan log tiket periode Juli–Oktober 2026 pada PT Nusantara Digital Solusi (rata-rata 340 tiket/bulan), pengelolaan keluhan pelanggan masih dilakukan menggunakan mekanisme First-In First-Out (FIFO). Akibatnya, 38% keluhan berstatus kritis mengalami keterlambatan penyelesaian melampaui batas SLA 24 jam karena tertumpuk oleh antrean keluhan administratif ringan.',
            'suggested_draft' => 'Berdasarkan hasil observasi awal dan log tiket periode Juli–Oktober 2026 pada PT Nusantara Digital Solusi (rata-rata 340 tiket/bulan), pengelolaan keluhan masih menerapkan mekanisme First-In First-Out (FIFO). Kondisi ini menyebabkan 38% keluhan berstatus kritis mengalami keterlambatan penyelesaian melampaui batas Service Level Agreement (SLA) 24 jam karena tertumpuk oleh tiket administratif ringan.',
            'version' => 1,
        ]);

        $p3 = Paragraph::create([
            'thesis_project_id' => $project->id,
            'chapter_name' => 'Bab 1: Pendahuluan',
            'sub_chapter' => '1.1 Latar Belakang',
            'paragraph_number' => 3,
            'status' => 'Revisi',
            'revision_source' => 'Dosbing 2',
            'revision_note' => 'Perjelas alasan ilmiah mengapa mengombinasikan ROC untuk pembobotan dan SAW untuk perangkingan dibandingkan hanya menggunakan SAW murni.',
            'previous_text' => null,
            'original_text' => 'Untuk mengatasi permasalahan penentuan urutan prioritas tersebut, diperlukan sistem pendukung keputusan yang menggabungkan metode Rank Order Centroid (ROC) dan Simple Additive Weighting (SAW). Kombinasi kedua metode ini mampu menghasilkan peringkat keluhan pelanggan yang akurat sesuai kebutuhan operasional perusahaan.',
            'current_text' => 'Untuk mengatasi permasalahan penentuan urutan prioritas tersebut, diperlukan sistem pendukung keputusan yang menggabungkan metode Rank Order Centroid (ROC) dan Simple Additive Weighting (SAW). Kombinasi kedua metode ini mampu menghasilkan peringkat keluhan pelanggan yang akurat sesuai kebutuhan operasional perusahaan.',
            'suggested_draft' => 'Untuk mengatasi subjektivitas pembobotan pada metode Simple Additive Weighting (SAW) konvensional, penelitian ini mengintegrasikan metode Rank Order Centroid (ROC) dalam menentukan bobot kriteria secara matematis berdasarkan urutan tingkat kepentingan pemangku kepentingan. Sinergi ROC dan SAW menghasilkan perhitungan skor preferensi yang konsisten, objektif, dan cepat diterapkan dalam modul Operational CRM.',
            'version' => 1,
        ]);

        Paragraph::create([
            'thesis_project_id' => $project->id,
            'chapter_name' => 'Bab 1: Pendahuluan',
            'sub_chapter' => '1.1 Latar Belakang',
            'paragraph_number' => 4,
            'status' => 'ACC',
            'revision_source' => null,
            'revision_note' => '',
            'previous_text' => null,
            'original_text' => 'Oleh karena itu, penelitian ini berfokus pada rancang bangun sistem Operational CRM berbasis web yang mengimplementasikan algoritma ROC-SAW guna membantu tim customer service memprioritaskan penanganan keluhan pelanggan secara real-time dan terukur.',
            'current_text' => 'Oleh karena itu, penelitian ini berfokus pada rancang bangun sistem Operational CRM berbasis web yang mengimplementasikan algoritma ROC-SAW guna membantu tim customer service memprioritaskan penanganan keluhan pelanggan secara real-time dan terukur.',
            'suggested_draft' => null,
            'version' => 1,
        ]);

        Paragraph::create([
            'thesis_project_id' => $project->id,
            'chapter_name' => 'Bab 1: Pendahuluan',
            'sub_chapter' => '1.2 Rumusan Masalah',
            'paragraph_number' => 1,
            'status' => 'ACC',
            'revision_source' => null,
            'revision_note' => '',
            'previous_text' => null,
            'original_text' => 'Berdasarkan latar belakang di atas, rumusan masalah penelitian ini adalah: (1) Bagaimana merumuskan bobot kriteria prioritas keluhan secara objektif menggunakan metode ROC? (2) Bagaimana merancang dan membangun sistem Operational CRM berbasis web dengan metode SAW? (3) Bagaimana tingkat akurasi urutan prioritas dan kelayakan sistem bagi tim layanan pelanggan?',
            'current_text' => 'Berdasarkan latar belakang di atas, rumusan masalah penelitian ini adalah: (1) Bagaimana merumuskan bobot kriteria prioritas keluhan secara objektif menggunakan metode ROC? (2) Bagaimana merancang dan membangun sistem Operational CRM berbasis web dengan metode SAW? (3) Bagaimana tingkat akurasi urutan prioritas dan kelayakan sistem bagi tim layanan pelanggan?',
            'suggested_draft' => null,
            'version' => 1,
        ]);

        $p6 = Paragraph::create([
            'thesis_project_id' => $project->id,
            'chapter_name' => 'Bab 3: Metodologi Penelitian',
            'sub_chapter' => '3.2 Penentuan Kriteria Keluhan',
            'paragraph_number' => 1,
            'status' => 'Revisi',
            'revision_source' => 'Dosbing 1',
            'revision_note' => 'Lengkapi definisi operasional dan rubrik skala penilaian 1–5 untuk keempat kriteria keluhan (C1–C4).',
            'previous_text' => null,
            'original_text' => 'Penentuan prioritas keluhan menggunakan empat kriteria utama yaitu tingkat urgensi masalah (C1), dampak bisnis (C2), tier pelanggan (C3), dan durasi tunggu tiket (C4). Keempat kriteria ini diberi bobot menggunakan rumus Rank Order Centroid.',
            'current_text' => 'Penentuan prioritas keluhan menggunakan empat kriteria utama yaitu tingkat urgensi masalah (C1), dampak bisnis (C2), tier pelanggan (C3), dan durasi tunggu tiket (C4). Keempat kriteria ini diberi bobot menggunakan rumus Rank Order Centroid.',
            'suggested_draft' => 'Penentuan prioritas keluhan menggunakan empat kriteria bertipe benefit yang dinilai pada skala Likert 1–5 berdasarkan rubrik operasional: Tingkat Urgensi (C1, bobot ROC 0.5208), Dampak Bisnis (C2, bobot 0.2708), Tier Pelanggan (C3, bobot 0.1458), serta Durasi Tunggu Tiket (C4, bobot 0.0625).',
            'version' => 1,
        ]);

        // 3. Kanban Tasks
        $kanbanTasks = [
            ['title' => 'Revisi data log tiket & SLA 38% pada Bab 1 #P2', 'chapter' => 'Bab 1', 'priority' => 'High', 'column_status' => 'inprogress', 'due_date' => '2026-12-10', 'assignee' => 'Dosbing 1', 'position' => 1],
            ['title' => 'Lengkapi tabel rubrik skala Likert 1–5 (C1–C4)', 'chapter' => 'Bab 3', 'priority' => 'High', 'column_status' => 'todo', 'due_date' => '2026-12-12', 'assignee' => 'Dosbing 1', 'position' => 1],
            ['title' => 'Cek Plagiasi Turnitin Perpustakaan (< 20%)', 'chapter' => 'Administrasi', 'priority' => 'High', 'column_status' => 'todo', 'due_date' => '2026-12-15', 'assignee' => 'Mandiri', 'position' => 2],
            ['title' => 'Review sitasi jurnal 5 tahun terakhir Bab 2', 'chapter' => 'Bab 2', 'priority' => 'Medium', 'column_status' => 'review', 'due_date' => '2026-12-11', 'assignee' => 'Dosbing 2', 'position' => 1],
            ['title' => 'Susun 6 slide presentasi & speaker notes Sempro', 'chapter' => 'Presentasi', 'priority' => 'Medium', 'column_status' => 'inprogress', 'due_date' => '2026-12-16', 'assignee' => 'Mandiri', 'position' => 2],
            ['title' => 'Persetujuan judul & draf proposal awal', 'chapter' => 'Proposal', 'priority' => 'Low', 'column_status' => 'done', 'due_date' => '2026-12-04', 'assignee' => 'Dosbing 1', 'position' => 1],
        ];

        foreach ($kanbanTasks as $taskData) {
            KanbanTask::create([
                'thesis_project_id' => $project->id,
                ...$taskData,
            ]);
        }

        // 4. Reminders
        $reminders = [
            ['title' => 'Bimbingan Offline Dr. Hendra (Review Bab 1)', 'event_date' => '2026-12-09', 'event_time' => '09:30', 'category' => 'Bimbingan', 'dosen' => 'Dosbing 1', 'is_done' => false],
            ['title' => 'Cek Plagiasi Turnitin di Perpustakaan', 'event_date' => '2026-12-15', 'event_time' => '13:00', 'category' => 'Berkas', 'dosen' => 'Mandiri', 'is_done' => false],
            ['title' => 'Unggah Berkas & Daftar Sempro SIAKAD', 'event_date' => '2026-12-16', 'event_time' => '15:00', 'category' => 'Deadline', 'dosen' => 'Mandiri', 'is_done' => false],
            ['title' => 'Hari H Seminar Proposal Skripsi (Ruang F2)', 'event_date' => '2026-12-19', 'event_time' => '09:00', 'category' => 'Sidang', 'dosen' => 'Dosbing 1 & 2', 'is_done' => false],
        ];

        foreach ($reminders as $reminderData) {
            Reminder::create([
                'thesis_project_id' => $project->id,
                ...$reminderData,
            ]);
        }

        // 5. Word Document Sample
        WordDocument::create([
            'thesis_project_id' => $project->id,
            'file_name' => 'Proposal_Skripsi_BudiSantoso_CRM_ROC_SAW_v3.docx',
            'file_path' => null,
            'file_size_kb' => 428,
            'version_label' => 'v3.2 (Pra-Sempro)',
            'parsed_blocks' => [
                ['type' => 'heading', 'text' => 'PROPOSAL SKRIPSI'],
                ['type' => 'heading', 'text' => 'RANCANG BANGUN SISTEM OPERATIONAL CRM BERBASIS WEB DENGAN METODE RANK ORDER CENTROID (ROC) DAN SIMPLE ADDITIVE WEIGHTING (SAW) UNTUK PRIORITAS PENANGANAN KELUHAN PELANGGAN'],
                ['type' => 'paragraph', 'text' => 'Disusun oleh: Budi Santoso (NIM: 225150401111024) — Program Studi S1 Sistem Informasi. Dosen Pembimbing 1: Dr. Eng. Hendra Wijaya, S.Kom., M.T. | Dosen Pembimbing 2: Siti Aminah, S.SI., M.Kom.'],
                ['type' => 'heading', 'text' => 'BAB I PENDAHULUAN'],
                ['type' => 'heading', 'text' => '1.1 Latar Belakang'],
                ['type' => 'paragraph', 'text' => 'Perkembangan transformasi digital di sektor layanan pelanggan menuntut perusahaan untuk merespons setiap keluhan secara cepat, terukur, dan transparan. Operational Customer Relationship Management (CRM) hadir sebagai pendekatan strategis yang mengintegrasikan proses bisnis front-office dalam mengelola interaksi pelanggan secara terpusat.'],
                ['type' => 'paragraph', 'text' => 'Berdasarkan hasil observasi awal dan log tiket periode Juli–Oktober 2026 pada PT Nusantara Digital Solusi (rata-rata 340 tiket/bulan), pengelolaan keluhan masih menerapkan mekanisme First-In First-Out (FIFO). Kondisi ini menyebabkan 38% keluhan berstatus kritis mengalami keterlambatan penyelesaian melampaui batas Service Level Agreement (SLA) 24 jam.'],
                ['type' => 'heading', 'text' => '1.2 Rumusan Masalah'],
                ['type' => 'paragraph', 'text' => '1. Bagaimana merumuskan bobot kriteria prioritas keluhan secara objektif menggunakan metode Rank Order Centroid (ROC)? 2. Bagaimana merancang dan membangun sistem Operational CRM berbasis web dengan metode Simple Additive Weighting (SAW)? 3. Bagaimana tingkat akurasi kesesuaian urutan prioritas dan kelayakan sistem bagi tim layanan pelanggan?'],
                ['type' => 'heading', 'text' => 'BAB III METODOLOGI PENELITIAN'],
                ['type' => 'paragraph', 'text' => 'Penelitian ini menerapkan empat kriteria bertipe benefit pada skala Likert 1–5: Tingkat Urgensi Masalah (C1, bobot ROC 0.5208), Dampak Bisnis (C2, bobot 0.2708), Tier Pelanggan (C3, bobot 0.1458), dan Durasi Tunggu Tiket (C4, bobot 0.0625). Pengujian akurasi urutan menggunakan Spearman Rank Correlation dan kelayakan sistem diukur melalui User Acceptance Testing (UAT).'],
            ],
        ]);

        // 6. Bimbingan Sessions & Action Checklist Items
        $ses4 = BimbinganSession::create([
            'thesis_project_id' => $project->id,
            'title' => 'Sesi #4 — Review Bab 1 & Bobot ROC',
            'session_date' => '2026-12-05',
            'dosen' => 'Dosbing 1',
            'mode' => 'Offline • Ruang Dosen Gedung F',
            'notepad_content' => "[Edukasi] Penjelasan Dr. Hendra mengenai validasi data awal: latar belakang skripsi Sistem Informasi wajib melampirkan metrik nyata (jumlah tiket per bulan & persentase pelanggaran SLA) sebagai baseline.\n\n[Revisi] Bab 1 Paragraf 2: Tambahkan data log tiket periode Juli–Oktober 2026 (rata-rata 340 tiket/bulan) dan angka keterlambatan SLA 38%.\n[Revisi] Bab 3 Metodologi: Lengkapi rubrik skala penilaian 1–5 untuk keempat kriteria keluhan (C1–C4).",
        ]);

        $ses3 = BimbinganSession::create([
            'thesis_project_id' => $project->id,
            'title' => 'Sesi #3 — Penguatan Konsep Operational CRM',
            'session_date' => '2026-11-28',
            'dosen' => 'Dosbing 2',
            'mode' => 'Online • Google Meet',
            'notepad_content' => "[Edukasi] Materi dari Ibu Siti: bedakan ruang lingkup Operational CRM (front-office, ticketing, SLA real-time) dengan Analytical CRM (data mining / BI) agar tidak melebar saat ditanya penguji Sempro.\n\n[Revisi] Rapikan sitasi jurnal 5 tahun terakhir menggunakan format APA 7th.",
        ]);

        BimbinganSession::create([
            'thesis_project_id' => $project->id,
            'title' => 'Catatan Pribadi — Persiapan & Ide Sempro',
            'session_date' => '2026-12-07',
            'dosen' => 'Pribadi',
            'mode' => 'Catatan Mandiri',
            'notepad_content' => "[Ide Pribadi] Sebelum sidang Sempro 19 Des 2026, pastikan sudah cetak Kartu Kendali Bimbingan minimal 8x pertemuan.\n[Edukasi] Cek ulang rumus pembobotan ROC untuk 4 kriteria: C1=0.5208, C2=0.2708, C3=0.1458, C4=0.0625 (Total = 1.000).",
        ]);

        BimbinganItem::create([
            'bimbingan_session_id' => $ses4->id,
            'paragraph_id' => $p2->id,
            'text' => 'Tambahkan data kuantitatif log tiket keluhan & persentase keterlambatan SLA pada Bab 1 Latar Belakang.',
            'type' => 'Revisi Teknis',
            'target_label' => 'Bab 1 - Paragraf 2',
            'is_done' => false,
            'synced_to_qa' => false,
        ]);

        BimbinganItem::create([
            'bimbingan_session_id' => $ses4->id,
            'paragraph_id' => $p3->id,
            'text' => 'Perjelas justifikasi penggabungan ROC untuk pembobotan kriteria dengan SAW sebagai metode perangkingan.',
            'type' => 'Revisi Teknis',
            'target_label' => 'Bab 1 - Paragraf 3',
            'is_done' => false,
            'synced_to_qa' => false,
        ]);

        BimbinganItem::create([
            'bimbingan_session_id' => $ses4->id,
            'paragraph_id' => $p6->id,
            'text' => 'Jabarkan definisi skala 1–5 untuk keempat kriteria keluhan (C1–C4) pada Bab 3.',
            'type' => 'Revisi Teknis',
            'target_label' => 'Bab 3 - Metodologi',
            'is_done' => false,
            'synced_to_qa' => false,
        ]);

        BimbinganItem::create([
            'bimbingan_session_id' => $ses3->id,
            'paragraph_id' => null,
            'text' => 'Siapkan argumen kuat terkait perbedaan Operational CRM vs Analytical CRM untuk antisipasi pertanyaan penguji Sempro.',
            'type' => 'Materi & Edukasi',
            'target_label' => 'Umum',
            'is_done' => true,
            'synced_to_qa' => true,
        ]);

        // 7. Defense Q&A Cards
        $qaCards = [
            [
                'category' => 'Metodologi ROC-SAW',
                'question' => 'Mengapa mengombinasikan pembobotan ROC dengan metode perangkingan SAW?',
                'answer' => 'SAW unggul pada komputasi normalisasi linear yang cepat dan transparan, namun lemah bila bobot ditentukan secara subjektif. Rank Order Centroid (ROC) mengonversi urutan prioritas kriteria menjadi bobot desimal eksak secara matematis (total = 1) sehingga hasil perangkingan SAW lebih objektif.',
                'mastery' => 'mastered',
            ],
            [
                'category' => 'Domain CRM',
                'question' => 'Apa perbedaan mendasar Operational CRM dengan Analytical CRM pada studi kasus ini?',
                'answer' => 'Operational CRM berfokus pada otomatisasi proses front-office yang berinteraksi langsung dengan pelanggan seperti ticketing, antrean prioritas, dan SLA real-time. Analytical CRM berfokus pada penggalian data historis (BI/data mining) untuk analisis perilaku jangka panjang.',
                'mastery' => 'mastered',
            ],
            [
                'category' => 'Validasi Bobot',
                'question' => 'Bagaimana cara memastikan bobot kriteria dari user tidak subjektif?',
                'answer' => 'Penentuan urutan peringkat kriteria dilakukan melalui wawancara terstruktur bersama Manajer CS & Supervisor Operasional, dikonversi eksak dengan rumus ROC, lalu diuji sensitivitasnya.',
                'mastery' => 'review',
            ],
            [
                'category' => 'Arsitektur Teknologi',
                'question' => 'Mengapa memilih stack Laravel + Inertia.js dibanding REST API terpisah?',
                'answer' => 'Laravel + Inertia.js menghadirkan pengalaman SPA modern berbasis React tanpa kompleksitas autentikasi token ganda dan CORS, sementara kalkulasi ROC-SAW tetap berjalan aman di server.',
                'mastery' => 'review',
            ],
        ];

        foreach ($qaCards as $qa) {
            QaCard::create([
                'thesis_project_id' => $project->id,
                ...$qa,
            ]);
        }

        // 8. Bank Jurnal & References
        $references = [
            [
                'title' => 'Implementation of Rank Order Centroid and Simple Additive Weighting in Customer Service Ticket Prioritization',
                'authors' => 'Pratama, R. A., & Kusuma, D. W.',
                'journal' => 'Jurnal Sistem Informasi dan Teknologi (JSIT)',
                'year' => 2024,
                'chapter' => 'Bab 2',
                'type' => 'Jurnal Nasional',
                'index_badge' => 'Sinta 2',
                'doi' => '10.35134/jsit.v6i2.2024',
                'tags' => ['ROC', 'SAW', 'Ticketing'],
                'summary' => 'Membuktikan kombinasi ROC-SAW meningkatkan efisiensi penyelesaian tiket prioritas tinggi sebesar 31% dibanding antrean FIFO.',
            ],
            [
                'title' => 'Operational Customer Relationship Management Architecture for Cloud-Based Helpdesk Systems',
                'authors' => 'Wijaya, H., & Santika, M.',
                'journal' => 'Indonesian Journal of Information Systems',
                'year' => 2023,
                'chapter' => 'Bab 2',
                'type' => 'Jurnal Internasional',
                'index_badge' => 'Scopus Q2',
                'doi' => '10.24002/ijis.v5i2.2023',
                'tags' => ['Operational CRM', 'Helpdesk', 'SLA'],
                'summary' => 'Menjelaskan komponen inti Operational CRM meliputi omnichannel ticketing, SLA tracking, dan automated routing.',
            ],
            [
                'title' => 'Comparative Analysis of Weighting Methods (AHP, ROC, Entropy) in Multi-Attribute Decision Making',
                'authors' => 'Nugroho, A., Sari, P. K., & Hidayat, T.',
                'journal' => 'International Journal of Intelligent Systems and Applications',
                'year' => 2022,
                'chapter' => 'Bab 3',
                'type' => 'Jurnal Internasional',
                'index_badge' => 'Scopus Q3',
                'doi' => '10.5815/ijisa.2022.04.03',
                'tags' => ['MADM', 'ROC', 'Pembobotan'],
                'summary' => 'Metode ROC memiliki beban kognitif paling rendah bagi responden namun menghasilkan akurasi bobot mendekati AHP.',
            ],
            [
                'title' => 'Customer Relationship Management: Concepts and Technologies (3rd Edition)',
                'authors' => 'Buttle, F., & Maklan, S.',
                'journal' => 'Routledge Publishing',
                'year' => 2019,
                'chapter' => 'Bab 2',
                'type' => 'Buku Referensi',
                'index_badge' => 'Buku Utama',
                'doi' => '10.4324/9781351016551',
                'tags' => ['CRM', 'Teori Dasar'],
                'summary' => 'Referensi fondasi definisi strategis Operational, Analytical, dan Collaborative CRM.',
            ],
            [
                'title' => 'Multiple Attribute Decision Making: Methods and Applications',
                'authors' => 'Hwang, C. L., & Yoon, K.',
                'journal' => 'Springer-Verlag',
                'year' => 2012,
                'chapter' => 'Bab 2',
                'type' => 'Buku Referensi',
                'index_badge' => 'Klasik MADM',
                'doi' => '10.1007/978-3-642-48318-9',
                'tags' => ['SAW', 'Normalisasi'],
                'summary' => 'Buku rujukan klasik formulasi matematis normalisasi matriks keputusan metode SAW.',
            ],
        ];

        foreach ($references as $ref) {
            Reference::create([
                'thesis_project_id' => $project->id,
                ...$ref,
            ]);
        }

        // 9. Red-Thread Checker
        $redThreads = [
            [
                'code' => 'RM 1',
                'rumusan' => 'Bagaimana merumuskan bobot kriteria prioritas keluhan secara objektif menggunakan metode Rank Order Centroid (ROC)?',
                'metode' => 'Wawancara penentuan peringkat 4 kriteria keluhan (C1–C4) bersama Manajer CS & kalkulasi bobot eksak ROC.',
                'kesimpulan' => 'Diperoleh bobot objektif: C1 Urgensi (0.5208), C2 Dampak (0.2708), C3 Tier (0.1458), C4 Durasi (0.0625).',
                'is_aligned' => true,
                'sort_order' => 1,
            ],
            [
                'code' => 'RM 2',
                'rumusan' => 'Bagaimana merancang dan membangun sistem Operational CRM berbasis web dengan metode Simple Additive Weighting (SAW)?',
                'metode' => 'Perancangan BPMN, ERD, Use Case, serta implementasi modul tiket & perangkingan SAW menggunakan Laravel + React.',
                'kesimpulan' => 'Terbangun sistem Operational CRM berbasis web yang mengurutkan antrean keluhan pelanggan secara otomatis dan real-time.',
                'is_aligned' => true,
                'sort_order' => 2,
            ],
            [
                'code' => 'RM 3',
                'rumusan' => 'Bagaimana tingkat akurasi kesesuaian urutan prioritas dan kelayakan sistem bagi pengguna operasional?',
                'metode' => 'Pengujian Spearman Rank Correlation terhadap penilaian pakar serta User Acceptance Testing (UAT) pada 12 staf CS.',
                'kesimpulan' => 'Sistem menghasilkan akurasi kesesuaian prioritas sebesar 94,2% dan skor kelayakan UAT sebesar 89,5% (Sangat Layak).',
                'is_aligned' => false,
                'sort_order' => 3,
            ],
        ];

        foreach ($redThreads as $thread) {
            RedThread::create([
                'thesis_project_id' => $project->id,
                ...$thread,
            ]);
        }

        // 10. Defense Deck Slides (6 Slide)
        $slides = [
            [
                'slide_number' => 1,
                'title' => 'Judul & Identitas Peneliti',
                'subtitle' => 'Seminar Proposal Skripsi • Program Studi Sistem Informasi',
                'bullets' => [
                    'Judul: Rancang Bangun Sistem Operational CRM Berbasis Web dengan Metode ROC dan SAW untuk Prioritas Penanganan Keluhan Pelanggan',
                    'Penyusun: Budi Santoso (NIM: 225150401111024)',
                    'Pembimbing 1: Dr. Eng. Hendra Wijaya, S.Kom., M.T.',
                    'Pembimbing 2: Siti Aminah, S.SI., M.Kom.',
                ],
                'speaker_notes' => 'Selamat pagi Bapak/Ibu dosen penguji dan pembimbing. Saya Budi Santoso, hari ini saya akan mempresentasikan proposal skripsi saya mengenai Rancang Bangun Sistem Operational CRM menggunakan metode ROC dan SAW.',
            ],
            [
                'slide_number' => 2,
                'title' => 'Latar Belakang & Urgensi Masalah',
                'subtitle' => 'Mengapa Prioritas Keluhan Pelanggan Menjadi Krusial?',
                'bullets' => [
                    'Volume tiket keluhan mencapai rata-rata 340 tiket/bulan pada PT Nusantara Digital Solusi.',
                    'Mekanisme antrean konvensional (FIFO) tidak membedakan tingkat urgensi maupun dampak bisnis.',
                    '38% keluhan berstatus kritis mengalami keterlambatan penyelesaian melampaui batas SLA 24 jam.',
                    'Dibutuhkan sistem Operational CRM terintegrasi dengan pengambilan keputusan multi-kriteria (MADM).',
                ],
                'speaker_notes' => 'Berdasarkan log tiket Juli–Oktober 2026, mekanisme FIFO membuat keluhan kritis tertumpuk oleh tiket ringan sehingga 38% melewati SLA.',
            ],
            [
                'slide_number' => 3,
                'title' => 'Rumusan Masalah & Tujuan Penelitian',
                'subtitle' => 'Fokus Penyelesaian Penelitian',
                'bullets' => [
                    'RM 1: Merumuskan bobot objektif 4 kriteria keluhan (Urgensi, Dampak, Tier, Durasi) dengan ROC.',
                    'RM 2: Membangun sistem Operational CRM berbasis web dengan algoritma perangkingan SAW.',
                    'RM 3: Mengukur akurasi urutan prioritas (Spearman Rank) dan kelayakan penggunaan (UAT).',
                    'Batasan: Fokus pada modul Operational CRM manajemen tiket keluhan front-office.',
                ],
                'speaker_notes' => 'Tiga rumusan masalah utama menjawab aspek pembobotan kriteria, rancang bangun perangkat lunak, serta pengujian akurasi dan kelayakan.',
            ],
            [
                'slide_number' => 4,
                'title' => 'Metodologi ROC & SAW',
                'subtitle' => 'Alur Komputasi Prioritas Keluhan Pelanggan',
                'bullets' => [
                    'Tahap 1 (ROC): Mengonversi urutan peringkat kepentingan kriteria menjadi bobot desimal (Total = 1.00).',
                    'Tahap 2 (Normalisasi SAW): Normalisasi nilai setiap tiket keluhan pada 4 kriteria bertipe benefit.',
                    'Tahap 3 (Preferensi V_i): Mengalikan matriks ternormalisasi dengan bobot ROC untuk skor akhir.',
                    'Output: Daftar tiket terurut otomatis dari skor preferensi tertinggi ke terendah.',
                ],
                'speaker_notes' => 'Kombinasi ROC menghilangkan subjektivitas pemberian bobot langsung, sementara SAW menjamin komputasi perangkingan berjalan cepat secara real-time.',
            ],
            [
                'slide_number' => 5,
                'title' => 'Arsitektur Sistem Operational CRM',
                'subtitle' => 'Rancangan Teknologi & Alur Kerja',
                'bullets' => [
                    'Frontend: Antarmuka Dashboard CS interaktif berbasis React + Tailwind CSS.',
                    'Backend & Decision Engine: Laravel Framework dengan modul kalkulasi matriks ROC-SAW.',
                    'Fitur Utama: Pelaporan keluhan, Auto-Priority Queue, SLA Timer Alert, & Riwayat Interaksi.',
                    'Pengujian: Black-box testing, Spearman Rank Correlation, dan kuesioner UAT.',
                ],
                'speaker_notes' => 'Sistem dirancang agar tim Customer Service langsung melihat tiket paling mendesak di baris teratas beserta indikator sisa waktu SLA.',
            ],
            [
                'slide_number' => 6,
                'title' => 'Jadwal & Target Penyelesaian',
                'subtitle' => 'Roadmap Penelitian Semester 2026–2027',
                'bullets' => [
                    'Desember 2026: Seminar Proposal & Finalisasi Instrumen Kriteria ROC.',
                    'Januari 2027: Perancangan Basis Data & Pengembangan Modul Inti Operational CRM.',
                    'Februari 2027: Implementasi Engine ROC-SAW & Integrasi Dashboard.',
                    'Maret 2027: Pengujian Akurasi, UAT, Penulisan Bab 4–5, dan Sidang Akhir.',
                ],
                'speaker_notes' => 'Demikian presentasi proposal skripsi saya. Terima kasih atas perhatian Bapak dan Ibu dosen.',
            ],
        ];

        foreach ($slides as $slide) {
            DefenseSlide::create([
                'thesis_project_id' => $project->id,
                ...$slide,
            ]);
        }

        // 11. Milestones (4 Fase, 13 Item)
        $milestones = [
            ['phase' => '1. Pra-Sempro', 'title' => 'Persetujuan Draf Proposal oleh Dosbing 1 & Dosbing 2', 'target_date' => '2026-12-12', 'is_done' => true, 'completed_at' => Carbon::parse('2026-12-04 14:00:00'), 'sort_order' => 1],
            ['phase' => '1. Pra-Sempro', 'title' => 'Kartu Kendali Bimbingan Minimal 8x Pertemuan', 'target_date' => '2026-12-14', 'is_done' => true, 'completed_at' => Carbon::parse('2026-12-05 11:30:00'), 'sort_order' => 2],
            ['phase' => '1. Pra-Sempro', 'title' => 'Cek Plagiasi Turnitin Perpustakaan (< 20%)', 'target_date' => '2026-12-15', 'is_done' => false, 'completed_at' => null, 'sort_order' => 3],
            ['phase' => '1. Pra-Sempro', 'title' => 'Unggah Berkas & Pendaftaran Sempro di SIAKAD', 'target_date' => '2026-12-16', 'is_done' => false, 'completed_at' => null, 'sort_order' => 4],

            ['phase' => '2. Pasca-Sempro', 'title' => 'Pengumpulan Lembar Berita Acara & Revisi Penguji Sempro', 'target_date' => '2026-12-26', 'is_done' => false, 'completed_at' => null, 'sort_order' => 1],
            ['phase' => '2. Pasca-Sempro', 'title' => 'Pengesahan Proposal Revisi untuk Surat Izin Penelitian', 'target_date' => '2026-12-30', 'is_done' => false, 'completed_at' => null, 'sort_order' => 2],
            ['phase' => '2. Pasca-Sempro', 'title' => 'Pengambilan Data & Wawancara Pembobotan ROC di Mitra', 'target_date' => '2027-01-10', 'is_done' => false, 'completed_at' => null, 'sort_order' => 3],

            ['phase' => '3. Pra-Sidang Akhir', 'title' => 'Validasi Hasil Pengujian Sistem & UAT oleh Dosbing', 'target_date' => '2027-02-28', 'is_done' => false, 'completed_at' => null, 'sort_order' => 1],
            ['phase' => '3. Pra-Sidang Akhir', 'title' => 'Cek Plagiasi Naskah Lengkap Bab 1–5 (< 20%)', 'target_date' => '2027-03-05', 'is_done' => false, 'completed_at' => null, 'sort_order' => 2],
            ['phase' => '3. Pra-Sidang Akhir', 'title' => 'Persetujuan Naskah Siap Sidang Komprehensif', 'target_date' => '2027-03-10', 'is_done' => false, 'completed_at' => null, 'sort_order' => 3],

            ['phase' => '4. Yudisium', 'title' => 'Penyerahan Hardcover Skripsi & Repository Perpustakaan', 'target_date' => '2027-03-25', 'is_done' => false, 'completed_at' => null, 'sort_order' => 1],
            ['phase' => '4. Yudisium', 'title' => 'Surat Keterangan Bebas Pustaka & Bebas Laboratorium', 'target_date' => '2027-03-28', 'is_done' => false, 'completed_at' => null, 'sort_order' => 2],
            ['phase' => '4. Yudisium', 'title' => 'Verifikasi Berkas Yudisium & Pendaftaran Wisuda', 'target_date' => '2027-04-02', 'is_done' => false, 'completed_at' => null, 'sort_order' => 3],
        ];

        foreach ($milestones as $milestone) {
            Milestone::create([
                'thesis_project_id' => $project->id,
                ...$milestone,
            ]);
        }
    }
}

