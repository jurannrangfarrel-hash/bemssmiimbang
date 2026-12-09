/**
 * BEM SSMI - SIM-PSDM Portal
 * Dual-Evaluator Core Logic (Ketua Divisi + PIC Pendamping Internal)
 */

// KPI Configuration & Weights
const KPI_CONFIG = {
  discipline: { label: 'Kedisiplinan & Komitmen', weight: 0.25, color: '#C8553D' },
  performance: { label: 'Kualitas Kinerja & Eksekusi', weight: 0.30, color: '#E06C53' },
  teamwork: { label: 'Komunikasi & Kerjasama', weight: 0.25, color: '#10B981' },
  leadership: { label: 'Kepemimpinan & Adaptabilitas', weight: 0.20, color: '#8B5CF6' },
};

// Profil Akun Tersedia untuk Pengujian Demo
const DEMO_ACCOUNTS = {
  kadiv_internal: {
    email: 'jurannrangfarrel@apps.ipb.ac.id',
    name: 'Juran',
    nickname: 'Juran',
    roleTitle: 'Ketua',
    positionLabel: 'Ketua Internal dan Pengembangan',
    division: 'Internal dan Pengembangan',
    role: 'KADIV_INTERNAL',
    assignedDivision: null,
    memberId: null
  },
  sekretaris_internal: {
    email: 'zerlindaazalia@apps.ipb.ac.id',
    name: 'Zerlinda Azalia',
    nickname: 'Zerlinda',
    roleTitle: 'Sekretaris',
    positionLabel: 'Sekretaris Internal dan Pengembangan',
    division: 'Internal dan Pengembangan',
    role: 'KADIV_INTERNAL',
    assignedDivision: null,
    memberId: null
  },
  bendahara_internal: {
    email: 'nislaudza@apps.ipb.ac.id',
    name: 'Nislaudza',
    nickname: 'Nislaudza',
    roleTitle: 'Bendahara',
    positionLabel: 'Bendahara Internal dan Pengembangan',
    division: 'Internal dan Pengembangan',
    role: 'KADIV_INTERNAL',
    assignedDivision: null,
    memberId: null
  },
  garda_eksternal: {
    email: 'garda.eksternal@apps.ipb.ac.id',
    name: 'Farhan Maulana',
    nickname: 'Farhan',
    roleTitle: 'Garda',
    positionLabel: 'Garda Divisi Eksternal',
    division: 'Internal dan Pengembangan',
    role: 'GARDA',
    assignedDivision: 'Eksternal',
    memberId: null
  },
  garda_riset: {
    email: 'garda.riset@apps.ipb.ac.id',
    name: 'Nadia Putri',
    nickname: 'Nadia',
    roleTitle: 'Garda',
    positionLabel: 'Garda Divisi Riset & Teknologi',
    division: 'Internal dan Pengembangan',
    role: 'GARDA',
    assignedDivision: 'Riset dan Teknologi',
    memberId: null
  },
  garda_akademik: {
    email: 'garda.akademik@apps.ipb.ac.id',
    name: 'Dimas Pratama',
    nickname: 'Dimas',
    roleTitle: 'Garda',
    positionLabel: 'Garda Divisi Akademik & Prestasi',
    division: 'Internal dan Pengembangan',
    role: 'GARDA',
    assignedDivision: 'Akademik dan Prestasi',
    memberId: null
  },
  kadiv_media: {
    email: 'bima.kadiv.media@apps.ipb.ac.id',
    name: 'Bima Satria',
    nickname: 'Bima',
    roleTitle: 'Ketua Divisi',
    positionLabel: 'Ketua Divisi Media Branding',
    division: 'Media Branding',
    role: 'KADIV',
    assignedDivision: null,
    memberId: 'M004'
  },
  staff_media: {
    email: 'nadia.staff.media@apps.ipb.ac.id',
    name: 'Nadia Syafira',
    nickname: 'Nadia',
    roleTitle: 'Staff',
    positionLabel: 'Staff Divisi Media Branding',
    division: 'Media Branding',
    role: 'STAFF',
    assignedDivision: null,
    memberId: 'M005'
  }
};

// Data Default Pengurus dengan Struktur Penilaian Dual-Evaluator & Riwayat Bulanan
const DEFAULT_MEMBERS = [
  // 1. Divisi Internal & Pengembangan (Dinilai langsung oleh KADIV INTERNAL / Anda)
  {
    id: 'M001',
    name: 'Ahmad Faiz Fadillah',
    nim: '2210511012',
    batch: '2022',
    division: 'Internal dan Pengembangan',
    role: 'Staff Ahli Riset SDM',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          evaluatorName: 'Ketua Divisi Internal',
          scores: { discipline: 92, performance: 90, teamwork: 92, leadership: 88 },
          strengths: 'Analisis instrumen KPI sangat mendalam dan inisiatif tinggi.',
          improvements: 'Bisa lebih sering berbagi tugas dengan staf muda.',
          notes: 'Potensial besar dipersiapkan sebagai suksesor BPH/Kadiv berikutnya.'
        },
        pic: null // Khusus internal, penilai tunggal adalah Kadiv Internal
      }
    }
  },
  {
    id: 'M002',
    name: 'Tiara Maharani',
    nim: '2310512019',
    batch: '2023',
    division: 'Internal dan Pengembangan',
    role: 'Staff Bonding & Evaluasi Pengurus',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          evaluatorName: 'Ketua Divisi Internal',
          scores: { discipline: 91, performance: 89, teamwork: 92, leadership: 87 },
          strengths: 'Komunikasi empati sangat baik, mudah menjalin hubungan dengan staf divisi lain.',
          improvements: 'Tingkatkan ketegasan waktu tenggat pelaporan.',
          notes: 'Staf internal yang sangat loyal dan teliti.'
        },
        pic: null
      }
    }
  },
  {
    id: 'M003',
    name: 'Siti Rahmawati',
    nim: '2310514061',
    batch: '2023',
    division: 'Internal dan Pengembangan',
    role: 'Staff Penjaringan Aspirasi Pengurus',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: false,
          scores: { discipline: 75, performance: 75, teamwork: 75, leadership: 75 },
          strengths: '',
          improvements: '',
          notes: ''
        },
        pic: null
      }
    }
  },

  // 2. Divisi Media Branding (Dinilai oleh Kadiv Media + PIC Pendamping Internal)
  {
    id: 'M004',
    name: 'Bima Satria Wijaya',
    nim: '2310511089',
    batch: '2023',
    division: 'Media Branding',
    role: 'Staff Desain & Publikasi Konten',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          evaluatorName: 'Bima Satria (Kadiv Media)',
          scores: { discipline: 78, performance: 92, teamwork: 75, leadership: 74 },
          strengths: 'Hasil visual feeds & reels sangat estetik dan interaktif.',
          improvements: 'Sering mepet deadline postingan proker.',
          notes: 'Pekerja keras saat mendekati hari-H.'
        },
        pic: {
          evaluated: true,
          evaluatorName: 'Farhan Maulana (Garda)',
          scores: { discipline: 70, performance: 88, teamwork: 70, leadership: 72 },
          strengths: 'Kreativitas desain luar biasa.',
          improvements: 'Perlu memperbaiki responsivitas chat grup koordinasi.',
          notes: 'Terkendala jadwal praktikum kuliah, perlu hearing 1-on-1.'
        }
      }
    }
  },
  {
    id: 'M005',
    name: 'Nadia Syafira',
    nim: '2310511090',
    batch: '2023',
    division: 'Media Branding',
    role: 'Staff Copywriting & Caption',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          evaluatorName: 'Bima Satria (Kadiv Media)',
          scores: { discipline: 88, performance: 85, teamwork: 88, leadership: 82 },
          strengths: 'Penulisan narasi caption sangat komunikatif dan minim typo.',
          improvements: 'Bisa lebih proaktif menyumbang ide konten edukatif.',
          notes: 'Kinerja sangat stabil dan tepat waktu.'
        },
        pic: {
          evaluated: false,
          scores: { discipline: 75, performance: 75, teamwork: 75, leadership: 75 },
          strengths: '',
          improvements: '',
          notes: ''
        }
      }
    }
  },

  // 3. Divisi Riset dan Teknologi
  {
    id: 'M006',
    name: 'Kevin Jonathan',
    nim: '2310515099',
    batch: '2023',
    division: 'Riset dan Teknologi',
    role: 'Staff UI/UX & Desain Sistem',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          evaluatorName: 'Rafi Alamsyah (Kadiv Riset)',
          scores: { discipline: 90, performance: 94, teamwork: 88, leadership: 85 },
          strengths: 'Keahlian teknis desain sistem sangat rapi dan modern.',
          improvements: 'Bisa lebih aktif berpendapat di pleno gabungan.',
          notes: 'Aset digital berharga untuk BEM SSMI.'
        },
        pic: {
          evaluated: true,
          evaluatorName: 'Garda BEM',
          scores: { discipline: 88, performance: 92, teamwork: 86, leadership: 84 },
          strengths: 'Ketepatan deliverable mockup sistem tepat waktu.',
          improvements: 'Tingkatkan keterbukaan diskusi antar divisi.',
          notes: 'Pengurus berkinerja tinggi.'
        }
      }
    }
  },

  // 4. Divisi Eksternal
  {
    id: 'M007',
    name: 'Nabila Syahrani',
    nim: '2310512045',
    batch: '2023',
    division: 'Eksternal',
    role: 'Staff Hubungan Antar Lembaga',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          evaluatorName: 'Kadiv Eksternal',
          scores: { discipline: 96, performance: 95, teamwork: 94, leadership: 95 },
          strengths: 'Diplomasi antar kampus sangat luwes dan berwibawa.',
          improvements: 'Perlu menjaga stamina saat jadwal kunjungan luar kampus padat.',
          notes: 'Kandidat pimpinan delegasi BEM SSMI.'
        },
        pic: {
          evaluated: true,
          evaluatorName: 'Garda',
          scores: { discipline: 94, performance: 94, teamwork: 92, leadership: 96 },
          strengths: 'Etika organisasi dan public speaking luar biasa.',
          improvements: 'Pertahankan konsistensi.',
          notes: 'Top talent BEM SSMI.'
        }
      }
    }
  },

  // 5. Divisi Olahraga dan Seni
  {
    id: 'M008',
    name: 'Dimas Anggoro',
    nim: '2310513019',
    batch: '2023',
    division: 'Olahraga dan Seni',
    role: 'Staff Turnamen Olahraga',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          evaluatorName: 'Kadiv Olahraga & Seni',
          scores: { discipline: 60, performance: 62, teamwork: 65, leadership: 55 },
          strengths: 'Semangat saat hari pelaksanaan pertandingan di lapangan.',
          improvements: 'Presensi rapat di bawah 50%, izin venue sering mepet.',
          notes: 'Perlu hearing komitmen.'
        },
        pic: {
          evaluated: true,
          evaluatorName: 'Garda',
          scores: { discipline: 56, performance: 58, teamwork: 60, leadership: 52 },
          strengths: 'Pekerja keras di lapangan.',
          improvements: 'Keterlibatan di grup chat koordinasi sangat minim.',
          notes: 'Masuk kategori At-Risk, prioritaskan hearing 1-on-1.'
        }
      }
    }
  },

  // 6. Divisi Advokasi Kesejahteraan Mahasiswa
  {
    id: 'M009',
    name: 'Daffa Rizky Pratama',
    nim: '2310515011',
    batch: '2023',
    division: 'Advokasi Kesejahteraan Mahasiswa',
    role: 'Staff Penjaringan Aspirasi',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          scores: { discipline: 88, performance: 88, teamwork: 86, leadership: 85 },
          strengths: 'Sangat responsif mengawal keluhan UKT dan fasilitas mahasiswa.',
          improvements: 'Penyusunan draft kajian dekanat perlu lebih tajam.',
          notes: 'Disukai mahasiswa dan sangat gigih.'
        },
        pic: {
          evaluated: true,
          scores: { discipline: 85, performance: 88, teamwork: 87, leadership: 84 },
          strengths: 'Solidaritas tim tinggi.',
          improvements: 'Tingkatkan ketaatan jadwal pleno.',
          notes: 'Kinerja sangat baik.'
        }
      }
    }
  },

  // 7. Divisi Akademik dan Prestasi
  {
    id: 'M010',
    name: 'Alya Kusuma Wardani',
    nim: '2310516022',
    batch: '2023',
    division: 'Akademik dan Prestasi',
    role: 'Staff Mawapres & Pelatihan Lomba',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          scores: { discipline: 90, performance: 90, teamwork: 88, leadership: 86 },
          strengths: 'Pembinaan kontingen lomba kampus terorganisir rapi.',
          improvements: 'Sosialisasi info lomba perlu diperluas.',
          notes: 'Konsisten dan berdedikasi tinggi.'
        },
        pic: {
          evaluated: true,
          scores: { discipline: 90, performance: 88, teamwork: 88, leadership: 85 },
          strengths: 'Relasi dengan dosen pembina sangat baik.',
          improvements: 'Pertahankan ritme kerja.',
          notes: 'Kader berprestasi.'
        }
      }
    }
  },

  // 8. Divisi Bisnis dan Kemitraan
  {
    id: 'M011',
    name: 'Clarissa Amanda Putri',
    nim: '2210514033',
    batch: '2022',
    division: 'Bisnis dan Kemitraan',
    role: 'Staff Sponsorship & Penggalangan Dana',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          scores: { discipline: 88, performance: 88, teamwork: 86, leadership: 84 },
          strengths: 'Pitching proposal sponsorship ke korporat berhasil tembus.',
          improvements: 'Delegasikan sebagian follow-up ke staf muda.',
          notes: 'Penopang kas mandiri BEM SSMI.'
        },
        pic: {
          evaluated: true,
          scores: { discipline: 87, performance: 85, teamwork: 85, leadership: 82 },
          strengths: 'Pencapaian target revenue proker terpenuhi.',
          improvements: 'Tingkatkan ketaatan waktu rapat pleno.',
          notes: 'Kinerja sangat stabil.'
        }
      }
    }
  },

  // 9. Divisi PSDM dan Karir
  {
    id: 'M012',
    name: 'Kurnia Ramadhan',
    nim: '2310517033',
    batch: '2023',
    division: 'Pengembangan Sumberdaya Mahasiswa dan Karir',
    role: 'Staff Career Workshop & Magang',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          scores: { discipline: 86, performance: 88, teamwork: 86, leadership: 84 },
          strengths: 'Webinar karir dan relasi mentor industri dieksekusi rapi.',
          improvements: 'Evaluasi pasca-event perlu lebih cepat dilaporkan.',
          notes: 'Berkomitmen tinggi pada pengembangan karir mahasiswa.'
        },
        pic: {
          evaluated: true,
          scores: { discipline: 86, performance: 86, teamwork: 86, leadership: 82 },
          strengths: 'Komunikasi rekan kerja kondusif.',
          improvements: 'Pertahankan capaian target.',
          notes: 'Pengurus berkinerja baik.'
        }
      }
    }
  },

  // 10. Divisi Sosial Politik
  {
    id: 'M013',
    name: 'Gilang Arya Pratama',
    nim: '2310518044',
    batch: '2023',
    division: 'Sosial Politik',
    role: 'Staff Kajian Isu Strategis',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          scores: { discipline: 85, performance: 87, teamwork: 84, leadership: 89 },
          strengths: 'Kritis dalam membedah isu sosial kampus dan advokasi kebijakan.',
          improvements: 'Rangkul pandangan mahasiswa yang lebih majemuk.',
          notes: 'Punya daya pengaruh dan wibawa kuat di forum mahasiswa.'
        },
        pic: {
          evaluated: true,
          scores: { discipline: 83, performance: 85, teamwork: 82, leadership: 87 },
          strengths: 'Kemandirian inisiatif riset isu tinggi.',
          improvements: 'Jaga etika birokrasi komunikasi antar lembaga.',
          notes: 'Potensial pimpinan gerakan.'
        }
      }
    }
  },

  // 11. BPH
  {
    id: 'M014',
    name: 'Zahra Almira',
    nim: '2210511054',
    batch: '2022',
    division: 'BPH',
    role: 'Sekretaris Jenderal',
    evaluations: {
      'Bulan 2 (November)': {
        kadiv: {
          evaluated: true,
          scores: { discipline: 96, performance: 96, teamwork: 95, leadership: 94 },
          strengths: 'Tertib administrasi persuratan dan notulensi kilat.',
          improvements: 'Jaga kesehatan fisik di tengah padatnya birokrasi.',
          notes: 'Pengayom seluruh 11 divisi.'
        },
        pic: {
          evaluated: true,
          scores: { discipline: 96, performance: 95, teamwork: 94, leadership: 92 },
          strengths: 'Tulang punggung operasional BEM SSMI.',
          improvements: 'Pertahankan kualitas.',
          notes: 'Predikat Istimewa (S).'
        }
      }
    }
  }
];


// Auto-populate all 4 evaluation months (Kadiv 50%, Garda 30%, Peer 20%)
(function seedAllMonths() {
  const ALL_MONTHS = [
    'Bulan 1 (Oktober)',
    'Bulan 2 (November)',
    'Bulan 3 (Desember)',
    'Bulan 4 (Januari)'
  ];

  const SAMPLE_STRENGTHS = [
    'Eksekusi program kerja sangat rapi, tepat waktu, dan proaktif.',
    'Komunikasi tim berjalan baik serta responsif saat koordinasi divisi.',
    'Inisiatif tinggi dalam menyelesaikan kendala teknis di lapangan.',
    'Konsisten menjaga kehadiran rapat dan kualitas output.',
    'Mampu beradaptasi cepat dengan dinamika kerja lintas divisi.'
  ];

  const SAMPLE_IMPROVEMENTS = [
    'Perlu meningkatkan manajemen waktu saat beban proker menumpuk.',
    'Bisa lebih aktif menyampaikan progres secara berkala di grup.',
    'Tingkatkan ketelitian dalam dokumentasi dan pelaporan akhir.',
    'Perlu lebih berani mengambil peran koordinasi di forum besar.',
    'Jaga konsistensi performa hingga akhir periode kepengurusan.'
  ];

  const SAMPLE_NOTES = [
    'Kinerja sangat baik, pertahankan momentum untuk bulan berikutnya.',
    'Progres positif, siap diberikan tanggung jawab lebih besar.',
    'Perlu pendampingan ringan agar ritme kerja tetap stabil.',
    'Kontribusi solid dan menjadi contoh baik bagi rekan satu divisi.'
  ];

  DEFAULT_MEMBERS.forEach((member, idx) => {
    if (!member.evaluations) member.evaluations = {};
    const isInternal = member.division === 'Internal dan Pengembangan';
    const baseScore = 72 + ((idx * 7) % 22);

    ALL_MONTHS.forEach((month, mIdx) => {
      if (!member.evaluations[month]) {
        member.evaluations[month] = { kadiv: null, garda: null, peers: [] };
      }
      // Migrate old pic to garda if present
      if (member.evaluations[month].pic && !member.evaluations[month].garda) {
        member.evaluations[month].garda = member.evaluations[month].pic;
        delete member.evaluations[month].pic;
      }

      const monthShift = (mIdx - 1) * 2;
      const clamp = (v) => Math.max(55, Math.min(98, v));

      if (!member.evaluations[month].kadiv) {
        member.evaluations[month].kadiv = {
          evaluated: true,
          evaluatorName: isInternal ? 'Ketua Divisi Internal' : `Ketua Divisi ${member.division}`,
          scores: {
            discipline: clamp(baseScore + monthShift + ((idx + mIdx) % 5) - 2),
            performance: clamp(baseScore + monthShift + ((idx * 2 + mIdx) % 5) - 1),
            teamwork: clamp(baseScore + monthShift + ((idx + mIdx * 2) % 5) - 2),
            leadership: clamp(baseScore + monthShift + ((idx + mIdx) % 4) - 2)
          },
          strengths: SAMPLE_STRENGTHS[(idx + mIdx) % SAMPLE_STRENGTHS.length],
          improvements: SAMPLE_IMPROVEMENTS[(idx + mIdx) % SAMPLE_IMPROVEMENTS.length],
          notes: SAMPLE_NOTES[(idx + mIdx) % SAMPLE_NOTES.length]
        };
      }

      if (!isInternal && !member.evaluations[month].garda) {
        member.evaluations[month].garda = {
          evaluated: true,
          evaluatorName: `Garda ${member.division}`,
          scores: {
            discipline: clamp(baseScore + monthShift + ((idx + mIdx + 1) % 5) - 2),
            performance: clamp(baseScore + monthShift + ((idx + mIdx + 2) % 5) - 2),
            teamwork: clamp(baseScore + monthShift + ((idx * 3 + mIdx) % 5) - 1),
            leadership: clamp(baseScore + monthShift + ((idx + mIdx + 1) % 4) - 2)
          },
          strengths: SAMPLE_STRENGTHS[(idx + mIdx + 1) % SAMPLE_STRENGTHS.length],
          improvements: SAMPLE_IMPROVEMENTS[(idx + mIdx + 2) % SAMPLE_IMPROVEMENTS.length],
          notes: SAMPLE_NOTES[(idx + mIdx + 1) % SAMPLE_NOTES.length]
        };
      }

      if (!isInternal && (!member.evaluations[month].peers || member.evaluations[month].peers.length === 0)) {
        member.evaluations[month].peers = [
          {
            evaluatorId: 'PEER_SEED_1',
            evaluatorName: 'Rekan Satu Divisi',
            scores: {
              discipline: clamp(baseScore + monthShift + ((idx + mIdx + 2) % 5) - 2),
              performance: clamp(baseScore + monthShift + ((idx + mIdx) % 5) - 1),
              teamwork: clamp(baseScore + monthShift + ((idx + mIdx + 3) % 5) - 1),
              leadership: clamp(baseScore + monthShift + ((idx + mIdx) % 4) - 1)
            },
            strengths: 'Kooperatif dan aktif membantu rekan satu divisi.',
            improvements: 'Terus tingkatkan komunikasi antar anggota.',
            notes: 'Penilaian peer evaluation.'
          }
        ];
      }
    });
  });
})();

// App State
let state = {
  currentUser: DEMO_ACCOUNTS.kadiv_internal, // Default user saat buka
  activeMonth: 'Bulan 2 (November)',
  currentTab: 'dashboard',
  members: [],
  charts: {
    division: null,
    grade: null,
    radar: null,
    memberTrend: null,
    rowTrends: {},
    nonImbangMain: null
  }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  loadCashflow();
  loadPrograms();
  applyUserSession();
  renderDashboard();
  renderMembersTable();
  renderCashflowSummary();
  renderKalender();
  // Auto-select today in event panel
  state.selectedDate = todayStr();
  renderEventPanel(state.selectedDate);
});

// Load & Save Data
function migrateMembersData(members) {
  const ALL_MONTHS = ['Bulan 1 (Oktober)', 'Bulan 2 (November)', 'Bulan 3 (Desember)', 'Bulan 4 (Januari)'];
  return members.map(m => {
    if (!m.evaluations) m.evaluations = {};
    ALL_MONTHS.forEach(mon => {
      if (m.evaluations[mon]) {
        if (m.evaluations[mon].pic && !m.evaluations[mon].garda) {
          m.evaluations[mon].garda = m.evaluations[mon].pic;
        }
        if ('pic' in m.evaluations[mon]) {
          delete m.evaluations[mon].pic;
        }
        if (!Array.isArray(m.evaluations[mon].peers)) {
          m.evaluations[mon].peers = [];
        }
      }
    });
    return m;
  });
}

function loadData() {
  const saved = localStorage.getItem('bem_ssmi_dual_eval_v6');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        state.members = migrateMembersData(parsed);
      } else {
        state.members = JSON.parse(JSON.stringify(DEFAULT_MEMBERS));
        saveData();
      }
    } catch (e) {
      state.members = JSON.parse(JSON.stringify(DEFAULT_MEMBERS));
      saveData();
    }
  } else {
    state.members = JSON.parse(JSON.stringify(DEFAULT_MEMBERS));
    saveData();
  }
}

function saveData() {
  localStorage.setItem('bem_ssmi_dual_eval_v6', JSON.stringify(state.members));
}

function resetDemoData() {
  if (confirm('Reset seluruh data evaluasi kembali ke data contoh BEM SSMI?')) {
    state.members = JSON.parse(JSON.stringify(DEFAULT_MEMBERS));
    saveData();
    renderDashboard();
    renderMembersTable();
      showToast('Data demo berhasil direset.');
  }
}

// User Session & Role Handling
function applyUserSession() {
  const u = state.currentUser;
  if (!u) return;

  const words = u.name.trim().split(/\s+/);
  const avatar = words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : u.name.slice(0, 2).toUpperCase();
  const elAvatar = document.getElementById('user-avatar-display');
  const elName = document.getElementById('user-name-display');
  const elRole = document.getElementById('user-role-display');
  if (elAvatar) elAvatar.innerText = avatar;
  if (elName) elName.innerText = u.name;
  if (elRole) elRole.innerText = u.positionLabel || `${u.roleTitle} ${u.division}`;
  const elHeroName = document.getElementById('hero-greeting-name');
  if (elHeroName) elHeroName.innerText = u.nickname || words[0];
  applyCustomMedia();
  const kasCard = document.getElementById('right-panel-kas-card');
  if (kasCard) kasCard.style.display = (u.role === 'KADIV_INTERNAL' || u.role === 'GARDA') ? 'block' : 'none';

  const navDashboard = document.getElementById('nav-dashboard');
  const navMembers = document.getElementById('nav-members');
  const navPrograms = document.getElementById('nav-programs');
  const navCashflow = document.getElementById('nav-cashflow');
  const navKalender = document.getElementById('nav-kalender');
  const mobDashboard = document.getElementById('mob-nav-dashboard');
  const mobMembers = document.getElementById('mob-nav-members');
  const mobPrograms = document.getElementById('mob-nav-programs');
  const mobCashflow = document.getElementById('mob-nav-cashflow');
  const mobKalender = document.getElementById('mob-nav-kalender');
  const badge = document.getElementById('user-access-badge');
  const btnAdd = document.getElementById('btn-tambah-anggota');
  const filterDiv = document.getElementById('filter-division');

  if (u.role === 'KADIV_INTERNAL') {
    if (navDashboard) navDashboard.style.display = 'flex';
    if (mobDashboard) mobDashboard.style.display = 'flex';
    if (navMembers) navMembers.style.display = 'flex';
    if (mobMembers) mobMembers.style.display = 'flex';
    if (navPrograms) navPrograms.style.display = (u.role === 'STAFF') ? 'none' : 'flex';
    if (mobPrograms) mobPrograms.style.display = (u.role === 'STAFF') ? 'none' : 'flex';
    if (navCashflow) navCashflow.style.display = 'flex';
    if (mobCashflow) mobCashflow.style.display = 'flex';
    if (navKalender) navKalender.style.display = 'flex';
    if (mobKalender) mobKalender.style.display = 'flex';
    if (badge) badge.innerHTML = `👑 ${u.positionLabel || 'Pengurus Inti Imbang'}: Akses penuh 11 divisi, Kas &amp; Kalender.`;
    if (btnAdd) btnAdd.style.display = 'inline-flex';
    if (filterDiv) filterDiv.style.display = 'inline-block';
  } else if (u.role === 'GARDA') {
    if (navDashboard) navDashboard.style.display = 'none';
    if (mobDashboard) mobDashboard.style.display = 'none';
    if (navMembers) navMembers.style.display = 'flex';
    if (mobMembers) mobMembers.style.display = 'flex';
    if (navPrograms) navPrograms.style.display = (u.role === 'STAFF') ? 'none' : 'flex';
    if (mobPrograms) mobPrograms.style.display = (u.role === 'STAFF') ? 'none' : 'flex';
    if (navCashflow) navCashflow.style.display = 'flex';
    if (mobCashflow) mobCashflow.style.display = 'flex';
    if (navKalender) navKalender.style.display = 'flex';
    if (mobKalender) mobKalender.style.display = 'flex';
    if (badge) badge.innerHTML = `🛡️ Staf Imbang / Garda (${u.assignedDivision}): Nilai Garda, Kas &amp; Kalender.`;
    if (btnAdd) btnAdd.style.display = 'none';
    if (filterDiv) filterDiv.style.display = 'none';
    switchTab('members');
  } else if (u.role === 'KADIV') {
    if (navDashboard) navDashboard.style.display = 'flex';
    if (mobDashboard) mobDashboard.style.display = 'flex';
    if (navMembers) navMembers.style.display = 'flex';
    if (mobMembers) mobMembers.style.display = 'flex';
    if (navPrograms) navPrograms.style.display = 'flex';
    if (mobPrograms) mobPrograms.style.display = 'flex';
    if (navCashflow) navCashflow.style.display = 'none';
    if (mobCashflow) mobCashflow.style.display = 'none';
    if (navKalender) navKalender.style.display = 'none';
    if (mobKalender) mobKalender.style.display = 'none';
    if (badge) badge.innerHTML = `⭐ ${u.positionLabel || 'Kadiv ' + u.division}: Dashboard &amp; Penilaian Divisi.`;
    if (btnAdd) btnAdd.style.display = 'none';
    if (filterDiv) filterDiv.style.display = 'none';
    switchTab('dashboard');
  } else if (u.role === 'STAFF') {
    if (navDashboard) navDashboard.style.display = 'flex';
    if (mobDashboard) mobDashboard.style.display = 'flex';
    if (navMembers) navMembers.style.display = 'flex';
    if (mobMembers) mobMembers.style.display = 'flex';
    if (navPrograms) navPrograms.style.display = 'none';
    if (mobPrograms) mobPrograms.style.display = 'none';
    if (navCashflow) navCashflow.style.display = 'none';
    if (mobCashflow) mobCashflow.style.display = 'none';
    if (navKalender) navKalender.style.display = 'none';
    if (mobKalender) mobKalender.style.display = 'none';
    if (badge) badge.innerHTML = `👥 ${u.positionLabel || 'Staff ' + u.division}: Peer Evaluation &amp; Rapor Pribadi.`;
    if (btnAdd) btnAdd.style.display = 'none';
    if (filterDiv) filterDiv.style.display = 'none';
    switchTab('dashboard');
  }

  const gradeCard = document.getElementById('right-panel-grade-card');
  if (gradeCard) gradeCard.style.display = (u.role === 'STAFF') ? 'none' : 'block';
}

function showLoginModal() {
  document.getElementById('login-modal').classList.remove('hidden');
}

function hideLoginModal() {
  document.getElementById('login-modal').classList.add('hidden');
}

function quickLogin(accountKey) {
  if (DEMO_ACCOUNTS[accountKey]) {
    state.currentUser = DEMO_ACCOUNTS[accountKey];
    applyUserSession();
    hideLoginModal();
    renderDashboard();
    renderMembersTable();
      showToast(`Berhasil login sebagai: ${state.currentUser.name}`);
  }
}

function handleManualLogin() {
  const email = (document.getElementById('login-email-input').value || '').toLowerCase().trim();
  if (!email) {
    alert('Silakan masukkan email kampus Anda.');
    return;
  }

  // Cek kecocokan demo account
  let matched = null;
  for (let key in DEMO_ACCOUNTS) {
    if (DEMO_ACCOUNTS[key].email.toLowerCase() === email) {
      matched = DEMO_ACCOUNTS[key];
      break;
    }
  }

  if (matched) {
    state.currentUser = matched;
  } else {
    // Default fallback: login sebagai Staff Kadiv terkait
    state.currentUser = {
      email,
      name: email.split('@')[0].replace(/\./g, ' ').toUpperCase(),
      roleTitle: 'Pengurus BEM',
      division: 'Media Branding',
      role: 'KADIV',
      assignedDivision: null
    };
  }

  applyUserSession();
  hideLoginModal();
  renderDashboard();
  renderMembersTable();
  showToast(`Selamat datang, ${state.currentUser.name}!`);
}

function changeEvaluationMonth(newMonth) {
  state.activeMonth = newMonth;
  renderDashboard();
  renderMembersTable();
  showToast(`Beralih ke periode: ${newMonth}`);
}

// Perhitungan Skor & Predikat
function calculateSingleScore(scores) {
  if (!scores) return 0;
  const total =
    (scores.discipline || 0) * KPI_CONFIG.discipline.weight +
    (scores.performance || 0) * KPI_CONFIG.performance.weight +
    (scores.teamwork || 0) * KPI_CONFIG.teamwork.weight +
    (scores.leadership || 0) * KPI_CONFIG.leadership.weight;
  return Number(total.toFixed(1));
}

// Mengambil Skor Gabungan Bulanan untuk Anggota
function getMemberMonthData(member, month = state.activeMonth) {
  const evalObj = (member.evaluations && member.evaluations[month]) ? member.evaluations[month] : { kadiv: null, garda: null, peers: [] };
  const isInternal = member.division === 'Internal dan Pengembangan';

  const kadivEval = evalObj.kadiv && evalObj.kadiv.evaluated ? evalObj.kadiv : null;
  const gardaRaw = evalObj.garda || evalObj.pic;
  const gardaEval = (!isInternal && gardaRaw && gardaRaw.evaluated) ? gardaRaw : null;
  const peersList = (!isInternal && Array.isArray(evalObj.peers)) ? evalObj.peers.filter(p => p && p.scores) : [];

  const kadivScore = kadivEval ? calculateSingleScore(kadivEval.scores) : null;
  const gardaScore = gardaEval ? calculateSingleScore(gardaEval.scores) : null;

  let peerScore = null;
  if (peersList.length > 0) {
    const sumPeer = peersList.reduce((acc, p) => acc + calculateSingleScore(p.scores), 0);
    peerScore = parseFloat((sumPeer / peersList.length).toFixed(1));
  }

  let combinedScore = null;
  if (isInternal) {
    combinedScore = kadivScore;
  } else {
    // 50% Kadiv, 30% Garda, 20% Peer Evaluation (proportional fallback if some are missing)
    let weightedSum = 0;
    let totalWeight = 0;
    if (kadivScore !== null) { weightedSum += kadivScore * 0.50; totalWeight += 0.50; }
    if (gardaScore !== null) { weightedSum += gardaScore * 0.30; totalWeight += 0.30; }
    if (peerScore !== null)  { weightedSum += peerScore * 0.20;  totalWeight += 0.20; }

    if (totalWeight > 0) {
      combinedScore = parseFloat((weightedSum / totalWeight).toFixed(1));
    }
  }

  const isComplete = isInternal
    ? (kadivScore !== null)
    : (kadivScore !== null && gardaScore !== null && peerScore !== null);

  return {
    kadivEval,
    gardaEval,
    peersList,
    kadivScore,
    gardaScore,
    peerScore,
    combinedScore,
    isInternal,
    isComplete
  };
}

function getPredicate(score) {
  if (score === null || score === undefined) return { grade: '-', label: 'Belum Dinilai', stampClass: '' };
  if (score >= 90) return { grade: 'S', label: 'Istimewa', stampClass: 'badge-grade-S' };
  if (score >= 80) return { grade: 'A', label: 'Sangat Baik', stampClass: 'badge-grade-A' };
  if (score >= 70) return { grade: 'B', label: 'Konsisten', stampClass: 'badge-grade-B' };
  if (score >= 60) return { grade: 'C', label: 'Butuh Coaching', stampClass: 'badge-grade-C' };
  return { grade: 'D', label: 'Kritis (SP1)', stampClass: 'badge-grade-D' };
}

// Menentukan apakah user saat ini BERHAK MENILAI anggota tertentu
function canCurrentUserEvaluate(member) {
  const u = state.currentUser;
  if (!u) return null;

  if (u.role === 'KADIV_INTERNAL') {
    return member.division === 'Internal dan Pengembangan' ? 'kadiv' : 'garda';
  }
  if (u.role === 'GARDA') {
    return member.division === u.assignedDivision ? 'garda' : null;
  }
  if (u.role === 'KADIV') {
    return member.division === u.division ? 'kadiv' : null;
  }
  if (u.role === 'STAFF') {
    if (member.division === u.division && member.id !== u.memberId) {
      return 'peer';
    }
    return null;
  }
  return null;
}

// Tab Switching
function switchTab(tabId) {
  state.currentTab = tabId;
  const tabs = ['dashboard', 'members', 'programs', 'cashflow', 'kalender'];

  tabs.forEach(t => {
    const section = document.getElementById(`tab-${t}`);
    const navBtn = document.getElementById(`nav-${t}`);
    const mobBtn = document.getElementById(`mob-nav-${t}`);

    if (t === tabId) {
      if (section) section.style.display = 'block';
      if (navBtn) navBtn.classList.add('active');
      if (mobBtn) mobBtn.classList.add('active');
    } else {
      if (section) section.style.display = 'none';
      if (navBtn) navBtn.classList.remove('active');
      if (mobBtn) mobBtn.classList.remove('active');
    }
  });

  if (tabId === 'dashboard') {
    renderDashboard();
  } else if (tabId === 'members') {
    renderMembersTable();
  } else if (tabId === 'programs') {
    renderProgramsTable();
  } else if (tabId === 'cashflow') {
    renderCashflow();
  } else if (tabId === 'kalender') {
    renderKalender();
  } else if (tabId === 'recommendations') {
    }
}

// Render Dashboard
function renderDashboard() {
  const elHeroMonth = document.getElementById('hero-active-month');
  if (elHeroMonth) elHeroMonth.innerText = state.activeMonth;
  const elNotice = document.getElementById('notice-text');
  if (elNotice) elNotice.innerHTML = `Periode <strong>${state.activeMonth}</strong> aktif • Penilaian <strong>Kadiv (50%)</strong>, <strong>Garda (30%)</strong>, &amp; <strong>Peer (20%)</strong>.`;
  const user = state.currentUser;

  const imbangView = document.getElementById('imbang-dashboard-view');
  const nonImbangView = document.getElementById('non-imbang-dashboard-view');
  if (user && (user.role === 'STAFF' || user.role === 'KADIV')) {
    if (imbangView) imbangView.style.display = 'none';
    if (nonImbangView) nonImbangView.style.display = 'block';
    renderNonImbangDashboard();
    renderDashboardUpcomingEvents();
    if (user.role === 'KADIV') {
      const divEval = state.members.filter(m => m.division === user.division && getMemberMonthData(m).combinedScore !== null);
      renderGradeChart(divEval);
    }
    return;
  } else {
    if (imbangView) imbangView.style.display = 'block';
    if (nonImbangView) nonImbangView.style.display = 'none';
  }
  
  // Filter anggota yang relevan dengan user saat ini
  let visibleMembers = state.members;
  if (user.role === 'KADIV') {
    visibleMembers = state.members.filter(m => m.division === user.division);
  } else if (user.role === 'GARDA') {
    visibleMembers = state.members.filter(m => m.division === user.assignedDivision);
  }

  const evaluated = visibleMembers.filter(m => {
    const data = getMemberMonthData(m);
    return data.combinedScore !== null;
  });

  const totalCount = visibleMembers.length;
  const evalCount = evaluated.length;

  document.getElementById('metric-total-members').innerText = totalCount;

  let sum = 0;
  evaluated.forEach(m => {
    sum += getMemberMonthData(m).combinedScore;
  });
  const avg = evalCount > 0 ? Number((sum / evalCount).toFixed(1)) : 0;
  document.getElementById('metric-avg-score').innerText = avg;
  document.getElementById('metric-avg-predicate').innerText = `Rata-rata Skor (${getPredicate(avg).grade})`;

  const highCount = evaluated.filter(m => getMemberMonthData(m).combinedScore >= 80).length;
  document.getElementById('metric-high-performers').innerText = highCount;

  const riskCount = evaluated.filter(m => getMemberMonthData(m).combinedScore < 70).length;
  document.getElementById('metric-needs-attention').innerText = riskCount;

  renderDivisionChart(evaluated);
  renderGradeChart(evaluated);
  renderExecutiveInsights(evaluated, avg);
  renderDashboardUpcomingEvents();
}

function renderDashboardUpcomingEvents() {
  const container = document.getElementById('dashboard-upcoming-events');
  if (!container) return;

  const today = todayStr();
  let upcoming = (state.events || [])
    .filter(ev => ev.tanggal >= today)
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .slice(0, 3);

  // Fallback: if all seeded events are in the past, show the latest 3 events so the panel is never blank
  if (upcoming.length === 0 && (state.events || []).length > 0) {
    upcoming = [...state.events]
      .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
      .slice(0, 3);
  }

  if (upcoming.length === 0) {
    container.innerHTML = `<div style="padding: 1rem; text-align: center; color: var(--text-muted); font-size: 0.78rem; background: var(--bg-page); border-radius: 16px;">
      Belum ada agenda. Klik Kalender untuk menambah jadwal.
    </div>`;
    return;
  }

  const iconStyle = (kat) => {
    if (kat === 'Deadline KPI') return { bg: 'var(--pastel-peach)', color: 'var(--pastel-peach-ink)', icon: '⏰', pillBg: 'var(--pastel-peach)', pillInk: 'var(--pastel-peach-ink)' };
    if (kat === 'Kegiatan') return { bg: 'var(--pastel-sage)', color: 'var(--pastel-sage-ink)', icon: '🎯', pillBg: 'var(--pastel-sage)', pillInk: 'var(--pastel-sage-ink)' };
    return { bg: 'var(--pastel-mist)', color: 'var(--pastel-mist-ink)', icon: '📅', pillBg: 'var(--pastel-apricot)', pillInk: 'var(--pastel-apricot-ink)' };
  };

  container.innerHTML = upcoming.map(ev => {
    const st = iconStyle(ev.kategori);
    return `
      <div class="holiday-list-row" onclick="switchTab('kalender')" style="cursor: pointer;">
        <div class="holiday-icon-box" style="background: ${st.bg}; color: ${st.color};">${st.icon}</div>
        <div class="holiday-row-body">
          <div class="holiday-row-sub">${formatTanggal(ev.tanggal)}${ev.waktu ? ' • ' + ev.waktu : ''}</div>
          <div class="holiday-row-title" title="${ev.judul}">${ev.judul}</div>
        </div>
        <span class="holiday-badge-pill" style="background: ${st.pillBg}; color: ${st.pillInk};">${ev.kategori === 'Deadline KPI' ? 'KPI' : ev.kategori}</span>
      </div>
    `;
  }).join('');
}

// Chart 1: Bar Divisi
function renderDivisionChart(evaluatedMembers) {
  const ctx = document.getElementById('chartDivisionScores');
  if (!ctx) return;

  const divisions = [
    { key: 'BPH', short: 'BPH' },
    { key: 'Internal dan Pengembangan', short: 'Internal' },
    { key: 'Eksternal', short: 'Eksternal' },
    { key: 'Bisnis dan Kemitraan', short: 'Danus' },
    { key: 'Media Branding', short: 'Media' },
    { key: 'Riset dan Teknologi', short: 'Ristek' },
    { key: 'Advokasi Kesejahteraan Mahasiswa', short: 'Adkesma' },
    { key: 'Akademik dan Prestasi', short: 'Akademik' },
    { key: 'Pengembangan Sumberdaya Mahasiswa dan Karir', short: 'PSDM' },
    { key: 'Olahraga dan Seni', short: 'Olahraga' },
    { key: 'Sosial Politik', short: 'Sospol' },
  ];

  const data = divisions.map(d => {
    const mems = state.members.filter(m => m.division === d.key);
    let s = 0, c = 0;
    mems.forEach(m => {
      const dt = getMemberMonthData(m);
      if (dt.combinedScore !== null) {
        s += dt.combinedScore;
        c++;
      }
    });
    return c > 0 ? Number((s / c).toFixed(1)) : 0;
  });

  if (state.charts.division) {
    state.charts.division.destroy();
  }

  state.charts.division = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: divisions.map(d => d.short),
      datasets: [{
        label: `Skor ${state.activeMonth}`,
        data: data,
        backgroundColor: '#C8553D',
        borderRadius: 6,
        maxBarThickness: 26,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1E293B',
          padding: 8,
          cornerRadius: 6,
          callbacks: {
            title: function(items) {
              if (items.length > 0) return divisions[items[0].dataIndex].key;
              return '';
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          grid: { color: '#F1F5F9' },
          ticks: { font: { family: 'Plus Jakarta Sans', size: 10 }, color: '#64748B' }
        },
        x: {
          grid: { display: false },
          ticks: { font: { family: 'Plus Jakarta Sans', size: 9, weight: '600' }, color: '#64748B' }
        }
      }
    }
  });
}

// Chart 2: Donut Predikat
function renderGradeChart(evaluatedMembers) {
  const ctx = document.getElementById('chartGradeDistribution');
  if (!ctx) return;

  const counts = { S: 0, A: 0, B: 0, C: 0, D: 0 };
  state.members.forEach(m => {
    const dt = getMemberMonthData(m);
    if (dt.combinedScore !== null) {
      const pred = getPredicate(dt.combinedScore);
      if (counts[pred.grade] !== undefined) counts[pred.grade]++;
    }
  });

  if (state.charts.grade) {
    state.charts.grade.destroy();
  }

  state.charts.grade = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['S (Istimewa)', 'A (Sangat Baik)', 'B (Baik)', 'C (Cukup)', 'D (Kritis)'],
      datasets: [{
        data: [counts.S, counts.A, counts.B, counts.C, counts.D],
        backgroundColor: ['#F59E0B', '#C8553D', '#10B981', '#94A3B8', '#EF4444'],
        borderWidth: 2,
        borderColor: '#FFFFFF',
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: { position: 'bottom', labels: { font: { family: 'Plus Jakarta Sans', size: 9 }, boxWidth: 8 } },
        tooltip: { backgroundColor: '#1E293B', padding: 8, cornerRadius: 6 }
      }
    }
  });
}

// Executive Insights
function renderExecutiveInsights(evaluatedMembers, avg) {
  const container = document.getElementById('dashboard-insights-container');
  if (!container) return;

  container.innerHTML = `
    <div style="background: #F8FAFC; border: 1px solid var(--border-color); border-radius: 12px; padding: 1.15rem;">
      <span style="font-size: 0.68rem; font-weight: 800; color: #065F46; background: #D1FAE5; padding: 0.2rem 0.5rem; border-radius: 4px; text-transform: uppercase;">Mekanisme Dual-Evaluator</span>
      <h4 style="font-size: 0.95rem; font-weight: 700; margin-top: 0.4rem; color: var(--text-main);">
        Sinkronisasi Nilai Kadiv, Garda & Peer
      </h4>
      <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.3rem; line-height: 1.5;">
        Pengurus dinilai oleh Ketua Divisi (50%), Garda (30%), dan Peer Evaluation (20%).
      </p>
    </div>

    <div style="background: #F8FAFC; border: 1px solid var(--border-color); border-radius: 12px; padding: 1.15rem;">
      <span style="font-size: 0.68rem; font-weight: 800; color: var(--primary-terracotta); background: var(--primary-terracotta-light); padding: 0.2rem 0.5rem; border-radius: 4px; text-transform: uppercase;">Evaluasi Internal</span>
      <h4 style="font-size: 0.95rem; font-weight: 700; margin-top: 0.4rem; color: var(--primary-terracotta);">
        Divisi Internal & Pengembangan
      </h4>
      <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.3rem; line-height: 1.5;">
        Seluruh anggota divisi Internal dinilai langsung oleh Ketua Divisi Internal (Anda) sebagai evaluator tunggal.
      </p>
    </div>
  `;
}

function generateFreshInsights() {
  renderDashboard();
  showToast('Analisis evaluasi berhasil diperbarui.');
}

// Members Table Render
function renderMembersTable() {
  const tbody = document.getElementById('members-table-body');
  const emptyState = document.getElementById('members-empty-state');
  if (!tbody) return;

  // Destroy existing mini trend charts before re-rendering DOM
  if (state.charts.rowTrends) {
    Object.values(state.charts.rowTrends).forEach(ch => {
      if (ch && typeof ch.destroy === 'function') ch.destroy();
    });
  }
  state.charts.rowTrends = {};

  const searchQuery = (document.getElementById('search-input')?.value || '').toLowerCase().trim();
  const filterDivision = document.getElementById('filter-division')?.value || 'ALL';
  const filterStatus = document.getElementById('filter-status')?.value || 'ALL';
  const user = state.currentUser;

  // Filter anggota berdasarkan hak akses user (4 Role RBAC)
  let accessibleMembers = state.members;
  if (user) {
    if (user.role === 'GARDA') {
      accessibleMembers = state.members.filter(m => m.division === user.assignedDivision);
    } else if (user.role === 'KADIV') {
      accessibleMembers = state.members.filter(m => m.division === user.division);
    } else if (user.role === 'STAFF') {
      accessibleMembers = state.members.filter(m => m.division === user.division);
    }
  }

  const filtered = accessibleMembers.filter(m => {
    const matchSearch =
      m.name.toLowerCase().includes(searchQuery) ||
      m.nim.toLowerCase().includes(searchQuery) ||
      m.division.toLowerCase().includes(searchQuery) ||
      m.role.toLowerCase().includes(searchQuery);

    const matchDivision = filterDivision === 'ALL' || m.division === filterDivision;
    const data = getMemberMonthData(m);
    let matchStatus = true;
    if (filterStatus === 'COMPLETE') matchStatus = data.isComplete;
    if (filterStatus === 'PARTIAL') matchStatus = !data.isComplete;

    return matchSearch && matchDivision && matchStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  tbody.innerHTML = filtered.map(m => {
    const data = getMemberMonthData(m);
    const pred = getPredicate(data.combinedScore);
    const evalRole = canCurrentUserEvaluate(m);
    const isSelf = user && user.role === 'STAFF' && m.id === user.memberId;

    // Badge status pengisian
    let statusBadge = '';
    if (data.isInternal) {
      statusBadge = data.kadivScore !== null
        ? `<span style="font-size: 0.7rem; font-weight: 700; color: #065F46; background: #D1FAE5; padding: 0.2rem 0.5rem; border-radius: 4px;">Dinilai Kadiv</span>`
        : `<span style="font-size: 0.7rem; font-weight: 700; color: #94A3B8; background: #F1F5F9; padding: 0.2rem 0.5rem; border-radius: 4px;">Belum Dinilai</span>`;
    } else {
      if (data.isComplete) {
        statusBadge = `<span style="font-size: 0.7rem; font-weight: 700; color: #065F46; background: #D1FAE5; padding: 0.2rem 0.5rem; border-radius: 4px;">Lengkap (Kadiv, Garda &amp; Peer)</span>`;
      } else {
        const missing = [];
        if (data.kadivScore === null) missing.push('Kadiv');
        if (data.gardaScore === null) missing.push('Garda');
        if (data.peerScore === null) missing.push('Peer');
        if (missing.length === 3) {
          statusBadge = `<span style="font-size: 0.7rem; font-weight: 700; color: #94A3B8; background: #F1F5F9; padding: 0.2rem 0.5rem; border-radius: 4px;">Belum Diisi</span>`;
        } else {
          statusBadge = `<span style="font-size: 0.7rem; font-weight: 700; color: #B45309; background: #FEF3C7; padding: 0.2rem 0.5rem; border-radius: 4px;">Kurang ${missing.join(', ')}</span>`;
        }
      }
    }

    // Tombol Aksi Penilaian
    let actionBtn = '';
    if (evalRole) {
      let isAlreadyEvaluated = false;
      if (evalRole === 'kadiv') isAlreadyEvaluated = data.kadivScore !== null;
      else if (evalRole === 'garda') isAlreadyEvaluated = data.gardaScore !== null;
      else if (evalRole === 'peer') {
        const uid = user ? (user.memberId || user.email) : 'PEER';
        isAlreadyEvaluated = data.peersList.some(p => p.evaluatorId === uid);
      }
      const btnLabel = evalRole === 'peer'
        ? (isAlreadyEvaluated ? 'Ubah Peer' : '+ Nilai Peer')
        : (evalRole === 'garda'
            ? (isAlreadyEvaluated ? 'Ubah Garda' : '+ Nilai Garda')
            : (isAlreadyEvaluated ? 'Ubah Kadiv' : '+ Nilai Kadiv'));

      actionBtn = `
        <button onclick="openEvaluationModal('${m.id}', '${evalRole}')" class="btn-clean btn-clean-primary" style="padding: 0.35rem 0.65rem; font-size: 0.75rem;">
          ${btnLabel}
        </button>
      `;
    } else if (isSelf) {
      actionBtn = `<span style="font-size: 0.72rem; color: var(--text-subtle);">Diri Sendiri</span>`;
    } else {
      actionBtn = `<span style="font-size: 0.72rem; color: var(--text-subtle);">Hanya Lihat</span>`;
    }

    const isStaffRole = user && user.role === 'STAFF';
    const uid = user ? (user.memberId || user.email) : 'PEER';
    const staffAlreadyRated = isStaffRole && data.peersList.some(p => p.evaluatorId === uid);
    const staffStatusBadge = isSelf
      ? `<span style="font-size: 0.7rem; font-weight: 700; color: var(--text-subtle); background: #F1F5F9; padding: 0.2rem 0.5rem; border-radius: 4px;">Diri Sendiri</span>`
      : (staffAlreadyRated
          ? `<span style="font-size: 0.7rem; font-weight: 700; color: #065F46; background: #D1FAE5; padding: 0.2rem 0.5rem; border-radius: 4px;">Sudah Anda Nilai</span>`
          : `<span style="font-size: 0.7rem; font-weight: 700; color: #B45309; background: #FEF3C7; padding: 0.2rem 0.5rem; border-radius: 4px;">Belum Anda Nilai</span>`);

    const hiddenCell = `<span style="color: var(--text-subtle); font-size: 0.75rem;" title="Rahasia (Khusus Kadiv &amp; Imbang)">🔒</span>`;

    return `
      <tr>
        <td>
          <div style="font-weight: 700; color: var(--text-main); font-size: 0.88rem; ${isStaffRole && !isSelf ? '' : 'cursor: pointer;'}" ${isStaffRole && !isSelf ? '' : `onclick="openDetailModal('${m.id}')"`}>
            ${m.name}
          </div>
          <div style="font-size: 0.72rem; color: var(--text-muted);">NIM: ${m.nim} • Angk. ${m.batch}</div>
        </td>
        <td>
          <div style="font-weight: 600; color: var(--text-main); font-size: 0.82rem;">${m.division}</div>
          <div style="font-size: 0.72rem; color: var(--text-muted);">${m.role}</div>
        </td>
        <td style="text-align: center; font-weight: 700; color: var(--text-main);">
          ${isStaffRole ? hiddenCell : (data.kadivScore !== null ? data.kadivScore : '<span style="color: var(--text-subtle);">-</span>')}
        </td>
        <td style="text-align: center; font-weight: 700; color: var(--primary-terracotta);">
          ${isStaffRole ? hiddenCell : (data.isInternal ? '<span style="color: var(--text-subtle); font-size: 0.75rem;">(Khusus Kadiv)</span>' : (data.gardaScore !== null ? data.gardaScore : '<span style="color: var(--text-subtle);">-</span>'))}
        </td>
        <td style="text-align: center; font-weight: 700; color: #3B82F6;">
          ${isStaffRole ? hiddenCell : (data.isInternal ? '<span style="color: var(--text-subtle); font-size: 0.75rem;">-</span>' : (data.peerScore !== null ? data.peerScore : '<span style="color: var(--text-subtle);">-</span>'))}
        </td>
        <td style="text-align: center; font-weight: 800; font-size: 1rem; color: var(--primary-terracotta);">
          ${isStaffRole ? hiddenCell : (data.combinedScore !== null ? data.combinedScore : '<span style="color: var(--text-subtle); font-size: 0.85rem;">-</span>')}
        </td>
        <td style="text-align: center;">
          ${isStaffRole
            ? hiddenCell
            : `<div style="width: 115px; height: 38px; margin: 0 auto;"><canvas id="chart-trend-${m.id}"></canvas></div>`}
        </td>
        <td style="text-align: center;">
          ${isStaffRole ? hiddenCell : (data.combinedScore !== null ? `<span class="badge-clean-grade ${pred.class}">${pred.grade}</span>` : '<span style="color: var(--text-subtle);">-</span>')}
        </td>
        <td style="text-align: center;">
          ${isStaffRole ? staffStatusBadge : statusBadge}
        </td>
        <td style="text-align: right;">
          <div style="display: inline-flex; gap: 0.35rem; align-items: center;">
            ${actionBtn}
            ${isStaffRole && !isSelf
              ? ''
              : `<button onclick="openDetailModal('${m.id}')" class="btn-clean btn-clean-outline" style="padding: 0.35rem 0.55rem; font-size: 0.75rem;" title="Lihat Rapor &amp; Grafik Lengkap">Rapor</button>`}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  // Render mini trend charts after DOM innerHTML is populated (hidden for STAFF)
  if (user && user.role === 'STAFF') return;
  const months = ['Bulan 1 (Oktober)', 'Bulan 2 (November)', 'Bulan 3 (Desember)', 'Bulan 4 (Januari)'];
  filtered.forEach(m => {
    const canvas = document.getElementById(`chart-trend-${m.id}`);
    if (!canvas) return;
    const scores = months.map(mon => {
      const d = getMemberMonthData(m, mon);
      return d.combinedScore !== null ? d.combinedScore : 0;
    });

    state.charts.rowTrends[m.id] = new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['Okt', 'Nov', 'Des', 'Jan'],
        datasets: [{
          data: scores,
          borderColor: '#C8553D',
          backgroundColor: 'rgba(200, 85, 61, 0.12)',
          borderWidth: 2,
          pointRadius: 2.5,
          pointBackgroundColor: '#C8553D',
          tension: 0.35,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            enabled: true,
            displayColors: false,
            callbacks: {
              label: (ctx) => `Skor: ${ctx.parsed.y}`
            }
          }
        },
        scales: {
          x: { display: false },
          y: { display: false, min: 40, max: 100 }
        }
      }
    });
  });
}

// Modal Form Penilaian
function openEvaluationModal(memberId, evaluatorType) {
  const member = state.members.find(m => m.id === memberId);
  if (!member) return;

  const roleType = evaluatorType || canCurrentUserEvaluate(member);
  if (!roleType) {
    showToast('Anda tidak memiliki hak akses untuk menilai anggota ini.');
    return;
  }

  document.getElementById('eval-member-id').value = member.id;
  document.getElementById('eval-evaluator-type').value = roleType;

  let roleTitle = '';
  if (roleType === 'kadiv') {
    roleTitle = member.division === 'Internal dan Pengembangan'
      ? 'FORM PENILAIAN KETUA DIVISI INTERNAL (100%)'
      : `FORM PENILAIAN KETUA DIVISI ${member.division.toUpperCase()} (BOBOT 50%)`;
  } else if (roleType === 'garda') {
    roleTitle = 'FORM PENILAIAN GARDA INTERNAL (BOBOT 30%)';
  } else {
    roleTitle = 'FORM PEER EVALUATION REKAN DIVISI (BOBOT 20%)';
  }
  document.getElementById('eval-role-badge').innerText = roleTitle;

  document.getElementById('eval-member-name').innerText = member.name;
  document.getElementById('eval-member-sub').innerText = `${member.division} • NIM: ${member.nim} • Periode: ${state.activeMonth}`;

  const monthEv = (member.evaluations && member.evaluations[state.activeMonth]) ? member.evaluations[state.activeMonth] : {};
  let currentEv = null;
  if (roleType === 'kadiv') {
    currentEv = monthEv.kadiv;
  } else if (roleType === 'garda') {
    currentEv = monthEv.garda || monthEv.pic;
  } else if (roleType === 'peer' && Array.isArray(monthEv.peers)) {
    const uid = state.currentUser ? (state.currentUser.memberId || state.currentUser.email) : 'PEER';
    currentEv = monthEv.peers.find(p => p.evaluatorId === uid) || null;
  }

  const sc = (currentEv && currentEv.scores) ? currentEv.scores : { discipline: 80, performance: 80, teamwork: 80, leadership: 80 };
  document.getElementById('input-score-discipline').value = sc.discipline;
  document.getElementById('input-score-performance').value = sc.performance;
  document.getElementById('input-score-teamwork').value = sc.teamwork;
  document.getElementById('input-score-leadership').value = sc.leadership;

  document.getElementById('eval-strengths').value = (currentEv && currentEv.strengths) ? currentEv.strengths : '';
  document.getElementById('eval-improvements').value = (currentEv && currentEv.improvements) ? currentEv.improvements : '';
  document.getElementById('eval-notes').value = (currentEv && currentEv.notes) ? currentEv.notes : '';

  updateEvalCalculations();
  document.getElementById('evaluation-modal').classList.remove('hidden');
}

function closeEvaluationModal() {
  document.getElementById('evaluation-modal').classList.add('hidden');
}

function updateEvalCalculations() {
  const disc = Number(document.getElementById('input-score-discipline').value);
  const perf = Number(document.getElementById('input-score-performance').value);
  const team = Number(document.getElementById('input-score-teamwork').value);
  const lead = Number(document.getElementById('input-score-leadership').value);

  document.getElementById('label-score-discipline').innerText = `${disc} / 100`;
  document.getElementById('label-score-performance').innerText = `${perf} / 100`;
  document.getElementById('label-score-teamwork').innerText = `${team} / 100`;
  document.getElementById('label-score-leadership').innerText = `${lead} / 100`;

  const total = (disc * 0.25) + (perf * 0.30) + (team * 0.25) + (lead * 0.20);
  const score = Number(total.toFixed(1));
  const pred = getPredicate(score);

  document.getElementById('eval-preview-score').innerText = score;
  document.getElementById('eval-preview-grade').innerText = `Predikat ${pred.grade} (${pred.label})`;
}

function saveEvaluation() {
  const memberId = document.getElementById('eval-member-id').value;
  const evaluatorType = document.getElementById('eval-evaluator-type').value; // 'kadiv', 'garda', 'peer'
  const member = state.members.find(m => m.id === memberId);
  if (!member) return;

  const disc = Number(document.getElementById('input-score-discipline').value);
  const perf = Number(document.getElementById('input-score-performance').value);
  const team = Number(document.getElementById('input-score-teamwork').value);
  const lead = Number(document.getElementById('input-score-leadership').value);

  if (!member.evaluations) member.evaluations = {};
  if (!member.evaluations[state.activeMonth]) {
    member.evaluations[state.activeMonth] = { kadiv: null, garda: null, peers: [] };
  }

  const payload = {
    evaluated: true,
    evaluatorName: state.currentUser ? state.currentUser.name : 'Evaluator',
    scores: { discipline: disc, performance: perf, teamwork: team, leadership: lead },
    strengths: document.getElementById('eval-strengths').value.trim(),
    improvements: document.getElementById('eval-improvements').value.trim(),
    notes: document.getElementById('eval-notes').value.trim(),
    timestamp: new Date().toISOString()
  };

  if (evaluatorType === 'kadiv') {
    member.evaluations[state.activeMonth].kadiv = payload;
  } else if (evaluatorType === 'garda') {
    member.evaluations[state.activeMonth].garda = payload;
  } else if (evaluatorType === 'peer') {
    if (!Array.isArray(member.evaluations[state.activeMonth].peers)) {
      member.evaluations[state.activeMonth].peers = [];
    }
    const uid = state.currentUser ? (state.currentUser.memberId || state.currentUser.email) : 'PEER';
    payload.evaluatorId = uid;
    const idx = member.evaluations[state.activeMonth].peers.findIndex(p => p.evaluatorId === uid);
    if (idx !== -1) member.evaluations[state.activeMonth].peers[idx] = payload;
    else member.evaluations[state.activeMonth].peers.push(payload);
  }

  saveData();
  closeEvaluationModal();
  renderDashboard();
  renderMembersTable();
  showToast(`Nilai ${evaluatorType.toUpperCase()} untuk ${member.name} (${state.activeMonth}) berhasil disimpan!`);
}

// Modal Rapor Detail (Bandingkan Kadiv & PIC)
function openDetailModal(memberId) {
  const u = state.currentUser;
  if (u && u.role === 'STAFF' && memberId !== u.memberId) {
    showToast('Staff biasa tidak memiliki akses untuk melihat rapor anggota lain.');
    return;
  }

  const member = state.members.find(m => m.id === memberId);
  if (!member) return;

  const data = getMemberMonthData(member);
  const pred = getPredicate(data.combinedScore);

  const elName = document.getElementById('detail-name');
  const elSub = document.getElementById('detail-sub');
  if (elName) elName.innerText = member.name;
  if (elSub) elSub.innerText = `${member.division} • ${member.role} • NIM ${member.nim} (${state.activeMonth})`;

  const elKadiv = document.getElementById('detail-score-kadiv');
  const elGarda = document.getElementById('detail-score-pic');
  const elCombined = document.getElementById('detail-score-combined');
  if (elKadiv) elKadiv.innerText = data.kadivScore !== null ? data.kadivScore : '-';
  if (elGarda) elGarda.innerText = data.isInternal ? 'N/A (Internal)' : (data.gardaScore !== null ? data.gardaScore : '-');
  if (elCombined) {
    elCombined.innerText = data.combinedScore !== null ? `${data.combinedScore} (${pred.grade})` : '-';
  }

  const strengths = data.kadivEval?.strengths || data.gardaEval?.strengths || 'Belum ada catatan kekuatan.';
  const improvements = data.kadivEval?.improvements || data.gardaEval?.improvements || 'Belum ada catatan perbaikan.';
  const notes = data.kadivEval?.notes || data.gardaEval?.notes || 'Belum ada rekomendasi tindak lanjut.';

  const elStr = document.getElementById('detail-strengths');
  const elImp = document.getElementById('detail-improvements');
  const elRoad = document.getElementById('detail-roadmap');
  if (elStr) elStr.innerText = strengths;
  if (elImp) elImp.innerText = improvements;
  if (elRoad) elRoad.innerText = notes;

  renderMemberRadarChart(member, data);
  renderMemberTrendChart(member);
  document.getElementById('detail-modal').classList.remove('hidden');
}

function renderMemberTrendChart(member) {
  const ctx = document.getElementById('chartMemberTrend');
  if (!ctx) return;
  if (state.charts.memberTrend) {
    state.charts.memberTrend.destroy();
    state.charts.memberTrend = null;
  }

  const months = ['Bulan 1 (Oktober)', 'Bulan 2 (November)', 'Bulan 3 (Desember)', 'Bulan 4 (Januari)'];
  const labels = ['Okt', 'Nov', 'Des', 'Jan'];
  const scores = months.map(m => {
    const d = getMemberMonthData(member, m);
    return d.combinedScore !== null ? d.combinedScore : 0;
  });

  state.charts.memberTrend = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Skor Akhir Bulanan',
        data: scores,
        borderColor: '#C8553D',
        backgroundColor: 'rgba(200, 85, 61, 0.12)',
        borderWidth: 2.5,
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#C8553D',
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { min: 40, max: 100, ticks: { stepSize: 20 } }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function closeDetailModal() {
  document.getElementById('detail-modal').classList.add('hidden');
}

function printMemberReport() {
  window.print();
}

// Radar Chart (Membandingkan Skor Kadiv vs PIC)
function renderMemberRadarChart(member, data) {
  const ctx = document.getElementById('memberRadarChart');
  if (!ctx) return;

  const kadivScores = (data.kadivEval && data.kadivEval.scores) ? [
    data.kadivEval.scores.discipline,
    data.kadivEval.scores.performance,
    data.kadivEval.scores.teamwork,
    data.kadivEval.scores.leadership
  ] : [0, 0, 0, 0];

  const picScores = (data.gardaEval && data.gardaEval.scores) ? [
    data.gardaEval.scores.discipline,
    data.gardaEval.scores.performance,
    data.gardaEval.scores.teamwork,
    data.gardaEval.scores.leadership
  ] : [0, 0, 0, 0];

  if (state.charts.radar) {
    state.charts.radar.destroy();
  }

  state.charts.radar = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: [
        'Kedisiplinan (25%)',
        'Kinerja (30%)',
        'Kerjasama (25%)',
        'Leadership (20%)'
      ],
      datasets: [
        {
          label: 'Penilaian Ketua Divisi',
          data: kadivScores,
          backgroundColor: 'rgba(59, 130, 246, 0.25)',
          borderColor: '#3B82F6',
          borderWidth: 2,
          pointBackgroundColor: '#3B82F6',
        },
        {
          label: 'Penilaian Garda',
          data: picScores,
          backgroundColor: 'rgba(200, 85, 61, 0.25)',
          borderColor: '#C8553D',
          borderWidth: 2,
          pointBackgroundColor: '#C8553D',
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { stepSize: 20, display: false },
          pointLabels: { font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' } }
        }
      },
      plugins: {
        legend: { position: 'bottom', labels: { font: { family: 'Plus Jakarta Sans', size: 11 } } }
      }
    }
  });
}

// Action Plan Tab
function openAddMemberModal() {
  document.getElementById('form-add-member').reset();
  document.getElementById('add-member-modal').classList.remove('hidden');
}

function closeAddMemberModal() {
  document.getElementById('add-member-modal').classList.add('hidden');
}

function handleAddMember(e) {
  e.preventDefault();
  const name = document.getElementById('new-name').value.trim();
  const nim = document.getElementById('new-nim').value.trim();
  const batch = document.getElementById('new-batch').value.trim() || '2023';
  const division = document.getElementById('new-division').value;
  const role = document.getElementById('new-role').value.trim() || 'Staff Divisi';

  const newMember = {
    id: 'M' + Date.now().toString().slice(-4),
    name,
    nim,
    batch,
    division,
    role,
    evaluations: {
      [state.activeMonth]: {
        kadiv: null,
        pic: null
      }
    }
  };

  state.members.unshift(newMember);
  saveData();
  closeAddMemberModal();
  renderDashboard();
  renderMembersTable();
  showToast(`Pengurus ${name} berhasil didaftarkan.`);
}

function handleSidebarSearch(query) {
  const q = (query || '').toLowerCase().trim();
  if (state.currentTab !== 'members') {
    switchTab('members');
  }
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.value = q;
  }
  renderMembersTable();
}

function exportDataExcel() {
  const headers = ['ID', 'Nama', 'NIM', 'Angkatan', 'Divisi', 'Jabatan', 'Bulan', 'Nilai Kadiv (50%)', 'Nilai Garda (30%)', 'Nilai Peer (20%)', 'Skor Akhir', 'Predikat'];
  
  const rows = state.members.map(m => {
    const data = getMemberMonthData(m);
    const pred = getPredicate(data.combinedScore).grade;
    return [
      `"${m.id}"`,
      `"${m.name}"`,
      `"${m.nim}"`,
      `"${m.batch}"`,
      `"${m.division}"`,
      `"${m.role}"`,
      `"${state.activeMonth}"`,
      data.kadivScore !== null ? data.kadivScore : 0,
      data.gardaScore !== null ? data.gardaScore : 0,
      data.peerScore !== null ? data.peerScore : 0,
      data.combinedScore !== null ? data.combinedScore : 0,
      `"${pred}"`
    ];
  });

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Rekap_Evaluasi_BEM_SSMI_${state.activeMonth.replace(/\s+/g, '_')}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Data evaluasi bulanan berhasil diekspor ke Excel/CSV.');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.innerText = message;
  toast.style.transform = 'translateY(0)';
  toast.style.opacity = '1';

  setTimeout(() => {
    toast.style.transform = 'translateY(120%)';
    toast.style.opacity = '0';
  }, 2600);
}


// ================================================================
// FITUR KAS & CASHFLOW + KALENDER KEGIATAN BEM SSMI
// ================================================================

// ---- DATA DEFAULT ----

const DEFAULT_CASHFLOW = [
  { id: 'CF001', kegiatan: 'Kas IMBANG', jenis: 'pemasukan', nominal: 470000, keterangan: 'Kas so far', tanggal: '2026-10-01' },
  { id: 'CF002', kegiatan: 'SSMI Graduation Batch IV', jenis: 'pengeluaran', nominal: 100000, keterangan: 'pickup kureng', tanggal: '2026-10-15' },
];

const IURAN_BULAN = ['Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov'];
const IURAN_NOMINAL = 10000;

// Seed data iuran berdasarkan anggota DEFAULT_MEMBERS divisi Internal
const DEFAULT_KAS_IURAN = {
  'M001': { Feb: true,  Mar: true,  Apr: true,  Mei: true,  Jun: true,  Jul: true,  Agu: false, Sep: true,  Okt: true,  Nov: false },
  'M002': { Feb: true,  Mar: true,  Apr: true,  Mei: false, Jun: true,  Jul: true,  Agu: true,  Sep: true,  Okt: false, Nov: false },
  'M003': { Feb: true,  Mar: false, Apr: true,  Mei: true,  Jun: false, Jul: true,  Agu: true,  Sep: false, Okt: true,  Nov: false },
  'M004': { Feb: true,  Mar: true,  Apr: false, Mei: true,  Jun: true,  Jul: false, Agu: true,  Sep: true,  Okt: true,  Nov: false },
  'M005': { Feb: false, Mar: true,  Apr: true,  Mei: true,  Jun: true,  Jul: true,  Agu: false, Sep: false, Okt: true,  Nov: false },
};

const DEFAULT_EVENTS = [
  { id: 'EV001', tanggal: '2026-11-25', judul: 'Hearing 1-on-1 Divisi Internal & Peng.', waktu: '13:00', deskripsi: 'Ruang BEM SSMI Lantai 2', kategori: 'Rapat' },
  { id: 'EV002', tanggal: '2026-11-27', judul: 'Pleno Tengah Tahun BEM SSMI', waktu: '16:00', deskripsi: 'Aula Kemahasiswaan', kategori: 'Rapat' },
  { id: 'EV003', tanggal: '2026-11-29', judul: 'Tutup Buku KPI Bulan 2 (November)', waktu: '23:59', deskripsi: 'Deadline input penilaian portal SIM-PSDM', kategori: 'Deadline KPI' },
  { id: 'EV004', tanggal: '2026-12-05', judul: 'Review Kinerja Divisi Eksternal & Danus', waktu: '10:00', deskripsi: 'Google Meet Asinkron', kategori: 'Kegiatan' },
  { id: 'EV005', tanggal: '2026-12-15', judul: 'Rapat Evaluasi Akhir Semester', waktu: '14:00', deskripsi: 'Aula Kemahasiswaan BEM SSMI', kategori: 'Rapat' },
];

// ---- STATE EXTENSION ----

state.cashflow = [];
state.kasIuran = {};
state.events = [];
state.kalenderBulan = new Date().getMonth(); // 0-based
state.kalenderTahun = new Date().getFullYear();
state.selectedDate = null;

// ---- LOAD & SAVE ----

function loadCashflow() {
  try {
    const cf = localStorage.getItem('bem_ssmi_cashflow_v1');
    state.cashflow = cf ? JSON.parse(cf) : JSON.parse(JSON.stringify(DEFAULT_CASHFLOW));
  } catch (e) {
    state.cashflow = JSON.parse(JSON.stringify(DEFAULT_CASHFLOW));
  }
  try {
    const ki = localStorage.getItem('bem_ssmi_iuran_v1');
    state.kasIuran = ki ? JSON.parse(ki) : JSON.parse(JSON.stringify(DEFAULT_KAS_IURAN));
  } catch (e) {
    state.kasIuran = JSON.parse(JSON.stringify(DEFAULT_KAS_IURAN));
  }
  try {
    const ev = localStorage.getItem('bem_ssmi_events_v1');
    state.events = ev ? JSON.parse(ev) : JSON.parse(JSON.stringify(DEFAULT_EVENTS));
  } catch (e) {
    state.events = JSON.parse(JSON.stringify(DEFAULT_EVENTS));
  }
}

function saveCashflow() {
  localStorage.setItem('bem_ssmi_cashflow_v1', JSON.stringify(state.cashflow));
}
function saveIuran() {
  localStorage.setItem('bem_ssmi_iuran_v1', JSON.stringify(state.kasIuran));
}
function saveEvents() {
  localStorage.setItem('bem_ssmi_events_v1', JSON.stringify(state.events));
}

// ---- UTILS ----

function formatRupiah(num) {
  if (num === null || num === undefined || isNaN(num)) return 'Rp0';
  return 'Rp' + Math.abs(num).toLocaleString('id-ID');
}

function formatTanggal(dateStr) {
  if (!dateStr) return '-';
  try {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch (e) {
    return dateStr;
  }
}

function formatTanggalPanjang(dateStr) {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  } catch (e) {
    return dateStr;
  }
}

function todayStr() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}

// ---- RENDER CASHFLOW ----

function renderCashflow() {
  renderCashflowSummary();
  renderTransaksiTable();
  renderKasIuranTable();
  // Show/hide tambah buttons based on role
  const isAdmin = state.currentUser && (state.currentUser.role === 'KADIV_INTERNAL' || state.currentUser.role === 'GARDA');
  const btnTx = document.getElementById('btn-tambah-transaksi');
  if (btnTx) btnTx.style.display = isAdmin ? 'inline-flex' : 'none';
  const btnJarkom = document.getElementById('btn-jarkoman-kas');
  if (btnJarkom) btnJarkom.style.display = isAdmin ? 'inline-flex' : 'none';
}

function renderCashflowSummary() {
  let totalIn = 0, totalOut = 0;
  state.cashflow.forEach(tx => {
    if (tx.jenis === 'pemasukan') totalIn += tx.nominal;
    else totalOut += tx.nominal;
  });
  const saldo = totalIn - totalOut;
  const elIn = document.getElementById('cashflow-total-in');
  const elOut = document.getElementById('cashflow-total-out');
  const elSaldo = document.getElementById('cashflow-saldo');
  if (elIn) elIn.textContent = formatRupiah(totalIn);
  if (elOut) elOut.textContent = formatRupiah(totalOut);
  if (elSaldo) elSaldo.textContent = formatRupiah(saldo);
  const elRightSaldo = document.getElementById('right-panel-kas-saldo');
  if (elRightSaldo) elRightSaldo.textContent = formatRupiah(saldo);
}

function renderTransaksiTable() {
  const tbody = document.getElementById('cashflow-table-body');
  if (!tbody) return;
  const isAdmin = state.currentUser && (state.currentUser.role === 'KADIV_INTERNAL' || state.currentUser.role === 'GARDA');

  if (state.cashflow.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 2rem; color: var(--text-muted);">Belum ada transaksi. Klik "+ Tambah Transaksi" untuk mulai mencatat.</td></tr>`;
    return;
  }

  let runningBalance = 0;
  let rows = '';
  state.cashflow.forEach((tx, i) => {
    if (tx.jenis === 'pemasukan') runningBalance += tx.nominal;
    else runningBalance -= tx.nominal;

    const inCell = tx.jenis === 'pemasukan'
      ? `<span class="amount-in">${formatRupiah(tx.nominal)}</span>`
      : `<span style="color: var(--text-subtle);">-</span>`;
    const outCell = tx.jenis === 'pengeluaran'
      ? `<span class="amount-out">${formatRupiah(tx.nominal)}</span>`
      : `<span style="color: var(--text-subtle);">-</span>`;
    const saldoColor = runningBalance >= 0 ? 'var(--accent-emerald)' : '#DC2626';

    rows += `<tr>
      <td style="color: var(--text-subtle); font-size: 0.8rem;">${i+1}</td>
      <td style="font-size: 0.8rem; color: var(--text-muted);">${formatTanggal(tx.tanggal)}</td>
      <td><span style="font-weight: 600;">${tx.kegiatan}</span></td>
      <td style="text-align: right;">${inCell}</td>
      <td style="text-align: right;">${outCell}</td>
      <td style="text-align: right; font-weight: 800; color: ${saldoColor};">${formatRupiah(runningBalance)}</td>
      <td style="font-size: 0.8rem; color: var(--text-muted);">${tx.keterangan || '-'}</td>
      <td style="text-align: center;">
        ${isAdmin
          ? `<button onclick="deleteTransaksi('${tx.id}')" style="border: none; background: #FEE2E2; color: #DC2626; border-radius: 6px; padding: 4px 8px; cursor: pointer; font-size: 0.75rem; font-weight: 700;">Hapus</button>`
          : '<span style="color: var(--text-subtle); font-size: 0.75rem;">-</span>'}
      </td>
    </tr>`;
  });
  tbody.innerHTML = rows;
}

function renderKasIuranTable() {
  const tbody = document.getElementById('iuran-table-body');
  if (!tbody) return;
  const isAdmin = state.currentUser && (state.currentUser.role === 'KADIV_INTERNAL' || state.currentUser.role === 'GARDA');

  // Get members that have iuran records (seed data or Internal members)
  const iuranMembers = state.members.filter(m => state.kasIuran[m.id] !== undefined);
  // Also include any member id in kasIuran not yet in state.members
  const memberMap = {};
  state.members.forEach(m => { memberMap[m.id] = m; });

  const allIuranIds = Object.keys(state.kasIuran);
  const rows = allIuranIds.map((mid, idx) => {
    const member = memberMap[mid];
    const name = member ? member.name : mid;
    const iuranData = state.kasIuran[mid] || {};
    let totalBulan = 0;
    IURAN_BULAN.forEach(b => { if (iuranData[b]) totalBulan++; });
    const totalRupiah = totalBulan * IURAN_NOMINAL;

    const cells = IURAN_BULAN.map(b => {
      const paid = iuranData[b] || false;
      const disabled = isAdmin ? '' : 'disabled';
      return `<td style="text-align: center;">
        <button class="iuran-check-btn ${paid ? 'paid' : 'unpaid'}" onclick="toggleIuran('${mid}', '${b}')" ${disabled} title="${paid ? 'Sudah bayar - klik untuk batal' : 'Belum bayar - klik untuk tandai lunas'}">
          ${paid ? '✓' : '×'}
        </button>
      </td>`;
    }).join('');

    return `<tr>
      <td style="color: var(--text-subtle); font-size: 0.8rem;">${idx+1}</td>
      <td><span style="font-weight: 600; font-size: 0.88rem;">${name}</span></td>
      ${cells}
      <td style="text-align: right; font-weight: 800; color: ${totalBulan >= 8 ? 'var(--accent-emerald)' : totalBulan >= 5 ? 'var(--accent-amber)' : '#DC2626'};">
        ${formatRupiah(totalRupiah)}<br>
        <span style="font-size: 0.7rem; font-weight: 600; color: var(--text-muted);">${totalBulan}/${IURAN_BULAN.length} bln</span>
      </td>
    </tr>`;
  });

  tbody.innerHTML = rows.length > 0 ? rows.join('') : `<tr><td colspan="13" style="text-align:center; padding: 2rem; color: var(--text-muted);">Belum ada data iuran anggota.</td></tr>`;
}

function toggleIuran(memberId, bulan) {
  if (!state.currentUser || (state.currentUser.role !== 'KADIV_INTERNAL' && state.currentUser.role !== 'GARDA')) {
    showToast('Hanya pengurus Divisi Internal (Imbang) yang dapat mengubah status iuran.');
    return;
  }
  if (!state.kasIuran[memberId]) state.kasIuran[memberId] = {};
  state.kasIuran[memberId][bulan] = !state.kasIuran[memberId][bulan];
  saveIuran();
  renderKasIuranTable();
  renderCashflowSummary();
}

function deleteTransaksi(id) {
  if (!state.currentUser || (state.currentUser.role !== 'KADIV_INTERNAL' && state.currentUser.role !== 'GARDA')) {
    showToast('Hanya pengurus Divisi Internal (Imbang) yang dapat menghapus transaksi.');
    return;
  }
  if (!confirm('Hapus transaksi ini dari catatan kas?')) return;
  state.cashflow = state.cashflow.filter(tx => tx.id !== id);
  saveCashflow();
  renderCashflow();
  showToast('Transaksi berhasil dihapus.');
}

function openAddTransaksiModal() {
  if (!state.currentUser || (state.currentUser.role !== 'KADIV_INTERNAL' && state.currentUser.role !== 'GARDA')) {
    showToast('Hanya pengurus Divisi Internal (Imbang) yang dapat menambah transaksi.');
    return;
  }
  document.getElementById('form-add-transaksi').reset();
  document.getElementById('transaksi-tanggal').value = todayStr();
  document.getElementById('add-transaksi-modal').classList.remove('hidden');
}

function closeAddTransaksiModal() {
  document.getElementById('add-transaksi-modal').classList.add('hidden');
}

function handleAddTransaksi(e) {
  e.preventDefault();
  const kegiatan = document.getElementById('transaksi-kegiatan').value.trim();
  const jenis = document.getElementById('transaksi-jenis').value;
  const nominal = parseInt(document.getElementById('transaksi-nominal').value) || 0;
  const tanggal = document.getElementById('transaksi-tanggal').value || todayStr();
  const keterangan = document.getElementById('transaksi-keterangan').value.trim();

  if (nominal <= 0) { alert('Nominal harus lebih dari 0.'); return; }

  const newTx = {
    id: 'CF' + Date.now(),
    kegiatan,
    jenis,
    nominal,
    tanggal,
    keterangan
  };
  state.cashflow.push(newTx);
  saveCashflow();
  closeAddTransaksiModal();
  renderCashflow();
  showToast(`Transaksi "${kegiatan}" berhasil ditambahkan.`);
}

// ---- RENDER KALENDER ----

function renderKalender() {
  const NAMA_BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const title = document.getElementById('calendar-month-year-title');
  if (title) title.textContent = `${NAMA_BULAN[state.kalenderBulan]}, ${state.kalenderTahun}`;

  const today = new Date();
  if (!state.selectedDate) {
    if (today.getMonth() === state.kalenderBulan && today.getFullYear() === state.kalenderTahun) {
      state.selectedDate = todayStr();
    } else {
      state.selectedDate = `${state.kalenderTahun}-${String(state.kalenderBulan + 1).padStart(2, '0')}-01`;
    }
  }

  renderCalendarGrid();
  renderEventPanel(state.selectedDate);
}

function renderCalendarGrid() {
  const grid = document.getElementById('calendar-cells-grid');
  if (!grid) return;

  const year = state.kalenderTahun;
  const month = state.kalenderBulan;
  const today = todayStr();

  const firstDay = new Date(year, month, 1);
  let startOffset = (firstDay.getDay() + 6) % 7; // Mon-based
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  let cells = '';
  let dayCount = 1;
  let totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  for (let i = 0; i < totalCells; i++) {
    if (i < startOffset) {
      const prevDay = daysInPrevMonth - startOffset + i + 1;
      cells += `<div class="cal-cell other-month"><span class="cal-date-tile">${prevDay}</span><div class="cal-dots-row"></div></div>`;
    } else if (dayCount > daysInMonth) {
      const nextDay = dayCount - daysInMonth;
      cells += `<div class="cal-cell other-month"><span class="cal-date-tile">${nextDay}</span><div class="cal-dots-row"></div></div>`;
      dayCount++;
    } else {
      const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(dayCount).padStart(2,'0')}`;
      const isToday = dateStr === today;
      const isSelected = dateStr === state.selectedDate;
      const dayEvents = getEventsForDate(dateStr);

      let classes = 'cal-cell';
      if (isToday) classes += ' today';
      if (isSelected) classes += ' selected';

      const dotsHtml = dayEvents.slice(0, 3).map(ev =>
        `<span class="cal-event-dot" style="background: ${getCategoryColor(ev.kategori)};"></span>`
      ).join('');

      cells += `<div class="${classes}" onclick="selectCalDate('${dateStr}')">
        <span class="cal-date-tile">${dayCount}</span>
        <div class="cal-dots-row">${dotsHtml}</div>
      </div>`;
      dayCount++;
    }
  }
  grid.innerHTML = cells;
}

function selectCalDate(dateStr) {
  state.selectedDate = dateStr;
  renderCalendarGrid();
  renderEventPanel(dateStr);
}

function renderEventPanel(dateStr) {
  const container = document.getElementById('events-list-container');
  const titleEl = document.getElementById('selected-date-title');
  if (!container) return;

  const displayDate = dateStr ? formatTanggalPanjang(dateStr) : 'Hari Ini';
  if (titleEl) titleEl.textContent = displayDate;

  const events = dateStr ? getEventsForDate(dateStr) : [];
  const isAdmin = state.currentUser && (state.currentUser.role === 'KADIV_INTERNAL' || state.currentUser.role === 'GARDA');

  if (events.length === 0) {
    container.innerHTML = `<div style="text-align: center; padding: 1.5rem 1rem; color: var(--text-muted); background: var(--bg-page); border-radius: 16px;">
      <div style="font-size: 0.85rem; font-weight: 700;">Tidak ada kegiatan di tanggal ini</div>
      <div style="font-size: 0.74rem; margin-top: 0.2rem;">Pilih tanggal bertitik warna atau tambahkan kegiatan baru.</div>
    </div>`;
    return;
  }

  const getIcon = (kat) => {
    if (kat === 'Rapat') return '👥';
    if (kat === 'Deadline KPI') return '⏰';
    if (kat === 'Kegiatan') return '🎯';
    return '📌';
  };

  container.innerHTML = events.map(ev => {
    const catClass = getCategoryClass(ev.kategori);
    return `<div class="cal-pill-event ${catClass}">
      <div class="cal-pill-left">
        <span class="cal-pill-icon">${getIcon(ev.kategori)}</span>
        <div style="min-width: 0;">
          <div class="cal-pill-title">${ev.judul}</div>
          ${ev.deskripsi ? `<div class="cal-pill-desc">${ev.deskripsi}</div>` : ''}
        </div>
      </div>
      <div class="cal-pill-right">
        <span class="cal-pill-time">${ev.waktu ? ev.waktu + ' WIB' : 'Seharian'}</span>
        ${isAdmin ? `<button onclick="deleteEvent('${ev.id}')" class="cal-pill-del" title="Hapus agenda">&times;</button>` : ''}
      </div>
    </div>`;
  }).join('');
}

function getEventsForDate(dateStr) {
  if (!dateStr) return [];
  return state.events.filter(ev => ev.tanggal === dateStr)
    .sort((a, b) => (a.waktu || '').localeCompare(b.waktu || ''));
}

function getCategoryClass(kategori) {
  if (kategori === 'Rapat') return 'cat-rapat';
  if (kategori === 'Deadline KPI') return 'cat-deadline';
  if (kategori === 'Kegiatan') return 'cat-kegiatan';
  return 'cat-lainnya';
}

function getCategoryColor(kategori) {
  if (kategori === 'Rapat') return '#3B82F6';
  if (kategori === 'Deadline KPI') return '#EF4444';
  if (kategori === 'Kegiatan') return '#10B981';
  return '#64748B';
}

function prevMonth() {
  if (state.kalenderBulan === 0) {
    state.kalenderBulan = 11;
    state.kalenderTahun--;
  } else {
    state.kalenderBulan--;
  }
  state.selectedDate = null;
  renderKalender();
}

function nextMonth() {
  if (state.kalenderBulan === 11) {
    state.kalenderBulan = 0;
    state.kalenderTahun++;
  } else {
    state.kalenderBulan++;
  }
  state.selectedDate = null;
  renderKalender();
}

function goToToday() {
  const d = new Date();
  state.kalenderBulan = d.getMonth();
  state.kalenderTahun = d.getFullYear();
  state.selectedDate = todayStr();
  renderKalender();
}

function openAddEventModal(dateStr) {
  if (!state.currentUser || (state.currentUser.role !== 'KADIV_INTERNAL' && state.currentUser.role !== 'GARDA')) {
    showToast('Hanya pengurus Divisi Internal (Imbang) yang dapat menambah kegiatan.');
    return;
  }
  document.getElementById('form-add-event').reset();
  const tanggalInput = document.getElementById('event-tanggal');
  if (tanggalInput) tanggalInput.value = dateStr || state.selectedDate || todayStr();
  document.getElementById('add-event-modal').classList.remove('hidden');
}

function closeAddEventModal() {
  document.getElementById('add-event-modal').classList.add('hidden');
}

function handleAddEvent(e) {
  e.preventDefault();
  const judul = document.getElementById('event-judul').value.trim();
  const tanggal = document.getElementById('event-tanggal').value;
  const waktu = document.getElementById('event-waktu').value;
  const kategori = document.getElementById('event-kategori').value;
  const deskripsi = document.getElementById('event-deskripsi').value.trim();

  const newEvent = {
    id: 'EV' + Date.now(),
    judul,
    tanggal,
    waktu,
    kategori,
    deskripsi
  };
  state.events.push(newEvent);
  saveEvents();
  closeAddEventModal();

  // Navigate to the month of the new event
  const d = new Date(tanggal + 'T00:00:00');
  state.kalenderBulan = d.getMonth();
  state.kalenderTahun = d.getFullYear();
  state.selectedDate = tanggal;
  renderKalender();
  showToast(`Agenda "${judul}" berhasil ditambahkan.`);
}

function deleteEvent(id) {
  if (!state.currentUser || (state.currentUser.role !== 'KADIV_INTERNAL' && state.currentUser.role !== 'GARDA')) {
    showToast('Hanya pengurus Divisi Internal (Imbang) yang dapat menghapus agenda.');
    return;
  }
  if (!confirm('Hapus agenda ini dari kalender?')) return;
  state.events = state.events.filter(ev => ev.id !== id);
  saveEvents();
  renderKalender();
  renderEventPanel(state.selectedDate);
  renderDashboardUpcomingEvents();
  showToast('Agenda berhasil dihapus.');
}


// ---- JARKOMAN TAGIHAN KAS WA ----

function openJarkomanModal() {
  if (!state.currentUser || (state.currentUser.role !== 'KADIV_INTERNAL' && state.currentUser.role !== 'GARDA')) {
    showToast('Hanya pengurus Divisi Internal (Imbang) yang dapat membuat jarkoman kas.');
    return;
  }
  generateJarkomanText();
  document.getElementById('jarkoman-modal').classList.remove('hidden');
}

function closeJarkomanModal() {
  document.getElementById('jarkoman-modal').classList.add('hidden');
}

function generateJarkomanText() {
  const filterMonth = document.getElementById('jarkoman-month-filter')?.value || 'ALL';
  const memberMap = {};
  state.members.forEach(m => { memberMap[m.id] = m; });

  const allIds = Object.keys(state.kasIuran || {});
  const unpaidLines = [];
  let totalTunggakanAll = 0;

  allIds.forEach(mid => {
    const member = memberMap[mid];
    const name = member ? member.name : mid;
    const iuranData = state.kasIuran[mid] || {};

    const targetMonths = filterMonth === 'ALL' ? IURAN_BULAN : [filterMonth];
    const unpaidMonths = targetMonths.filter(b => !iuranData[b]);

    if (unpaidMonths.length > 0) {
      const amount = unpaidMonths.length * IURAN_NOMINAL;
      totalTunggakanAll += amount;
      unpaidLines.push(`${unpaidLines.length + 1}. *${name}* — Belum: ${unpaidMonths.join(', ')} (${formatRupiah(amount)})`);
    }
  });

  const periodLabel = filterMonth === 'ALL' ? 'Periode Feb – Nov' : `Bulan ${filterMonth}`;
  let msg = '';

  if (unpaidLines.length === 0) {
    msg = `*[INFO UANG KAS BEM SSMI - ${periodLabel}]*\n\nAlhamdulillah, seluruh anggota tercatat sudah melunasi uang kas untuk ${periodLabel}. Terima kasih atas kerjasamanya! 🙌`;
  } else {
    msg = `*[REMINDER UANG KAS BEM SSMI - ${periodLabel}]*\n\n` +
      `Halo teman-teman pengurus! Berikut rekap anggota yang tercatat belum melunasi uang kas (${formatRupiah(IURAN_NOMINAL)}/bulan):\n\n` +
      unpaidLines.join('\n') +
      `\n\nTotal tagihan belum masuk: *${formatRupiah(totalTunggakanAll)}*\n` +
      `Mohon segera melakukan pembayaran dan konfirmasi ke bendahara/Divisi Internal ya. Terima kasih! 🙏`;
  }

  const textarea = document.getElementById('jarkoman-preview-text');
  if (textarea) textarea.value = msg;
}

function copyJarkomanText() {
  const textarea = document.getElementById('jarkoman-preview-text');
  if (!textarea) return;
  navigator.clipboard.writeText(textarea.value).then(() => {
    showToast('Teks jarkoman berhasil disalin ke clipboard!');
  }).catch(() => {
    textarea.select();
    document.execCommand('copy');
    showToast('Teks jarkoman berhasil disalin!');
  });
}

function sendJarkomanWA() {
  const text = document.getElementById('jarkoman-preview-text')?.value || '';
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// ================================================================
// CUSTOM BANNER & FOTO PROFIL (LOCAL FILE UPLOAD + COMPRESSION)
// ================================================================

function resizeImageToDataUrl(file, maxWidth, maxHeight, quality, callback) {
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = new Image();
    img.onload = function() {
      let w = img.width;
      let h = img.height;
      const ratio = Math.min(maxWidth / w, maxHeight / h, 1);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      callback(dataUrl);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function handleBannerUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('Mohon pilih file gambar (JPG, PNG, WebP).');
    return;
  }

  resizeImageToDataUrl(file, 1200, 600, 0.82, (dataUrl) => {
    try {
      localStorage.setItem('imbang_custom_banner_v1', dataUrl);
      applyCustomMedia();
      showToast('Banner homepage berhasil diperbarui!');
    } catch (e) {
      showToast('Ukuran gambar terlalu besar untuk disimpan di browser.');
    }
  });
  event.target.value = '';
}

function resetCustomBanner() {
  localStorage.removeItem('imbang_custom_banner_v1');
  applyCustomMedia();
  showToast('Banner dikembalikan ke tampilan default.');
}

function handleAvatarUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('Mohon pilih file gambar (JPG, PNG, WebP).');
    return;
  }

  const userKey = state.currentUser ? state.currentUser.email : 'default';
  resizeImageToDataUrl(file, 300, 300, 0.85, (dataUrl) => {
    try {
      const saved = JSON.parse(localStorage.getItem('imbang_custom_avatars_v1') || '{}');
      saved[userKey] = dataUrl;
      localStorage.setItem('imbang_custom_avatars_v1', JSON.stringify(saved));
      applyCustomMedia();
      showToast('Foto profil berhasil diperbarui!');
    } catch (e) {
      showToast('Gagal menyimpan foto profil (penyimpanan penuh).');
    }
  });
  event.target.value = '';
}

function applyCustomMedia() {
  // 1. Custom Banner
  const bannerData = localStorage.getItem('imbang_custom_banner_v1');
  const bannerImg = document.getElementById('hero-custom-banner-img');
  const resetBtn = document.getElementById('btn-reset-banner');
  if (bannerImg) {
    if (bannerData) {
      bannerImg.src = bannerData;
      bannerImg.style.display = 'block';
      if (resetBtn) resetBtn.style.display = 'inline-flex';
    } else {
      bannerImg.removeAttribute('src');
      bannerImg.style.display = 'none';
      if (resetBtn) resetBtn.style.display = 'none';
    }
  }

  // 2. Custom Profile Avatar (per user email)
  const elAvatar = document.getElementById('user-avatar-display');
  if (elAvatar && state.currentUser) {
    const saved = JSON.parse(localStorage.getItem('imbang_custom_avatars_v1') || '{}');
    const avatarUrl = saved[state.currentUser.email];
    if (avatarUrl) {
      elAvatar.innerHTML = `<img src="${avatarUrl}" alt="${state.currentUser.name}">`;
    } else {
      const words = state.currentUser.name.trim().split(/\s+/);
      elAvatar.innerText = words.length > 1
        ? (words[0][0] + words[1][0]).toUpperCase()
        : state.currentUser.name.slice(0, 2).toUpperCase();
    }
  }
}

// ================================================================
// FORM PENILAIAN PROGRAM KERJA
// ================================================================

const DEFAULT_PROGRAMS = [
  {
    id: 'PRG001',
    name: 'SSMI Graduation Batch IV',
    division: 'Internal dan Pengembangan',
    description: 'Apresiasi wisudawan & dokumentasi kelulusan',
    evaluated: true,
    scores: { plan: 88, exec: 85, impact: 92, report: 86 },
    notes: 'Antusiasme peserta tinggi, koordinasi logistik bisa dipercepat.'
  },
  {
    id: 'PRG002',
    name: 'Welpart & Bukber BEM SSMI',
    division: 'Eksternal',
    description: 'Welcoming party dan buka bersama seluruh pengurus',
    evaluated: true,
    scores: { plan: 84, exec: 82, impact: 90, report: 80 },
    notes: 'Acara berjalan hangat dan mempererat hubungan antar divisi.'
  },
  {
    id: 'PRG003',
    name: 'Ristek Innovation Talk',
    division: 'Riset dan Teknologi',
    description: 'Seminar teknologi & workshop riset mahasiswa',
    evaluated: true,
    scores: { plan: 90, exec: 86, impact: 85, report: 88 },
    notes: 'Materi sangat relevan, publikasi bisa dimulai lebih awal.'
  }
];

state.programs = [];

function loadPrograms() {
  try {
    const saved = localStorage.getItem('imbang_programs_v1');
    state.programs = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_PROGRAMS));
  } catch (e) {
    state.programs = JSON.parse(JSON.stringify(DEFAULT_PROGRAMS));
  }
}

function savePrograms() {
  localStorage.setItem('imbang_programs_v1', JSON.stringify(state.programs));
}

function calcProgramScore(sc) {
  if (!sc) return null;
  return Number(((sc.plan * 0.25) + (sc.exec * 0.30) + (sc.impact * 0.25) + (sc.report * 0.20)).toFixed(1));
}

function renderProgramsTable() {
  const tbody = document.getElementById('programs-table-body');
  if (!tbody) return;
  const u = state.currentUser;
  const isImbang = u && (u.role === 'KADIV_INTERNAL' || u.role === 'GARDA');
  const filterDiv = document.getElementById('filter-program-division')?.value || 'ALL';

  const btnAdd = document.getElementById('btn-tambah-program');
  if (btnAdd) btnAdd.style.display = isImbang ? 'inline-flex' : 'none';

  const list = state.programs.filter(p => {
    if (u && u.role === 'KADIV' && p.division !== u.division) return false;
    if (filterDiv !== 'ALL' && p.division !== filterDiv) return false;
    return true;
  });

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding: 2rem; color: var(--text-muted);">Belum ada program kerja. Klik "+ Tambah Program" untuk menambahkan.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(p => {
    const score = p.evaluated ? calcProgramScore(p.scores) : null;
    const pred = getPredicate(score);
    return `<tr>
      <td>
        <div style="font-weight: 700; color: var(--text-main);">${p.name}</div>
        <div style="font-size: 0.72rem; color: var(--text-muted);">${p.description || '-'}</div>
      </td>
      <td style="font-size: 0.8rem; font-weight: 600;">${p.division}</td>
      <td style="text-align: center; font-weight: 700;">${p.evaluated ? p.scores.plan : '-'}</td>
      <td style="text-align: center; font-weight: 700;">${p.evaluated ? p.scores.exec : '-'}</td>
      <td style="text-align: center; font-weight: 700;">${p.evaluated ? p.scores.impact : '-'}</td>
      <td style="text-align: center; font-weight: 700;">${p.evaluated ? p.scores.report : '-'}</td>
      <td style="text-align: center; font-weight: 800; color: var(--primary-terracotta);">${score !== null ? score : '-'}</td>
      <td style="text-align: center;">${score !== null ? `<span class="badge-clean-grade ${pred.class}">${pred.grade}</span>` : '-'}</td>
      <td style="text-align: right; white-space: nowrap;">
        <button onclick="openProgramEvalModal('${p.id}')" class="btn-clean btn-clean-primary" style="padding: 0.35rem 0.65rem; font-size: 0.74rem;">${p.evaluated ? 'Ubah Nilai' : '+ Nilai'}</button>
        ${isImbang ? `<button onclick="deleteProgram('${p.id}')" style="margin-left: 0.3rem; border: none; background: #FEE2E2; color: #DC2626; border-radius: 999px; padding: 0.35rem 0.65rem; cursor: pointer; font-size: 0.74rem; font-weight: 700;">Hapus</button>` : ''}
      </td>
    </tr>`;
  }).join('');
}

function openAddProgramModal() {
  document.getElementById('form-add-program').reset();
  document.getElementById('add-program-modal').classList.remove('hidden');
}

function closeAddProgramModal() {
  document.getElementById('add-program-modal').classList.add('hidden');
}

function handleAddProgram(e) {
  e.preventDefault();
  const name = document.getElementById('prog-name').value.trim();
  const division = document.getElementById('prog-division').value;
  const description = document.getElementById('prog-desc').value.trim();
  state.programs.unshift({
    id: 'PRG' + Date.now(),
    name,
    division,
    description,
    evaluated: false,
    scores: { plan: 80, exec: 80, impact: 80, report: 80 },
    notes: ''
  });
  savePrograms();
  closeAddProgramModal();
  renderProgramsTable();
  showToast(`Program "${name}" berhasil ditambahkan.`);
}

function openProgramEvalModal(progId) {
  const p = state.programs.find(x => x.id === progId);
  if (!p) return;
  document.getElementById('prog-eval-id').value = p.id;
  document.getElementById('prog-eval-title').innerText = p.name;
  document.getElementById('prog-eval-sub').innerText = `${p.division} • ${p.description || ''}`;
  const sc = p.scores || { plan: 80, exec: 80, impact: 80, report: 80 };
  document.getElementById('in-prog-plan').value = sc.plan;
  document.getElementById('in-prog-exec').value = sc.exec;
  document.getElementById('in-prog-impact').value = sc.impact;
  document.getElementById('in-prog-report').value = sc.report;
  document.getElementById('in-prog-notes').value = p.notes || '';
  updateProgramEvalPreview();
  document.getElementById('program-eval-modal').classList.remove('hidden');
}

function closeProgramEvalModal() {
  document.getElementById('program-eval-modal').classList.add('hidden');
}

function updateProgramEvalPreview() {
  const plan = Number(document.getElementById('in-prog-plan').value);
  const exec = Number(document.getElementById('in-prog-exec').value);
  const impact = Number(document.getElementById('in-prog-impact').value);
  const report = Number(document.getElementById('in-prog-report').value);
  document.getElementById('lbl-prog-plan').innerText = `${plan} / 100`;
  document.getElementById('lbl-prog-exec').innerText = `${exec} / 100`;
  document.getElementById('lbl-prog-impact').innerText = `${impact} / 100`;
  document.getElementById('lbl-prog-report').innerText = `${report} / 100`;
  const sc = calcProgramScore({ plan, exec, impact, report });
  const pred = getPredicate(sc);
  document.getElementById('prog-preview-score').innerText = `${sc} (${pred.grade})`;
}

function saveProgramEvaluation(e) {
  e.preventDefault();
  const id = document.getElementById('prog-eval-id').value;
  const p = state.programs.find(x => x.id === id);
  if (!p) return;
  p.evaluated = true;
  p.scores = {
    plan: Number(document.getElementById('in-prog-plan').value),
    exec: Number(document.getElementById('in-prog-exec').value),
    impact: Number(document.getElementById('in-prog-impact').value),
    report: Number(document.getElementById('in-prog-report').value)
  };
  p.notes = document.getElementById('in-prog-notes').value.trim();
  savePrograms();
  closeProgramEvalModal();
  renderProgramsTable();
  showToast(`Penilaian program "${p.name}" berhasil disimpan!`);
}

function deleteProgram(id) {
  if (!confirm('Hapus program ini dari daftar?')) return;
  state.programs = state.programs.filter(x => x.id !== id);
  savePrograms();
  renderProgramsTable();
  showToast('Program berhasil dihapus.');
}

// ================================================================
// PWA SERVICE WORKER & 1-TAP INSTALL HANDLER
// ================================================================
let deferredPwaPrompt = null;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('SW registration skipped:', err);
    });
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPwaPrompt = e;
  const installBtn = document.getElementById('btn-install-pwa');
  if (installBtn) installBtn.style.display = 'inline-flex';
});

window.addEventListener('appinstalled', () => {
  deferredPwaPrompt = null;
  const installBtn = document.getElementById('btn-install-pwa');
  if (installBtn) installBtn.style.display = 'none';
  showToast('Imbang Portal berhasil di-install sebagai aplikasi!');
});

function installPwaApp() {
  if (!deferredPwaPrompt) {
    showToast('Gunakan menu browser "Add to Home Screen" untuk install.');
    return;
  }
  deferredPwaPrompt.prompt();
  deferredPwaPrompt.userChoice.then(() => {
    deferredPwaPrompt = null;
    const installBtn = document.getElementById('btn-install-pwa');
    if (installBtn) installBtn.style.display = 'none';
  });
}

// ================================================================
// DEDICATED DASHBOARD FOR NON-IMBANG (STAFF & KADIV)
// ================================================================

function renderNonImbangDashboard() {
  const container = document.getElementById('non-imbang-dashboard-view');
  const u = state.currentUser;
  if (!container || !u) return;

  if (state.charts.nonImbangMain) {
    state.charts.nonImbangMain.destroy();
    state.charts.nonImbangMain = null;
  }

  const nick = u.nickname || u.name.split(' ')[0];
  const months = ['Bulan 1 (Oktober)', 'Bulan 2 (November)', 'Bulan 3 (Desember)', 'Bulan 4 (Januari)'];

  if (u.role === 'STAFF') {
    const uid = u.memberId || u.email;
    const teammates = state.members.filter(m => m.division === u.division && m.id !== u.memberId);
    const ratedCount = teammates.filter(m => {
      const d = getMemberMonthData(m);
      return d.peersList.some(p => p.evaluatorId === uid);
    }).length;
    const pct = teammates.length > 0 ? Math.round((ratedCount / teammates.length) * 100) : 100;

    const selfMember = state.members.find(m => m.id === u.memberId);
    const selfData = selfMember ? getMemberMonthData(selfMember) : null;
    const selfPred = selfData ? getPredicate(selfData.combinedScore) : { grade: '-', class: 'badge-grade-C' };

    const peerCardsHtml = teammates.map(m => {
      const d = getMemberMonthData(m);
      const done = d.peersList.some(p => p.evaluatorId === uid);
      const init = m.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
      return `
        <div class="ni-peer-card">
          <div class="ni-peer-top">
            <div class="ni-mini-avatar">${init}</div>
            <div style="min-width: 0; flex: 1;">
              <div style="font-size: 0.84rem; font-weight: 800; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${m.name}</div>
              <div style="font-size: 0.7rem; color: var(--text-muted);">${m.role}</div>
            </div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
            <span style="font-size: 0.68rem; font-weight: 700; padding: 0.2rem 0.55rem; border-radius: 999px; background: ${done ? 'var(--pastel-sage)' : 'var(--pastel-apricot)'}; color: ${done ? 'var(--pastel-sage-ink)' : 'var(--pastel-apricot-ink)'};">
              ${done ? '✓ Sudah Dinilai' : 'Belum Dinilai'}
            </span>
            <button onclick="openEvaluationModal('${m.id}', 'peer')" class="btn-clean ${done ? 'btn-clean-outline' : 'btn-clean-primary'}" style="padding: 0.32rem 0.7rem; font-size: 0.72rem;">
              ${done ? 'Ubah Peer' : '+ Nilai Peer'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="ni-hero-banner">
        <div>
          <div class="ni-hero-kicker">${state.activeMonth} • Portal Staff ${u.division}</div>
          <div class="ni-hero-title">Halo, ${nick} 👋</div>
          <div class="ni-hero-sub">Selesaikan Peer Evaluation rekan satu divisimu &amp; pantau perkembangan performa pribadimu di sini.</div>
        </div>
        <div class="ni-hero-actions">
          <button onclick="switchTab('members')" class="hero-cta-btn">Daftar Lengkap →</button>
        </div>
      </div>

      <div class="clean-card" style="margin-bottom: 1.15rem;">
        <div class="card-header-clean" style="margin-bottom: 0.35rem;">
          <div class="card-title-clean">Progres Peer Evaluation Divisi ${u.division}</div>
          <span style="font-size: 0.75rem; font-weight: 800; color: var(--primary-terracotta); background: var(--primary-terracotta-light); padding: 0.25rem 0.7rem; border-radius: 999px;">${ratedCount} / ${teammates.length} Rekan (${pct}%)</span>
        </div>
        <div class="ni-progress-bar-track">
          <div class="ni-progress-bar-fill" style="width: ${pct}%;"></div>
        </div>
        <div class="ni-peer-grid">
          ${peerCardsHtml || '<div style="font-size:0.8rem; color:var(--text-muted);">Belum ada rekan satu divisi yang terdaftar.</div>'}
        </div>
      </div>

      ${selfMember ? `
      <div class="clean-card">
        <div class="card-header-clean">
          <div class="card-title-clean">Rapor &amp; Tren Performa Pribadi (${state.activeMonth})</div>
          <button onclick="openDetailModal('${selfMember.id}')" class="btn-clean btn-clean-outline" style="font-size: 0.72rem; padding: 0.3rem 0.7rem;">Lihat Rapor Lengkap</button>
        </div>
        <div class="ni-self-grid">
          <div class="ni-score-box">
            <div style="font-size: 0.7rem; font-weight: 800; color: var(--text-muted); text-transform: uppercase;">Skor Akhir Kamu</div>
            <div class="ni-score-big">${selfData.combinedScore !== null ? selfData.combinedScore : '-'}</div>
            <span class="badge-clean-grade ${selfPred.class}" style="margin-top: 0.2rem;">Predikat ${selfPred.grade}</span>
            <div style="font-size: 0.7rem; color: var(--text-muted); margin-top: 0.3rem;">Nilai pribadi bersifat rahasia</div>
          </div>
          <div style="background: var(--bg-page); border-radius: 18px; padding: 0.85rem 1rem;">
            <div style="font-size: 0.75rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.45rem;">Tren Performa Bulanan Kamu (Okt – Jan)</div>
            <div style="height: 155px;">
              <canvas id="chartNonImbangMain"></canvas>
            </div>
          </div>
        </div>
      </div>` : ''}
    `;

    if (selfMember) {
      const ctx = document.getElementById('chartNonImbangMain');
      if (ctx) {
        const scores = months.map(mon => {
          const d = getMemberMonthData(selfMember, mon);
          return d.combinedScore !== null ? d.combinedScore : 0;
        });
        state.charts.nonImbangMain = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Okt', 'Nov', 'Des', 'Jan'],
            datasets: [{
              label: 'Skor Kamu',
              data: scores,
              borderColor: '#C8553D',
              backgroundColor: 'rgba(200, 85, 61, 0.14)',
              borderWidth: 2.5,
              tension: 0.35,
              fill: true,
              pointRadius: 4,
              pointBackgroundColor: '#C8553D'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { min: 40, max: 100, ticks: { stepSize: 20 } } },
            plugins: { legend: { display: false } }
          }
        });
      }
    }
    return;
  }

  // KADIV (Non-Imbang) Dashboard
  const divMembers = state.members.filter(m => m.division === u.division);
  const ratedKadiv = divMembers.filter(m => getMemberMonthData(m).kadivScore !== null).length;
  const evaluated = divMembers.filter(m => getMemberMonthData(m).combinedScore !== null);
  const avgDiv = evaluated.length > 0
    ? Number((evaluated.reduce((acc, m) => acc + getMemberMonthData(m).combinedScore, 0) / evaluated.length).toFixed(1))
    : 0;
  const watchCount = evaluated.filter(m => getMemberMonthData(m).combinedScore < 70).length;

  const quickRows = divMembers.map(m => {
    const d = getMemberMonthData(m);
    const pred = getPredicate(d.combinedScore);
    const init = m.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
    return `
      <div class="holiday-list-row" style="background: var(--bg-page); border-radius: 14px; padding: 0.65rem 0.8rem; margin-bottom: 0.5rem;">
        <div class="ni-mini-avatar">${init}</div>
        <div class="holiday-row-body">
          <div class="holiday-row-title">${m.name}</div>
          <div class="holiday-row-sub">${m.role} • Kadiv: <strong>${d.kadivScore ?? '-'}</strong> • Akhir: <strong style="color:var(--primary-terracotta);">${d.combinedScore ?? '-'}</strong></div>
        </div>
        <span class="badge-clean-grade ${pred.class}" style="margin-right: 0.25rem;">${pred.grade}</span>
        <button onclick="openEvaluationModal('${m.id}', 'kadiv')" class="btn-clean btn-clean-primary" style="padding: 0.3rem 0.65rem; font-size: 0.72rem;">${d.kadivScore !== null ? 'Ubah' : '+ Nilai'}</button>
        <button onclick="openDetailModal('${m.id}')" class="btn-clean btn-clean-outline" style="padding: 0.3rem 0.6rem; font-size: 0.72rem;">Rapor</button>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="ni-hero-banner">
      <div>
        <div class="ni-hero-kicker">${state.activeMonth} • Dashboard Ketua Divisi</div>
        <div class="ni-hero-title">Halo, ${nick} 👋</div>
        <div class="ni-hero-sub">Kelola penilaian anggota &amp; evaluasi program kerja khusus Divisi <strong>${u.division}</strong>.</div>
      </div>
      <div class="ni-hero-actions">
        <button onclick="switchTab('members')" class="hero-cta-btn">Penilaian Staf</button>
        <button onclick="switchTab('programs')" class="hero-cta-btn" style="background: rgba(255,255,255,0.2); color: #FFF; border: 1px solid rgba(255,255,255,0.45);">Program Kerja</button>
      </div>
    </div>

    <div class="ni-stat-grid">
      <div class="pastel-stat-tile pastel-tile-sage">
        <div class="pastel-tile-icon">👥</div>
        <div><div class="pastel-tile-val">${divMembers.length}</div><div class="pastel-tile-label">Total Staf</div></div>
      </div>
      <div class="pastel-stat-tile pastel-tile-peach">
        <div class="pastel-tile-icon">📈</div>
        <div><div class="pastel-tile-val">${avgDiv}</div><div class="pastel-tile-label">Rata-rata Divisi</div></div>
      </div>
      <div class="pastel-stat-tile pastel-tile-apricot">
        <div class="pastel-tile-icon">✅</div>
        <div><div class="pastel-tile-val">${ratedKadiv}/${divMembers.length}</div><div class="pastel-tile-label">Dinilai Kadiv</div></div>
      </div>
      <div class="pastel-stat-tile pastel-tile-mist">
        <div class="pastel-tile-icon">👀</div>
        <div><div class="pastel-tile-val">${watchCount}</div><div class="pastel-tile-label">Perlu Dipantau</div></div>
      </div>
    </div>

    <div class="clean-card" style="margin-bottom: 1.15rem;">
      <div class="card-header-clean">
        <div class="card-title-clean">Perbandingan Skor Anggota Divisi ${u.division}</div>
        <span style="font-size: 0.72rem; font-weight: 700; color: var(--primary-terracotta); background: var(--primary-terracotta-light); padding: 0.25rem 0.65rem; border-radius: 999px;">${state.activeMonth}</span>
      </div>
      <div style="height: 220px;">
        <canvas id="chartNonImbangMain"></canvas>
      </div>
    </div>

    <div class="clean-card">
      <div class="card-header-clean">
        <div class="card-title-clean">Aksi Cepat Penilaian Staf ${u.division}</div>
        <a onclick="switchTab('members')" class="card-link-clean">Buka Tabel Lengkap →</a>
      </div>
      <div>${quickRows}</div>
    </div>
  `;

  const ctx = document.getElementById('chartNonImbangMain');
  if (ctx && divMembers.length > 0) {
    state.charts.nonImbangMain = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: divMembers.map(m => m.name.split(' ')[0]),
        datasets: [{
          label: 'Skor Akhir',
          data: divMembers.map(m => getMemberMonthData(m).combinedScore || 0),
          backgroundColor: '#C8553D',
          borderRadius: 10,
          barThickness: 32
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, max: 100 } },
        plugins: { legend: { display: false } }
      }
    });
  }
}
