import type { AccountStatus, RegisterableRole, UserRole } from '../types';

export type Language = 'ID' | 'EN' | 'ZH';

export interface LanguageOption {
  code: Language;
  flag: string;
  label: string;
  fullName: string;
  locale: string;
  htmlLang: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'ID',
    flag: '🇮🇩',
    label: 'ID',
    fullName: 'Bahasa Indonesia',
    locale: 'id-ID',
    htmlLang: 'id',
  },
  {
    code: 'EN',
    flag: '🇬🇧',
    label: 'EN',
    fullName: 'English',
    locale: 'en-US',
    htmlLang: 'en',
  },
  {
    code: 'ZH',
    flag: '🇨🇳',
    label: '中文',
    fullName: '中文',
    locale: 'zh-CN',
    htmlLang: 'zh',
  },
];

export const ROLE_LABELS_MAP: Record<Language, Record<UserRole, string>> = {
  ID: {
    ADMIN: 'Admin Sistem',
    PRODUSEN: 'Produsen Benih',
    REGULATOR: 'Regulator',
    DISTRIBUTOR: 'Distributor',
    FARMER: 'Petani / Pekebun',
  },
  EN: {
    ADMIN: 'System Admin',
    PRODUSEN: 'Seed Producer',
    REGULATOR: 'Regulator',
    DISTRIBUTOR: 'Distributor',
    FARMER: 'Farmer / Planter',
  },
  ZH: {
    ADMIN: '系统管理员',
    PRODUSEN: '种苗生产商',
    REGULATOR: '监管机构',
    DISTRIBUTOR: '分销商',
    FARMER: '种植户 / 农户',
  },
};

export const ROLE_DESCRIPTIONS_MAP: Record<Language, Record<RegisterableRole, string>> = {
  ID: {
    PRODUSEN: 'Mendaftarkan batch bibit unggul dari pembibitan dan memulai distribusi.',
    REGULATOR: 'Memverifikasi kelayakan mutu dan menerbitkan persetujuan sertifikat.',
    DISTRIBUTOR: 'Menerima dan meneruskan kepemilikan batch bibit ke rantai berikutnya.',
    FARMER: 'Mencatat lokasi penanaman aktual lengkap dengan koordinat GPS lahan.',
  },
  EN: {
    PRODUSEN: 'Registers certified nursery seedling batches and initiates distribution.',
    REGULATOR: 'Verifies seed quality compliance and issues official certificate approvals.',
    DISTRIBUTOR: 'Receives and transfers seedling batch ownership along the supply chain.',
    FARMER: 'Records actual field planting locations complete with GPS coordinates.',
  },
  ZH: {
    PRODUSEN: '登记来自育苗场的优质油棕种苗批次并发起流转分发。',
    REGULATOR: '审核种苗质量合规性并签发官方认证证书。',
    DISTRIBUTOR: '接收种苗批次并向下一供应链节点转移所有权。',
    FARMER: '记录实际田间定植位置及地块 GPS 坐标。',
  },
};

export const BATCH_STATUS_LABELS: Record<Language, Record<string, string>> = {
  ID: {
    DRAFT: 'DRAF',
    SUBMITTED: 'DIAJUKAN',
    REGISTERED: 'TERDAFTAR',
    CERTIFIED: 'TERSERTIFIKASI',
    REJECTED: 'DITOLAK',
    DISTRIBUTED: 'TERDISTRIBUSI',
    PLANTED: 'TERTANAM',
  },
  EN: {
    DRAFT: 'DRAFT',
    SUBMITTED: 'SUBMITTED',
    REGISTERED: 'REGISTERED',
    CERTIFIED: 'CERTIFIED',
    REJECTED: 'REJECTED',
    DISTRIBUTED: 'DISTRIBUTED',
    PLANTED: 'PLANTED',
  },
  ZH: {
    DRAFT: '草稿',
    SUBMITTED: '已提交',
    REGISTERED: '已登记',
    CERTIFIED: '已认证',
    REJECTED: '已驳回',
    DISTRIBUTED: '已分销',
    PLANTED: '已种植',
  },
};

export const ACCOUNT_STATUS_LABELS: Record<Language, Record<AccountStatus, string>> = {
  ID: {
    PENDING: 'Menunggu',
    APPROVED: 'Disetujui',
    REJECTED: 'Ditolak',
  },
  EN: {
    PENDING: 'Pending',
    APPROVED: 'Approved',
    REJECTED: 'Rejected',
  },
  ZH: {
    PENDING: '待审核',
    APPROVED: '已批准',
    REJECTED: '已拒绝',
  },
};

export interface Translations {
  common: {
    appName: string;
    loading: string;
    retry: string;
    reload: string;
    cancel: string;
    close: string;
    back: string;
    home: string;
    dashboard: string;
    openDashboard: string;
    login: string;
    register: string;
    logout: string;
    search: string;
    open: string;
    all: string;
    select: string;
    status: string;
    actions: string;
    units: string;
    seedlings: string;
    selectedCount: string;
    batchId: string;
    seedId: string;
    variety: string;
    certNumber: string;
    nurseryDate: string;
    currentOwner: string;
    originalOwner: string;
    passport: string;
    closeDialog: string;
    closeNotice: string;
    languageLabel: string;
  };
  header: {
    workflow: string;
    roles: string;
    checkPassport: string;
    login: string;
    registerAccount: string;
    dashboard: string;
    openNav: string;
    closeNav: string;
  };
  footer: {
    tagline: string;
    workflow: string;
    userRoles: string;
    publicPassport: string;
    login: string;
    register: string;
    rights: string;
    networkNote: string;
  };
  map: {
    landLabel: string;
    viewPassport: string;
    emptyDefault: string;
  };
  landing: {
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    searchTitle: string;
    searchHint: string;
    searchPlaceholder: string;
    searchBtn: string;
    searchError: string;
    goDashboard: string;
    requestNewAccount: string;
    heroCaptionTag: string;
    heroCaptionText: string;
    heroImageAlt: string;
    heroFallback: string;
    lifecycleTitle: string;
    lifecycleSubtitle: string;
    steps: Array<{
      number: string;
      statusKey: string;
      title: string;
      description: string;
    }>;
    auditCardTitle: string;
    auditCardDesc: string;
    auditImageAlt: string;
    auditFallback: string;
    geoCardTitle: string;
    geoCardDesc: string;
    geoImageAlt: string;
    geoFallback: string;
    rolesTitle: string;
    rolesSubtitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaLogin: string;
    ctaRegister: string;
  };
  login: {
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    submit: string;
    submitting: string;
    noAccount: string;
    registerNow: string;
    errRequired: string;
    errIncomplete: string;
    errGeneric: string;
    sideTitle: string;
    sideSubtitle: string;
    sideImageAlt: string;
  };
  register: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    roleLabel: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    submit: string;
    submitting: string;
    hasAccount: string;
    loginHere: string;
    errRequired: string;
    errPasswordMin: string;
    errGeneric: string;
    successTitle: string;
    successDefaultMsg: string;
    summaryName: string;
    summaryEmail: string;
    summaryRole: string;
    summaryOrg: string;
    successHint: string;
    goLogin: string;
    backHome: string;
    sideTitle: string;
    sideSubtitle: string;
    sideImageAlt: string;
  };
  passport: {
    backToDashboard: string;
    backToHome: string;
    searchPlaceholder: string;
    searchAria: string;
    searchBtn: string;
    errInvalidId: string;
    errFetch: string;
    errTitle: string;
    codePrefix: string;
    highlightedBadge: string;
    partOfBatch: string;
    seedCertLabel: string;
    notIssuedYet: string;
    currentOwnerLabel: string;
    gpsLabel: string;
    notPlantedYet: string;
    cardEyebrow: string;
    qrAlt: string;
    qrUnavailable: string;
    qrHint: string;
    downloadQr: string;
    copyLink: string;
    copied: string;
    batchCertLabel: string;
    issuedPerSeed: string;
    nurseryDateLabel: string;
    ownerBatchLabel: string;
    quantityLabel: string;
    initialSeedlings: string;
    qualityNotesLabel: string;
    noQualityNotes: string;
    mapTitle: string;
    seedsSectionTitle: string;
    seedsSectionSubtitle: string;
    seedsUnitCount: string;
    colSeedId: string;
    colStatus: string;
    colCertNo: string;
    colOwner: string;
    colGps: string;
    colDetail: string;
    selectedBadge: string;
    openSeed: string;
    historyTitle: string;
    historySubtitle: string;
    historyEntries: string;
    historyEmpty: string;
    actorLabel: string;
    roleLabel: string;
    quantityInline: string;
    locationLabel: string;
    seedUnitsLabel: string;
  };
  dashboard: {
    workspacePanel: string;
    openMenu: string;
    closeMenu: string;
    accountSettings: string;
    checkPublicPassport: string;
    quickRegisterBtn: string;
    loadErrorTitle: string;
    pendingUsersTip: string;
    submittedSeedsTip: string;
    tabs: {
      adminUsers: { label: string; title: string; subtitle: string };
      adminMonitor: { label: string; title: string; subtitle: string };
      produsenBatches: { label: string; title: string; subtitle: string };
      produsenRegister: { label: string; title: string; subtitle: string };
      produsenQr: { label: string; title: string; subtitle: string };
      regulatorQueue: { label: string; title: string; subtitle: string };
      regulatorArchive: { label: string; title: string; subtitle: string };
      distributorStock: { label: string; title: string; subtitle: string };
      distributorHistory: { label: string; title: string; subtitle: string };
      distributorLedger: { label: string; title: string; subtitle: string };
      farmerPlant: { label: string; title: string; subtitle: string };
      farmerLands: { label: string; title: string; subtitle: string };
      farmerLedger: { label: string; title: string; subtitle: string };
      accountSettings: { label: string; title: string; subtitle: string };
    };
    admin: {
      totalAccounts: string;
      pendingAccounts: string;
      approvedAccounts: string;
      rejectedAccounts: string;
      orgAccountsTitle: string;
      accountCount: string;
      noUsersTitle: string;
      noUsersSubtitle: string;
      colName: string;
      colEmail: string;
      colOrg: string;
      colRole: string;
      colStatus: string;
      colActions: string;
      approve: string;
      reject: string;
      totalBatches: string;
      mapTitle: string;
      mapSubtitle: string;
      mappedLocations: string;
      mapEmpty: string;
      adminEmptyTitle: string;
      adminEmptySubtitle: string;
      errLoadUsers: string;
      errLoadMonitor: string;
      errLoadBatches: string;
      errUpdateUser: string;
      userStatusUpdated: string;
    };
    table: {
      searchPlaceholder: string;
      searchAria: string;
      batchesShown: string;
      colBatchVariety: string;
      colSeeds: string;
      colNurseryDate: string;
      colOwner: string;
      colStatus: string;
      colActions: string;
      readyToSubmit: string;
      certifiedReady: string;
      ownedByYou: string;
      originalOwnerBadge: string;
      viewPublicReadOnly: string;
      manageSeeds: string;
      transfer: string;
      transferToFarmer: string;
      focusMap: string;
      focusMapTitle: string;
      seedsBtn: string;
      passportTitle: string;
    };
    producer: {
      tabMine: string;
      tabLedger: string;
      mineBannerPrefix: string;
      mineBannerSuffix: string;
      ledgerBannerTitle: string;
      ledgerBannerPrefix: string;
      ledgerBannerSuffix: string;
      emptyMineTitle: string;
      emptyMineSubtitle: string;
      emptyLedgerTitle: string;
      emptyLedgerSubtitle: string;
      registerFirstBtn: string;
    };
    regulator: {
      emptyArchiveTitle: string;
      emptyArchiveSubtitle: string;
    };
    distributor: {
      stockBannerPrefix: string;
      stockBannerMiddle: string;
      emptyStockTitle: string;
      emptyStockSubtitle: string;
      ledgerBannerPrefix: string;
      ledgerBannerSuffix: string;
      emptyLedgerTitle: string;
      emptyLedgerSubtitle: string;
    };
    farmer: {
      ledgerBannerPrefix: string;
      ledgerBannerSuffix: string;
      emptyLedgerTitle: string;
      emptyLedgerSubtitle: string;
    };
  };
  registerBatch: {
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    varietyLabel: string;
    varietyHint: string;
    dateLabel: string;
    qtyLabel: string;
    qtyPlaceholder: string;
    qtyHint: string;
    notesLabel: string;
    notesPlaceholder: string;
    resetBtn: string;
    submitBtn: string;
    submittingBtn: string;
    errRequired: string;
    errQty: string;
    errGeneric: string;
    successWithId: string;
    successNoId: string;
    sideTitle: string;
    sideDesc: string;
    sideStep1Prefix: string;
    sideStep2Prefix: string;
    sideStep2Strong: string;
    sideStep2Suffix: string;
    sideStep3: string;
  };
  batchSeedsModal: {
    titleRegulator: string;
    titleDetail: string;
    descRegulator: string;
    descDetail: string;
    readyToSubmit: string;
    regulatorLabel: string;
    reloadRegulators: string;
    loadingRegulators: string;
    errLoadRegulators: string;
    noRegulators: string;
    errPickRegulator: string;
    errSubmit: string;
    successSubmit: string;
    backBtn: string;
    sendSubmitBtn: string;
    sendingSubmitBtn: string;
    selectAllDraft: string;
    selectedCount: string;
    transferToDist: string;
    submitCertBtn: string;
    noSeedsTitle: string;
    noSeedsHint: string;
    colSelect: string;
    colSeedId: string;
    colStatus: string;
    colCertNo: string;
    colOwner: string;
    colGps: string;
    colPassport: string;
    openPassportTitle: string;
  };
  regulatorQueue: {
    emptyTitle: string;
    emptySubtitle: string;
    submittedBadge: string;
    producerPrefix: string;
    seededPrefix: string;
    batchPassportBtn: string;
    selectAllSubmitted: string;
    selectedSeeds: string;
    colSelect: string;
    colSeedId: string;
    colStatus: string;
    colPrevNotes: string;
    certNoLabel: string;
    certNoRequiredNote: string;
    certNoPlaceholder: string;
    reviewNotesLabel: string;
    reviewNotesPlaceholder: string;
    rejectBtn: string;
    rejectingBtn: string;
    certifyBtn: string;
    certifyingBtn: string;
    errSelectSeed: string;
    errCertNoRequired: string;
    errDecision: string;
    successCertified: string;
    successRejected: string;
  };
  transferModal: {
    titleProducer: string;
    titleDistributor: string;
    descProducer: string;
    descDistributor: string;
    activeOwner: string;
    targetLabel: string;
    selectAll: string;
    selectedCount: string;
    noEligibleSeeds: string;
    colSelect: string;
    colSeedId: string;
    colStatus: string;
    colCertNo: string;
    receiverDistLabel: string;
    receiverFarmLabel: string;
    reloadBtn: string;
    loadingReceivers: string;
    errLoadReceivers: string;
    noReceivers: string;
    errSelectSeed: string;
    errSelectReceiver: string;
    errSubmit: string;
    successMsg: string;
    submittingBtn: string;
    submitProducerBtn: string;
    submitDistributorBtn: string;
  };
  qrStickers: {
    emptyTitle: string;
    emptySubtitle: string;
    sheetTitle: string;
    sheetSubtitle: string;
    printAllBtn: string;
    loadingQr: string;
    failedQr: string;
    retryBtn: string;
    unavailableQr: string;
    downloadPng: string;
    passportBtn: string;
  };
  distributionHistory: {
    title: string;
    subtitle: string;
    countLabel: string;
    emptyTitle: string;
    emptySubtitle: string;
    colTime: string;
    colBatchId: string;
    colActivity: string;
    colActorRole: string;
    colQty: string;
    colNotesLoc: string;
    colPassport: string;
  };
  plantingForm: {
    emptyTitle: string;
    emptySubtitlePrefix: string;
    emptySubtitleSuffix: string;
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    batchLabel: string;
    selectAllSeeds: string;
    selectedSeeds: string;
    noEligibleInBatch: string;
    colSelect: string;
    colSeedId: string;
    colStatus: string;
    colCertNo: string;
    gpsCardTitle: string;
    gpsCardHint: string;
    gpsBtn: string;
    gpsLocatingBtn: string;
    gpsCaptured: string;
    errNoGeo: string;
    errGeoDenied: string;
    errGeoUnavailable: string;
    errGeoTimeout: string;
    errGeoGeneric: string;
    latLabel: string;
    latPlaceholder: string;
    lngLabel: string;
    lngPlaceholder: string;
    previewLabel: string;
    landIdLabel: string;
    landIdPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    errBatchRequired: string;
    errSeedsRequired: string;
    errLatRange: string;
    errLngRange: string;
    errLandRequired: string;
    errSubmit: string;
    successMsg: string;
    summaryTitle: string;
    summaryVariety: string;
    summaryOwned: string;
    summaryTotal: string;
  };
  plantedLands: {
    emptyTitle: string;
    emptySubtitlePrefix: string;
    mapTitle: string;
    mapSubtitlePrefix: string;
    mapSubtitleSuffix: string;
    activeGpsCount: string;
    mapEmpty: string;
    certNoLabel: string;
    nurseryDateLabel: string;
    geoBoxTitle: string;
    landIdLabel: string;
    gpsLabel: string;
    noGeoText: string;
    focusMapBtn: string;
    passportBtn: string;
    oneUnit: string;
  };
  accountSettings: {
    profileTitle: string;
    activeRoleLabel: string;
    nameLabel: string;
    emailLabel: string;
    orgLabel: string;
    saveProfileBtn: string;
    savingProfileBtn: string;
    errProfileRequired: string;
    errProfileSave: string;
    successProfileSave: string;
    passwordTitle: string;
    passwordSubtitle: string;
    currentPwLabel: string;
    currentPwPlaceholder: string;
    newPwLabel: string;
    newPwPlaceholder: string;
    confirmPwLabel: string;
    confirmPwPlaceholder: string;
    showPw: string;
    hidePw: string;
    updatePwBtn: string;
    updatingPwBtn: string;
    errPwRequired: string;
    errPwMin: string;
    errPwMismatch: string;
    errPwSave: string;
    successPwSave: string;
  };
}

export const translations: Record<Language, Translations> = {
  ID: {
    common: {
      appName: 'BenihNusa Track',
      loading: 'Memuat...',
      retry: 'Coba Lagi',
      reload: 'Muat Ulang',
      cancel: 'Batal',
      close: 'Tutup',
      back: 'Kembali',
      home: 'Beranda',
      dashboard: 'Dashboard',
      openDashboard: 'Buka Dashboard',
      login: 'Masuk',
      register: 'Daftar',
      logout: 'Keluar',
      search: 'Cari',
      open: 'Buka',
      all: 'Semua',
      select: 'Pilih',
      status: 'Status',
      actions: 'Aksi',
      units: 'unit',
      seedlings: 'bibit',
      selectedCount: '{count} dipilih',
      batchId: 'Batch ID',
      seedId: 'Seed ID',
      variety: 'Varietas',
      certNumber: 'No. Sertifikat',
      nurseryDate: 'Tanggal Pembibitan',
      currentOwner: 'Pemilik Saat Ini',
      originalOwner: 'Pemilik asli',
      passport: 'Paspor',
      closeDialog: 'Tutup dialog',
      closeNotice: 'Tutup notifikasi',
      languageLabel: 'Pilih bahasa',
    },
    header: {
      workflow: 'Alur Sistem',
      roles: 'Peran Rantai Pasok',
      checkPassport: 'Cek Paspor',
      login: 'Masuk',
      registerAccount: 'Daftar Akun',
      dashboard: 'Dashboard',
      openNav: 'Buka navigasi',
      closeNav: 'Tutup navigasi',
    },
    footer: {
      tagline:
        'Sistem sertifikasi dan penelusuran end-to-end bibit kelapa sawit berbasis Hyperledger Fabric.',
      workflow: 'Alur Sistem',
      userRoles: 'Peran Pengguna',
      publicPassport: 'Paspor Publik',
      login: 'Masuk',
      register: 'Daftar',
      rights: '© {year} BenihNusa Track. Hak cipta dilindungi.',
      networkNote: 'Jaringan Sertifikasi & Traceability Bibit Kelapa Sawit Indonesia',
    },
    map: {
      landLabel: 'Lahan',
      viewPassport: 'Lihat Paspor Digital',
      emptyDefault: 'Belum ada titik koordinat penanaman yang valid untuk ditampilkan di peta.',
    },
    landing: {
      eyebrow: 'Hyperledger Fabric Traceability',
      heroTitle: 'Sertifikasi dan jejak bibit kelapa sawit yang dapat diverifikasi.',
      heroSubtitle:
        'BenihNusa Track merekam seluruh perjalanan bibit dari pembibitan, verifikasi regulator, distribusi, hingga koordinat lahan tanam dalam satu paspor digital yang terbuka untuk publik.',
      searchTitle: 'Cek Paspor Digital Bibit',
      searchHint:
        'Masukkan kode batch tanpa perlu login untuk memverifikasi keaslian dan riwayat.',
      searchPlaceholder: 'Contoh: BATCH-2026-001',
      searchBtn: 'Lihat Paspor',
      searchError: 'Masukkan ID batch bibit terlebih dahulu.',
      goDashboard: 'Masuk ke Dashboard',
      requestNewAccount: 'Ajukan Pendaftaran Akun Baru',
      heroCaptionTag: 'Registrasi · Sertifikasi · Distribusi · Penanaman',
      heroCaptionText:
        'Setiap batch bibit memiliki kode QR paspor digital yang terhubung langsung ke catatan ledger Hyperledger Fabric.',
      heroImageAlt: 'Pembibitan bibit kelapa sawit tersertifikasi di pagi hari',
      heroFallback: 'Pembibitan Kelapa Sawit',
      lifecycleTitle: 'Empat tahap tercatat sejak benih disemai hingga ditanam di lahan.',
      lifecycleSubtitle:
        'Setiap perubahan status disimpan secara kronologis bersama identitas aktor, peran, jumlah bibit, lokasi, serta catatan verifikasi.',
      steps: [
        {
          number: '01',
          statusKey: 'REGISTERED',
          title: 'Registrasi Pembibitan',
          description:
            'Produsen mendaftarkan batch bibit unggul lengkap dengan varietas, tanggal pembibitan, nomor sertifikat awal, jumlah bibit, dan catatan mutu.',
        },
        {
          number: '02',
          statusKey: 'CERTIFIED',
          title: 'Verifikasi Sertifikat',
          description:
            'Regulator memeriksa kesesuaian dokumen dan mutu lapangan lalu mengesahkan sertifikasi batch langsung ke jaringan Hyperledger Fabric.',
        },
        {
          number: '03',
          statusKey: 'DISTRIBUTED',
          title: 'Distribusi Berantai',
          description:
            'Produsen dan distributor mencatat setiap perpindahan kepemilikan beserta kuantitas bibit sehingga rantai pasok tetap utuh dan dapat diaudit.',
        },
        {
          number: '04',
          statusKey: 'PLANTED',
          title: 'Penanaman Geo-Tagged',
          description:
            'Petani menutup siklus penelusuran dengan mencatat ID lahan dan koordinat GPS otomatis langsung di lokasi penanaman aktual.',
        },
      ],
      auditCardTitle: 'Audit mutu transparan sebelum distribusi',
      auditCardDesc:
        'Regulator memverifikasi nomor sertifikat dan catatan teknis sebelum bibit diizinkan berpindah tangan ke distributor atau kebun plasma.',
      auditImageAlt: 'Agronom memeriksa kualitas pelepah bibit kelapa sawit muda di pembibitan',
      auditFallback: 'Inspeksi Mutu Bibit',
      geoCardTitle: 'Terhubung ke koordinat lahan penanaman aktual',
      geoCardDesc:
        'Saat penanaman berlangsung, petani merekam ID blok lahan serta titik lintang dan bujur GPS agar asal-usul setiap hamparan kebun dapat dibuktikan kapan saja.',
      geoImageAlt: 'Tampak udara blok perkebunan kelapa sawit tertata rapi',
      geoFallback: 'Blok Perkebunan Sawit',
      rolesTitle: 'Hak akses terpisah untuk setiap pelaku rantai pasok.',
      rolesSubtitle:
        'Setiap akun baru diverifikasi oleh Admin sistem sebelum dapat mengirim transaksi pencatatan ke jaringan blockchain.',
      ctaTitle: 'Kelola sertifikasi dan distribusi bibit dalam satu dashboard.',
      ctaSubtitle:
        'Masuk dengan akun terdaftar atau ajukan registrasi organisasi Anda untuk mulai mencatat transaksi batch bibit.',
      ctaLogin: 'Masuk',
      ctaRegister: 'Daftar Akun',
    },
    login: {
      title: 'Masuk ke Akun',
      subtitle: 'Gunakan email dan kata sandi organisasi yang telah disetujui oleh Admin.',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@organisasi.id',
      passwordLabel: 'Kata Sandi',
      passwordPlaceholder: 'Masukkan kata sandi',
      showPassword: 'Lihat kata sandi',
      hidePassword: 'Sembunyikan kata sandi',
      submit: 'Masuk ke Dashboard',
      submitting: 'Memverifikasi akun...',
      noAccount: 'Belum memiliki akun?',
      registerNow: 'Daftar sekarang',
      errRequired: 'Email dan kata sandi wajib diisi.',
      errIncomplete: 'Respons login dari server tidak lengkap.',
      errGeneric: 'Gagal masuk ke sistem. Silakan coba lagi.',
      sideTitle:
        'Pencatatan sertifikasi dan distribusi bibit sawit berbasis Hyperledger Fabric.',
      sideSubtitle:
        'Akses dashboard sesuai peran Anda untuk mengelola batch, memverifikasi sertifikat, mentransfer kepemilikan, atau mencatat koordinat penanaman.',
      sideImageAlt: 'Hamparan pembibitan kelapa sawit Indonesia',
    },
    register: {
      title: 'Daftar Akun Organisasi',
      subtitle:
        'Pilih peran rantai pasok Anda. Setiap akun baru akan diverifikasi oleh Admin sistem.',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Contoh: Budi Santoso',
      orgLabel: 'Nama Organisasi / Kebun',
      orgPlaceholder: 'Contoh: PT Sawit Unggul Riau',
      roleLabel: 'Peran dalam Rantai Pasok',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@organisasi.id',
      passwordLabel: 'Kata Sandi',
      passwordPlaceholder: 'Minimal 6 karakter',
      showPassword: 'Lihat kata sandi',
      hidePassword: 'Sembunyikan kata sandi',
      submit: 'Daftar Akun',
      submitting: 'Mengirim pendaftaran...',
      hasAccount: 'Sudah punya akun yang disetujui?',
      loginHere: 'Masuk di sini',
      errRequired: 'Mohon lengkapi seluruh kolom pendaftaran.',
      errPasswordMin: 'Kata sandi minimal 6 karakter.',
      errGeneric: 'Gagal mengirim pendaftaran. Silakan coba kembali.',
      successTitle: 'Pendaftaran Berhasil Dikirim',
      successDefaultMsg:
        'Pendaftaran berhasil dikirim. Akun Anda saat ini berstatus menunggu persetujuan Admin sebelum dapat digunakan untuk masuk.',
      summaryName: 'Nama',
      summaryEmail: 'Email',
      summaryRole: 'Peran',
      summaryOrg: 'Organisasi',
      successHint:
        'Setelah Admin menyetujui akun Anda, silakan masuk melalui halaman login.',
      goLogin: 'Ke Halaman Login',
      backHome: 'Kembali ke Beranda',
      sideTitle: 'Terverifikasi oleh Admin sebelum masuk ke jaringan blockchain.',
      sideSubtitle:
        'Setiap identitas organisasi diperiksa untuk menjaga integritas data sertifikasi, distribusi, dan pelaporan lokasi tanam.',
      sideImageAlt: 'Pemeriksaan kualitas bibit kelapa sawit muda oleh agronom',
    },
    passport: {
      backToDashboard: 'Kembali ke Dashboard',
      backToHome: 'Kembali ke Beranda',
      searchPlaceholder: 'Cari Batch ID atau Seed ID...',
      searchAria: 'Cari Batch ID atau Seed ID',
      searchBtn: 'Cari',
      errInvalidId: 'Kode batch atau kode bibit tidak valid.',
      errFetch: 'Terjadi kesalahan saat mengambil data paspor digital.',
      errTitle: 'Data Paspor Digital Tidak Dapat Dimuat',
      codePrefix: 'Kode',
      highlightedBadge: 'Unit Bibit Spesifik yang Dipindai',
      partOfBatch: 'Bagian dari batch',
      seedCertLabel: 'No. Sertifikat Bibit',
      notIssuedYet: 'Belum diterbitkan',
      currentOwnerLabel: 'Pemilik Saat Ini',
      gpsLabel: 'Koordinat GPS Lahan',
      notPlantedYet: 'Belum ditanam',
      cardEyebrow: 'Paspor Digital Batch Bibit Kelapa Sawit',
      qrAlt: 'QR Code Paspor Digital untuk {id}',
      qrUnavailable: 'QR Code belum tersedia dari server',
      qrHint: 'Pindai QR ini untuk membuka verifikasi publik tanpa login.',
      downloadQr: 'Unduh QR',
      copyLink: 'Salin Tautan',
      copied: 'Tersalin',
      batchCertLabel: 'Nomor Sertifikat Batch',
      issuedPerSeed: 'Diterbitkan per-bibit',
      nurseryDateLabel: 'Tanggal Pembibitan',
      ownerBatchLabel: 'Pemilik Awal / Batch',
      quantityLabel: 'Kuantitas Bibit',
      initialSeedlings: 'bibit awal',
      qualityNotesLabel: 'Catatan Mutu',
      noQualityNotes: 'Tidak ada catatan mutu tambahan.',
      mapTitle: 'Peta Lokasi Penanaman ({count} titik tercatat)',
      seedsSectionTitle: 'Daftar Status Individual Per-Bibit',
      seedsSectionSubtitle:
        'Setiap unit bibit memiliki status sertifikasi, nomor sertifikat, dan koordinat lahan masing-masing.',
      seedsUnitCount: '{count} unit bibit',
      colSeedId: 'Seed ID',
      colStatus: 'Status',
      colCertNo: 'Nomor Sertifikat',
      colOwner: 'Pemilik Saat Ini',
      colGps: 'Koordinat GPS & Lahan',
      colDetail: 'Detail',
      selectedBadge: 'Dipilih',
      openSeed: 'Buka',
      historyTitle: 'Riwayat Rantai Pasok',
      historySubtitle:
        'Catatan kronologis permanen yang diambil langsung dari buku besar jaringan.',
      historyEntries: '{count} entri tercatat',
      historyEmpty: 'Belum ada riwayat transaksi yang tercatat untuk batch ini.',
      actorLabel: 'Aktor',
      roleLabel: 'Peran',
      quantityInline: 'Jumlah',
      locationLabel: 'Lokasi',
      seedUnitsLabel: 'Unit bibit',
    },
    dashboard: {
      workspacePanel: 'Panel Kerja',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu',
      accountSettings: 'Pengaturan Akun',
      checkPublicPassport: 'Cek Paspor Publik',
      quickRegisterBtn: 'Registrasi Batch',
      loadErrorTitle: 'Gagal Memuat Data',
      pendingUsersTip: '{count} akun menunggu persetujuan',
      submittedSeedsTip: '{count} bibit menunggu sertifikasi',
      tabs: {
        adminUsers: {
          label: 'Manajemen Akun Aktor',
          title: 'Manajemen Akun Aktor',
          subtitle: 'Tinjau, setujui, atau tolak pendaftaran akun organisasi baru.',
        },
        adminMonitor: {
          label: 'Monitoring Semua Batch',
          title: 'Monitoring Semua Batch',
          subtitle:
            'Pantau seluruh Digital Passport di blockchain beserta peta sebaran lahan yang sudah ditanam.',
        },
        produsenBatches: {
          label: 'Batch Pembibitan',
          title: 'Batch Pembibitan',
          subtitle:
            'Klik sebuah batch untuk melihat unit bibit (seeds) dan mengajukan sertifikasi ke Regulator.',
        },
        produsenRegister: {
          label: 'Registrasi Batch Baru',
          title: 'Registrasi Batch Baru',
          subtitle:
            'Kode batch & serialisasi per-bibit otomatis dibuat sistem. Nomor sertifikat diterbitkan Regulator.',
        },
        produsenQr: {
          label: 'Cetak QR Code',
          title: 'Cetak QR Code',
          subtitle: 'Galeri kartu QR Code per batch yang dapat langsung diunduh atau dicetak.',
        },
        regulatorQueue: {
          label: 'Antrean Sertifikasi',
          title: 'Antrean Sertifikasi',
          subtitle:
            'Periksa unit bibit berstatus SUBMITTED, terbitkan nomor sertifikat resmi, atau tolak.',
        },
        regulatorArchive: {
          label: 'Arsip Tersertifikasi',
          title: 'Arsip Tersertifikasi',
          subtitle:
            'Daftar batch yang memuat bibit berstatus CERTIFIED, DISTRIBUTED, atau PLANTED.',
        },
        distributorStock: {
          label: 'Stok Siap Distribusi',
          title: 'Stok Siap Distribusi',
          subtitle: 'Pilih unit bibit CERTIFIED atau DISTRIBUTED untuk ditransfer kepemilikannya.',
        },
        distributorHistory: {
          label: 'Log Pengiriman',
          title: 'Log Pengiriman',
          subtitle: 'Riwayat transaksi perpindahan kepemilikan dan pengiriman bibit.',
        },
        distributorLedger: {
          label: 'Buku Besar Jaringan',
          title: 'Buku Besar Jaringan (Read-Only)',
          subtitle:
            'Transparansi seluruh batch dan transaksi bibit di jaringan blockchain tanpa aksi ubah data.',
        },
        farmerPlant: {
          label: 'Catat Penanaman & GPS',
          title: 'Catat Penanaman & GPS',
          subtitle:
            'Pilih unit bibit DISTRIBUTED atau CERTIFIED lalu catat ID lahan & koordinat GPS otomatis.',
        },
        farmerLands: {
          label: 'Peta & Lahan Tertanam',
          title: 'Peta & Lahan Tertanam',
          subtitle: 'Visualisasi peta interaktif dan daftar bibit berstatus PLANTED.',
        },
        farmerLedger: {
          label: 'Buku Besar Jaringan',
          title: 'Buku Besar Jaringan (Read-Only)',
          subtitle:
            'Transparansi seluruh batch dan transaksi bibit di jaringan blockchain tanpa aksi ubah data.',
        },
        accountSettings: {
          label: 'Pengaturan Akun',
          title: 'Pengaturan Akun',
          subtitle: 'Perbarui informasi profil organisasi atau ganti kata sandi akun Anda.',
        },
      },
      admin: {
        totalAccounts: 'Total Akun',
        pendingAccounts: 'Menunggu (PENDING)',
        approvedAccounts: 'Disetujui',
        rejectedAccounts: 'Ditolak',
        orgAccountsTitle: 'Daftar Akun Organisasi',
        accountCount: '{count} akun',
        noUsersTitle: 'Belum ada data pengguna',
        noUsersSubtitle:
          'Akun baru yang mendaftar melalui halaman registrasi akan tampil di sini.',
        colName: 'Nama',
        colEmail: 'Email',
        colOrg: 'Organisasi',
        colRole: 'Peran',
        colStatus: 'Status',
        colActions: 'Aksi',
        approve: 'Setujui',
        reject: 'Tolak',
        totalBatches: 'Total Batch',
        mapTitle: 'Peta Sebaran Bibit Tertanam',
        mapSubtitle: 'Visualisasi seluruh titik koordinat GPS dari unit bibit yang telah ditanam.',
        mappedLocations: '{count} lokasi terpetakan',
        mapEmpty: 'Belum ada unit bibit berstatus PLANTED yang memiliki koordinat GPS.',
        adminEmptyTitle: 'Belum ada Digital Passport tercatat',
        adminEmptySubtitle: 'Batch bibit yang didaftarkan produsen akan terpantau di tabel ini.',
        errLoadUsers: 'Gagal memuat daftar akun pengguna.',
        errLoadMonitor: 'Gagal memuat data monitoring batch.',
        errLoadBatches: 'Gagal memuat data batch dari server backend.',
        errUpdateUser: 'Gagal memperbarui status akun pengguna.',
        userStatusUpdated: 'Akun {name} berhasil diubah menjadi {status}.',
      },
      table: {
        searchPlaceholder: 'Cari batch, seed ID, varietas...',
        searchAria: 'Cari batch bibit',
        batchesShown: '{count} batch ditampilkan',
        colBatchVariety: 'Batch ID & Varietas',
        colSeeds: 'Unit Bibit',
        colNurseryDate: 'Tanggal Semai',
        colOwner: 'Pemilik Saat Ini',
        colStatus: 'Status',
        colActions: 'Aksi',
        readyToSubmit: '{count} siap diajukan',
        certifiedReady: '{count} CERTIFIED siap kirim',
        ownedByYou: '{count} milik Anda',
        originalOwnerBadge: 'Pemilik asli: {owner}',
        viewPublicReadOnly: 'Lihat Paspor Publik (Read-Only)',
        manageSeeds: 'Kelola Bibit',
        transfer: 'Transfer',
        transferToFarmer: 'Transfer ke Farmer',
        focusMap: 'Peta',
        focusMapTitle: 'Fokuskan lokasi batch ini di peta',
        seedsBtn: 'Bibit',
        passportTitle: 'Lihat Digital Passport dan QR Code',
      },
      producer: {
        tabMine: 'Batch Milik Saya',
        tabLedger: 'Buku Besar Jaringan (Semua PT)',
        mineBannerPrefix: 'Menampilkan batch milik akun',
        mineBannerSuffix:
          '. Anda hanya dapat mengelola bibit dan melakukan transfer untuk batch milik Anda sendiri.',
        ledgerBannerTitle: '(Read-Only)',
        ledgerBannerPrefix: 'Mode baca',
        ledgerBannerSuffix:
          'Shared Ledger menampilkan seluruh batch dari semua produsen sebagai bukti transparansi blockchain. Aksi kelola dan transfer disembunyikan pada tampilan ini.',
        emptyMineTitle: 'Belum ada batch pembibitan milik akun Anda',
        emptyMineSubtitle:
          'Gunakan tab Registrasi Batch Baru untuk mendaftarkan batch pertama Anda.',
        emptyLedgerTitle: 'Belum ada catatan batch di jaringan blockchain',
        emptyLedgerSubtitle:
          'Seluruh batch dari berbagai produsen akan tampil di buku besar ini secara transparan.',
        registerFirstBtn: 'Registrasi Batch Baru',
      },
      regulator: {
        emptyArchiveTitle: 'Belum ada batch tersertifikasi',
        emptyArchiveSubtitle:
          'Batch yang memuat bibit tersertifikasi atau telah diperiksa akan muncul di arsip ini.',
      },
      distributor: {
        stockBannerPrefix: 'Menampilkan batch yang memuat unit bibit berstatus',
        stockBannerMiddle: 'milik akun',
        emptyStockTitle: 'Belum ada stok siap distribusi milik akun Anda',
        emptyStockSubtitle:
          'Tunggu hingga Produsen mentransfer bibit tersertifikasi ke akun {identity}.',
        ledgerBannerPrefix: 'Mode baca',
        ledgerBannerSuffix:
          'menampilkan riwayat seluruh batch di jaringan blockchain tanpa tombol aksi ubah data.',
        emptyLedgerTitle: 'Belum ada catatan batch di jaringan blockchain',
        emptyLedgerSubtitle: 'Seluruh batch dan transaksi di jaringan akan tampil di sini.',
      },
      farmer: {
        ledgerBannerPrefix: 'Mode baca',
        ledgerBannerSuffix:
          'menampilkan riwayat seluruh batch di jaringan blockchain tanpa tombol aksi ubah data.',
        emptyLedgerTitle: 'Belum ada catatan batch di jaringan blockchain',
        emptyLedgerSubtitle: 'Seluruh batch dan transaksi di jaringan akan tampil di sini.',
      },
    },
    registerBatch: {
      title: 'Formulir Registrasi Batch Pembibitan',
      subtitlePrefix: 'Kode batch dan serialisasi tiap bibit (misal',
      subtitleSuffix: ') dibuat otomatis oleh server backend dengan status awal',
      varietyLabel: 'Varietas Benih Kelapa Sawit',
      varietyHint: 'Pilih dari daftar varietas benih unggul resmi yang diakui.',
      dateLabel: 'Tanggal Mulai Pembibitan',
      qtyLabel: 'Jumlah Unit Bibit',
      qtyPlaceholder: 'Contoh: 10',
      qtyHint: 'Setiap unit bibit akan memperoleh kode seri unik otomatis.',
      notesLabel: 'Catatan Hasil Uji Mutu Manual',
      notesPlaceholder:
        'Tuliskan hasil pemeriksaan fisik kecambah/bibit, tinggi rata-rata, diameter batang, jumlah daun, atau kondisi kesehatan bebas hama...',
      resetBtn: 'Reset Form',
      submitBtn: 'Daftarkan Batch',
      submittingBtn: 'Membuat batch & serial bibit...',
      errRequired: 'Mohon pilih varietas benih dan tanggal pembibitan.',
      errQty: 'Jumlah bibit harus berupa bilangan bulat lebih dari 0.',
      errGeneric: 'Gagal mendaftarkan batch baru ke blockchain.',
      successWithId:
        'Batch {batchId} ({qty} unit bibit) berhasil dibuat otomatis di jaringan Hyperledger Fabric.',
      successNoId:
        'Batch baru ({qty} unit bibit) berhasil didaftarkan ke jaringan Hyperledger Fabric.',
      sideTitle: 'Alur Serialisasi Otomatis',
      sideDesc: 'Produsen tidak perlu mengisi Kode Batch atau Nomor Sertifikat secara manual.',
      sideStep1Prefix: 'Backend menerbitkan kode batch dan ID unik setiap bibit berstatus awal',
      sideStep2Prefix: 'Pilih unit bibit di tab',
      sideStep2Strong: 'Batch Pembibitan',
      sideStep2Suffix: 'lalu ajukan ke Regulator.',
      sideStep3:
        'Nomor sertifikat resmi hanya diterbitkan oleh Regulator saat bibit lolos pemeriksaan.',
    },
    batchSeedsModal: {
      titleRegulator: 'Pilih Instansi Regulator Tujuan',
      titleDetail: 'Detail Unit Bibit · {batchId}',
      descRegulator: 'Tentukan akun Regulator yang akan memverifikasi {count} unit bibit terpilih.',
      descDetail: '{variety} · Tanggal Pembibitan {date} · {count} unit bibit',
      readyToSubmit: '{count} unit bibit siap diajukan',
      regulatorLabel: 'Instansi Regulator Tujuan',
      reloadRegulators: 'Muat ulang',
      loadingRegulators: 'Memuat daftar akun Regulator...',
      errLoadRegulators: 'Gagal memuat daftar instansi Regulator dari server.',
      noRegulators: 'Belum ada akun Regulator yang terdaftar/disetujui di sistem.',
      errPickRegulator: 'Pilih Instansi Regulator Tujuan terlebih dahulu.',
      errSubmit: 'Gagal mengajukan sertifikasi bibit ke Regulator.',
      successSubmit:
        '{count} unit bibit pada batch {batchId} berhasil diajukan ke Regulator {regulator}.',
      backBtn: 'Kembali',
      sendSubmitBtn: 'Kirim Pengajuan',
      sendingSubmitBtn: 'Mengajukan ke blockchain...',
      selectAllDraft: 'Pilih Semua Draft ({count})',
      selectedCount: '{count} dipilih',
      transferToDist: 'Transfer ke Distributor ({count})',
      submitCertBtn: 'Ajukan Sertifikasi ke Regulator',
      noSeedsTitle: 'Data serialisasi unit bibit belum tersedia untuk batch ini',
      noSeedsHint: 'Pastikan backend mengembalikan array seeds pada respons GET /api/passports.',
      colSelect: 'Pilih',
      colSeedId: 'Kode Bibit (Seed ID)',
      colStatus: 'Status',
      colCertNo: 'No. Sertifikat',
      colOwner: 'Pemilik Saat Ini',
      colGps: 'Lokasi GPS',
      colPassport: 'Paspor',
      openPassportTitle: 'Buka paspor digital untuk {seedId}',
    },
    regulatorQueue: {
      emptyTitle: 'Antrean sertifikasi kosong',
      emptySubtitle:
        'Saat ini tidak ada unit bibit berstatus SUBMITTED yang menunggu pemeriksaan dan penerbitan nomor sertifikat.',
      submittedBadge: '{count} bibit SUBMITTED',
      producerPrefix: 'Produsen',
      seededPrefix: 'Disemai',
      batchPassportBtn: 'Paspor Batch',
      selectAllSubmitted: 'Pilih Semua Bibit Diajukan ({count})',
      selectedSeeds: '{count} bibit dipilih',
      colSelect: 'Pilih',
      colSeedId: 'Kode Bibit (Seed ID)',
      colStatus: 'Status',
      colPrevNotes: 'Catatan Sebelumnya',
      certNoLabel: 'Nomor Sertifikat Resmi',
      certNoRequiredNote: '(untuk Pengesahan)',
      certNoPlaceholder: 'Contoh: SK-BENIH-2026-088',
      reviewNotesLabel: 'Catatan Pemeriksaan',
      reviewNotesPlaceholder: 'Contoh: Lolos verifikasi fisik dan dokumen uji mutu',
      rejectBtn: 'Tolak',
      rejectingBtn: 'Menolak...',
      certifyBtn: 'Sahkan Sertifikat',
      certifyingBtn: 'Mengesahkan sertifikat...',
      errSelectSeed: 'Pilih minimal 1 unit bibit yang akan diperiksa.',
      errCertNoRequired: 'Nomor Sertifikat Resmi wajib diisi sebelum mengesahkan bibit.',
      errDecision: 'Gagal memproses keputusan sertifikasi ke blockchain.',
      successCertified: '{count} bibit pada batch {batchId} berhasil disahkan ({certNo}).',
      successRejected: '{count} bibit pada batch {batchId} ditolak (REJECTED).',
    },
    transferModal: {
      titleProducer: 'Transfer Bibit ke Distributor',
      titleDistributor: 'Transfer Bibit ke Petani / Farmer',
      descProducer:
        'Pilih unit bibit CERTIFIED milik Anda dari batch {batchId} untuk didistribusikan hanya ke akun DISTRIBUTOR terdaftar.',
      descDistributor:
        'Pilih unit bibit DISTRIBUTED milik Anda dari batch {batchId} untuk diteruskan hanya ke akun FARMER terdaftar.',
      activeOwner: 'Pemilik aktif',
      targetLabel: 'Tujuan',
      selectAll: 'Pilih Semua ({count})',
      selectedCount: '{count} bibit dipilih',
      noEligibleSeeds:
        'Tidak ada unit bibit berstatus {status} milik akun Anda pada batch ini.',
      colSelect: 'Pilih',
      colSeedId: 'Seed ID',
      colStatus: 'Status',
      colCertNo: 'No. Sertifikat',
      receiverDistLabel: 'Akun Distributor Penerima',
      receiverFarmLabel: 'Akun Farmer Penerima',
      reloadBtn: 'Muat ulang',
      loadingReceivers: 'Memuat daftar akun {role}...',
      errLoadReceivers: 'Gagal memuat daftar akun {role} dari server.',
      noReceivers: 'Belum ada akun {role} yang terdaftar/disetujui di sistem.',
      errSelectSeed: 'Pilih minimal 1 unit bibit yang akan ditransfer.',
      errSelectReceiver: 'Pilih akun penerima terlebih dahulu.',
      errSubmit: 'Gagal mencatat transfer bibit ke blockchain.',
      successMsg:
        '{count} bibit dari batch {batchId} berhasil ditransfer ke {receiver} ({role}).',
      submittingBtn: 'Memproses transfer...',
      submitProducerBtn: 'Kirim ke Distributor',
      submitDistributorBtn: 'Kirim ke Farmer',
    },
    qrStickers: {
      emptyTitle: 'Belum ada stiker QR Code tersedia',
      emptySubtitle:
        'Daftarkan batch pembibitan baru terlebih dahulu untuk menghasilkan stiker QR paspor digital.',
      sheetTitle: 'Lembar Stiker QR Code ({count} Batch)',
      sheetSubtitle:
        'Unduh masing-masing gambar PNG atau cetak seluruh kartu untuk ditempel pada polibag/kemasan batch.',
      printAllBtn: 'Cetak Semua Stiker',
      loadingQr: 'Memuat QR...',
      failedQr: 'Gagal memuat QR',
      retryBtn: 'Ulang',
      unavailableQr: 'QR tidak tersedia',
      downloadPng: 'Unduh PNG',
      passportBtn: 'Paspor',
    },
    distributionHistory: {
      title: 'Riwayat Pengiriman & Transfer',
      subtitle:
        'Jejak kronologis seluruh perpindahan kepemilikan batch bibit yang tercatat di ledger.',
      countLabel: '{count} transaksi distribusi',
      emptyTitle: 'Belum ada riwayat pengiriman tercatat',
      emptySubtitle:
        'Transaksi transfer kepemilikan yang Anda lakukan akan muncul otomatis di halaman ini.',
      colTime: 'Waktu',
      colBatchId: 'Batch ID',
      colActivity: 'Aktivitas',
      colActorRole: 'Aktor & Peran',
      colQty: 'Kuantitas',
      colNotesLoc: 'Catatan / Lokasi',
      colPassport: 'Paspor',
    },
    plantingForm: {
      emptyTitle: 'Belum ada unit bibit milik akun Anda yang siap ditanam',
      emptySubtitlePrefix: 'Halaman ini memfilter bibit dengan kepemilikan',
      emptySubtitleSuffix: '. Tunggu hingga Distributor mentransfer bibit kepada akun Anda.',
      title: 'Formulir Catat Penanaman Per-Bibit & GPS',
      subtitlePrefix: 'Menampilkan bibit milik',
      subtitleSuffix: 'yang siap ditanam.',
      batchLabel: 'Pilih Batch Bibit',
      selectAllSeeds: 'Pilih Semua Bibit ({count})',
      selectedSeeds: '{count} bibit dipilih',
      noEligibleInBatch: 'Belum ada unit bibit milik Anda yang siap tanam pada batch ini.',
      colSelect: 'Pilih',
      colSeedId: 'Kode Bibit (Seed ID)',
      colStatus: 'Status',
      colCertNo: 'No. Sertifikat',
      gpsCardTitle: 'Ambil Titik Lokasi Lahan',
      gpsCardHint:
        'Klik tombol di samping saat Anda berada di lokasi kebun untuk mengisi Latitude dan Longitude otomatis.',
      gpsBtn: 'Ambil Koordinat GPS Otomatis',
      gpsLocatingBtn: 'Mencari GPS...',
      gpsCaptured: 'Koordinat perangkat berhasil diambil (akurasi ±{accuracy} m).',
      errNoGeo: 'Peramban ini tidak mendukung pengambilan koordinat GPS otomatis.',
      errGeoDenied:
        'Izin lokasi ditolak oleh browser. Izinkan akses lokasi atau masukkan koordinat secara manual.',
      errGeoUnavailable:
        'Sinyal lokasi tidak tersedia saat ini. Silakan isi Latitude dan Longitude manual.',
      errGeoTimeout: 'Waktu pengambilan GPS habis. Silakan coba kembali atau isi manual.',
      errGeoGeneric: 'Gagal mendapatkan koordinat GPS perangkat.',
      latLabel: 'Latitude',
      latPlaceholder: 'Contoh: 0.507068',
      lngLabel: 'Longitude',
      lngPlaceholder: 'Contoh: 101.447779',
      previewLabel: 'Pratinjau Titik Koordinat Lahan',
      landIdLabel: 'ID Lahan / Blok Kebun',
      landIdPlaceholder: 'Contoh: BLOK-A12-KAMPAR',
      submitBtn: 'Simpan Penanaman',
      submittingBtn: 'Mencatat penanaman...',
      errBatchRequired: 'Pilih batch bibit terlebih dahulu.',
      errSeedsRequired: 'Pilih minimal 1 unit bibit yang ditanam.',
      errLatRange: 'Latitude harus berupa angka valid antara -90 sampai 90.',
      errLngRange: 'Longitude harus berupa angka valid antara -180 sampai 180.',
      errLandRequired: 'ID Lahan / Blok Kebun wajib diisi.',
      errSubmit: 'Gagal mencatat penanaman ke blockchain.',
      successMsg:
        '{count} bibit dari batch {batchId} berhasil dicatat tertanam di lahan {landId}.',
      summaryTitle: 'Ringkasan Batch',
      summaryVariety: 'Varietas',
      summaryOwned: 'Bibit Milik Anda',
      summaryTotal: 'Total Unit Batch',
    },
    plantedLands: {
      emptyTitle: 'Belum ada bibit tertanam milik akun Anda',
      emptySubtitlePrefix: 'Menampilkan bibit berstatus PLANTED dengan kepemilikan',
      mapTitle: 'Peta Sebaran Bibit Tertanam',
      mapSubtitlePrefix: 'Bibit milik',
      mapSubtitleSuffix: '. Klik penanda hijau atau tombol Fokus Peta pada kartu.',
      activeGpsCount: '{count} titik GPS aktif',
      mapEmpty: 'Bibit berstatus PLANTED belum memiliki koordinat GPS valid untuk ditampilkan.',
      certNoLabel: 'No. Sertifikat',
      nurseryDateLabel: 'Tanggal Pembibitan',
      geoBoxTitle: 'Koordinat Lahan Penanaman',
      landIdLabel: 'ID Lahan',
      gpsLabel: 'Titik GPS',
      noGeoText: 'Data koordinat GPS belum dilampirkan pada unit ini.',
      focusMapBtn: 'Fokus Peta',
      passportBtn: 'Paspor',
      oneUnit: '1 unit bibit',
    },
    accountSettings: {
      profileTitle: 'Ubah Profil Akun',
      activeRoleLabel: 'Peran aktif',
      nameLabel: 'Nama Lengkap',
      emailLabel: 'Email',
      orgLabel: 'Nama Organisasi / Lahan',
      saveProfileBtn: 'Simpan Profil',
      savingProfileBtn: 'Menyimpan profil...',
      errProfileRequired: 'Nama lengkap, email, dan nama organisasi/lahan wajib diisi.',
      errProfileSave: 'Gagal memperbarui profil akun.',
      successProfileSave: 'Profil akun berhasil diperbarui dan disimpan.',
      passwordTitle: 'Ganti Password',
      passwordSubtitle: 'Gunakan kombinasi kata sandi yang kuat dan minimal 6 karakter.',
      currentPwLabel: 'Password Saat Ini',
      currentPwPlaceholder: 'Masukkan password saat ini',
      newPwLabel: 'Password Baru',
      newPwPlaceholder: 'Minimal 6 karakter',
      confirmPwLabel: 'Konfirmasi Password Baru',
      confirmPwPlaceholder: 'Ulangi password baru',
      showPw: 'Tampilkan password',
      hidePw: 'Sembunyikan password',
      updatePwBtn: 'Perbarui Password',
      updatingPwBtn: 'Memperbarui password...',
      errPwRequired: 'Seluruh kolom password wajib diisi.',
      errPwMin: 'Password baru minimal 6 karakter.',
      errPwMismatch: 'Konfirmasi password baru tidak cocok.',
      errPwSave: 'Gagal mengganti password akun.',
      successPwSave: 'Password akun berhasil diperbarui.',
    },
  },
  EN: {
    common: {
      appName: 'BenihNusa Track',
      loading: 'Loading...',
      retry: 'Try Again',
      reload: 'Reload',
      cancel: 'Cancel',
      close: 'Close',
      back: 'Back',
      home: 'Home',
      dashboard: 'Dashboard',
      openDashboard: 'Open Dashboard',
      login: 'Sign In',
      register: 'Register',
      logout: 'Sign Out',
      search: 'Search',
      open: 'Open',
      all: 'All',
      select: 'Select',
      status: 'Status',
      actions: 'Actions',
      units: 'units',
      seedlings: 'seedlings',
      selectedCount: '{count} selected',
      batchId: 'Batch ID',
      seedId: 'Seed ID',
      variety: 'Variety',
      certNumber: 'Certificate No.',
      nurseryDate: 'Nursery Date',
      currentOwner: 'Current Owner',
      originalOwner: 'Original owner',
      passport: 'Passport',
      closeDialog: 'Close dialog',
      closeNotice: 'Dismiss notification',
      languageLabel: 'Select language',
    },
    header: {
      workflow: 'Workflow',
      roles: 'Supply Chain Roles',
      checkPassport: 'Check Passport',
      login: 'Sign In',
      registerAccount: 'Register Account',
      dashboard: 'Dashboard',
      openNav: 'Open navigation',
      closeNav: 'Close navigation',
    },
    footer: {
      tagline:
        'End-to-end oil palm seedling certification and traceability platform powered by Hyperledger Fabric.',
      workflow: 'Workflow',
      userRoles: 'User Roles',
      publicPassport: 'Public Passport',
      login: 'Sign In',
      register: 'Register',
      rights: '© {year} BenihNusa Track. All rights reserved.',
      networkNote: 'Indonesian Oil Palm Seedling Certification & Traceability Network',
    },
    map: {
      landLabel: 'Plot',
      viewPassport: 'View Digital Passport',
      emptyDefault: 'No valid planting coordinates available to display on the map.',
    },
    landing: {
      eyebrow: 'Hyperledger Fabric Traceability',
      heroTitle: 'Verifiable oil palm seedling certification and provenance.',
      heroSubtitle:
        'BenihNusa Track records every seedling journey from nursery registration, regulator certification, distribution, to planted field GPS coordinates in a single publicly verifiable digital passport.',
      searchTitle: 'Verify Seedling Digital Passport',
      searchHint:
        'Enter a batch or seed ID without logging in to verify authenticity and history.',
      searchPlaceholder: 'Example: BATCH-2026-001',
      searchBtn: 'View Passport',
      searchError: 'Please enter a seedling batch ID first.',
      goDashboard: 'Go to Dashboard',
      requestNewAccount: 'Request New Organization Account',
      heroCaptionTag: 'Registration · Certification · Distribution · Planting',
      heroCaptionText:
        'Each seedling batch carries a QR digital passport linked directly to Hyperledger Fabric ledger records.',
      heroImageAlt: 'Certified oil palm seedling nursery at morning light',
      heroFallback: 'Oil Palm Nursery',
      lifecycleTitle: 'Four recorded stages from nursery sowing to field planting.',
      lifecycleSubtitle:
        'Every status transition is stored chronologically with actor identity, role, quantity, location, and inspection notes.',
      steps: [
        {
          number: '01',
          statusKey: 'REGISTERED',
          title: 'Nursery Registration',
          description:
            'Producers register elite seedling batches with variety, nursery date, serialized seed IDs, quantity, and quality inspection notes.',
        },
        {
          number: '02',
          statusKey: 'CERTIFIED',
          title: 'Certificate Verification',
          description:
            'Regulators verify documentation and field quality, then issue official certification approvals directly on Hyperledger Fabric.',
        },
        {
          number: '03',
          statusKey: 'DISTRIBUTED',
          title: 'Chained Distribution',
          description:
            'Producers and distributors log every ownership transfer and seedling quantity so supply chains remain intact and auditable.',
        },
        {
          number: '04',
          statusKey: 'PLANTED',
          title: 'Geo-Tagged Planting',
          description:
            'Farmers complete the traceability loop by logging land block IDs and automatic GPS coordinates at the actual planting site.',
        },
      ],
      auditCardTitle: 'Transparent quality audits before distribution',
      auditCardDesc:
        'Regulators verify certificate numbers and technical findings before seedlings may move to distributors or plantations.',
      auditImageAlt: 'Agronomist inspecting young oil palm seedling quality at nursery',
      auditFallback: 'Seedling Quality Inspection',
      geoCardTitle: 'Linked to actual planting GPS coordinates',
      geoCardDesc:
        'During planting, farmers record land block IDs and GPS latitude/longitude coordinates so plantation provenance can always be verified.',
      geoImageAlt: 'Aerial view of organized oil palm plantation blocks',
      geoFallback: 'Oil Palm Plantation Blocks',
      rolesTitle: 'Distinct access rights for every supply chain actor.',
      rolesSubtitle:
        'Every new organization account is reviewed by a System Admin before it can submit transactions to the blockchain network.',
      ctaTitle: 'Manage seedling certification and distribution in one dashboard.',
      ctaSubtitle:
        'Sign in with an approved account or register your organization to start logging seedling batch transactions.',
      ctaLogin: 'Sign In',
      ctaRegister: 'Register Account',
    },
    login: {
      title: 'Sign In to Account',
      subtitle: 'Use your organization email and password approved by the System Admin.',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@organization.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      submit: 'Sign In to Dashboard',
      submitting: 'Verifying account...',
      noAccount: 'Don’t have an account yet?',
      registerNow: 'Register now',
      errRequired: 'Email and password are required.',
      errIncomplete: 'Incomplete login response from server.',
      errGeneric: 'Failed to sign in. Please try again.',
      sideTitle:
        'Oil palm seedling certification and distribution ledger built on Hyperledger Fabric.',
      sideSubtitle:
        'Access your role-based dashboard to manage batches, verify certificates, transfer ownership, or log planting coordinates.',
      sideImageAlt: 'Indonesian oil palm seedling nursery landscape',
    },
    register: {
      title: 'Register Organization Account',
      subtitle:
        'Select your supply chain role. Every new account must be approved by a System Admin.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Example: Budi Santoso',
      orgLabel: 'Organization / Estate Name',
      orgPlaceholder: 'Example: PT Sawit Unggul Riau',
      roleLabel: 'Supply Chain Role',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@organization.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Minimum 6 characters',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      submit: 'Register Account',
      submitting: 'Submitting registration...',
      hasAccount: 'Already have an approved account?',
      loginHere: 'Sign in here',
      errRequired: 'Please complete all registration fields.',
      errPasswordMin: 'Password must be at least 6 characters.',
      errGeneric: 'Failed to submit registration. Please try again.',
      successTitle: 'Registration Submitted',
      successDefaultMsg:
        'Your registration has been submitted and is pending Admin approval before you can sign in.',
      summaryName: 'Name',
      summaryEmail: 'Email',
      summaryRole: 'Role',
      summaryOrg: 'Organization',
      successHint:
        'Once an Admin approves your account, please sign in via the login page.',
      goLogin: 'Go to Login',
      backHome: 'Back to Home',
      sideTitle: 'Verified by Admin before joining the blockchain network.',
      sideSubtitle:
        'Every organization identity is reviewed to protect certification, distribution, and geo-tagged planting integrity.',
      sideImageAlt: 'Young oil palm seedling inspection by agronomist',
    },
    passport: {
      backToDashboard: 'Back to Dashboard',
      backToHome: 'Back to Home',
      searchPlaceholder: 'Search Batch ID or Seed ID...',
      searchAria: 'Search Batch ID or Seed ID',
      searchBtn: 'Search',
      errInvalidId: 'Invalid batch or seedling ID.',
      errFetch: 'Failed to load digital passport data.',
      errTitle: 'Unable to Load Digital Passport',
      codePrefix: 'Code',
      highlightedBadge: 'Scanned Individual Seedling Unit',
      partOfBatch: 'Part of batch',
      seedCertLabel: 'Seedling Certificate No.',
      notIssuedYet: 'Not issued yet',
      currentOwnerLabel: 'Current Owner',
      gpsLabel: 'Field GPS Coordinates',
      notPlantedYet: 'Not planted yet',
      cardEyebrow: 'Oil Palm Seedling Batch Digital Passport',
      qrAlt: 'Digital Passport QR Code for {id}',
      qrUnavailable: 'QR Code is not available from the server',
      qrHint: 'Scan this QR code to open public verification without logging in.',
      downloadQr: 'Download QR',
      copyLink: 'Copy Link',
      copied: 'Copied',
      batchCertLabel: 'Batch Certificate Number',
      issuedPerSeed: 'Issued per seedling',
      nurseryDateLabel: 'Nursery Date',
      ownerBatchLabel: 'Initial Owner / Batch',
      quantityLabel: 'Seedling Quantity',
      initialSeedlings: 'initial seedlings',
      qualityNotesLabel: 'Quality Notes',
      noQualityNotes: 'No additional quality notes recorded.',
      mapTitle: 'Planting Locations Map ({count} points recorded)',
      seedsSectionTitle: 'Individual Seedling Unit Status',
      seedsSectionSubtitle:
        'Each seedling unit maintains its own certification status, certificate number, and GPS coordinates.',
      seedsUnitCount: '{count} seedling units',
      colSeedId: 'Seed ID',
      colStatus: 'Status',
      colCertNo: 'Certificate Number',
      colOwner: 'Current Owner',
      colGps: 'GPS & Land Plot',
      colDetail: 'Detail',
      selectedBadge: 'Selected',
      openSeed: 'Open',
      historyTitle: 'Supply Chain History',
      historySubtitle:
        'Immutable chronological records fetched directly from the network ledger.',
      historyEntries: '{count} entries recorded',
      historyEmpty: 'No transaction history recorded for this batch yet.',
      actorLabel: 'Actor',
      roleLabel: 'Role',
      quantityInline: 'Quantity',
      locationLabel: 'Location',
      seedUnitsLabel: 'Seedling units',
    },
    dashboard: {
      workspacePanel: 'Workspace',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close menu',
      accountSettings: 'Account Settings',
      checkPublicPassport: 'Public Passport',
      quickRegisterBtn: 'Register Batch',
      loadErrorTitle: 'Failed to Load Data',
      pendingUsersTip: '{count} accounts pending approval',
      submittedSeedsTip: '{count} seedlings awaiting certification',
      tabs: {
        adminUsers: {
          label: 'Actor Account Management',
          title: 'Actor Account Management',
          subtitle: 'Review, approve, or reject new organization account registrations.',
        },
        adminMonitor: {
          label: 'All Batches Monitoring',
          title: 'All Batches Monitoring',
          subtitle:
            'Monitor every Digital Passport on the blockchain along with the planted land map.',
        },
        produsenBatches: {
          label: 'Nursery Batches',
          title: 'Nursery Batches',
          subtitle:
            'Click a batch to inspect individual seedlings (seeds) and submit certification requests to a Regulator.',
        },
        produsenRegister: {
          label: 'Register New Batch',
          title: 'Register New Batch',
          subtitle:
            'Batch codes and per-seedling serial IDs are generated automatically. Certificate numbers are issued by Regulators.',
        },
        produsenQr: {
          label: 'Print QR Stickers',
          title: 'Print QR Stickers',
          subtitle: 'Gallery of printable and downloadable QR Code cards per batch.',
        },
        regulatorQueue: {
          label: 'Certification Queue',
          title: 'Certification Queue',
          subtitle:
            'Review SUBMITTED seedlings, issue official certificate numbers, or reject units.',
        },
        regulatorArchive: {
          label: 'Certified Archive',
          title: 'Certified Archive',
          subtitle:
            'Batches containing CERTIFIED, DISTRIBUTED, or PLANTED seedlings.',
        },
        distributorStock: {
          label: 'Ready-to-Distribute Stock',
          title: 'Ready-to-Distribute Stock',
          subtitle: 'Select CERTIFIED or DISTRIBUTED seedlings owned by you to transfer ownership.',
        },
        distributorHistory: {
          label: 'Shipment Log',
          title: 'Shipment Log',
          subtitle: 'History of ownership transfers and seedling shipments.',
        },
        distributorLedger: {
          label: 'Network Ledger',
          title: 'Network Shared Ledger (Read-Only)',
          subtitle:
            'Full transparency of all batches and seedling transactions on the blockchain without mutation actions.',
        },
        farmerPlant: {
          label: 'Record Planting & GPS',
          title: 'Record Planting & GPS',
          subtitle:
            'Select DISTRIBUTED or CERTIFIED seedlings owned by you and record plot ID & GPS coordinates.',
        },
        farmerLands: {
          label: 'Map & Planted Lands',
          title: 'Map & Planted Lands',
          subtitle: 'Interactive map visualization and list of PLANTED seedlings.',
        },
        farmerLedger: {
          label: 'Network Ledger',
          title: 'Network Shared Ledger (Read-Only)',
          subtitle:
            'Full transparency of all batches and seedling transactions on the blockchain without mutation actions.',
        },
        accountSettings: {
          label: 'Account Settings',
          title: 'Account Settings',
          subtitle: 'Update your organization profile information or change your account password.',
        },
      },
      admin: {
        totalAccounts: 'Total Accounts',
        pendingAccounts: 'Pending',
        approvedAccounts: 'Approved',
        rejectedAccounts: 'Rejected',
        orgAccountsTitle: 'Organization Accounts',
        accountCount: '{count} accounts',
        noUsersTitle: 'No users found',
        noUsersSubtitle: 'New accounts registered via the sign-up page will appear here.',
        colName: 'Name',
        colEmail: 'Email',
        colOrg: 'Organization',
        colRole: 'Role',
        colStatus: 'Status',
        colActions: 'Actions',
        approve: 'Approve',
        reject: 'Reject',
        totalBatches: 'Total Batches',
        mapTitle: 'Planted Seedlings Distribution Map',
        mapSubtitle: 'Interactive visualization of all GPS coordinates for planted seedling units.',
        mappedLocations: '{count} mapped locations',
        mapEmpty: 'No PLANTED seedlings with GPS coordinates yet.',
        adminEmptyTitle: 'No Digital Passports recorded yet',
        adminEmptySubtitle: 'Batches registered by producers will appear here.',
        errLoadUsers: 'Failed to load user accounts.',
        errLoadMonitor: 'Failed to load batch monitoring data.',
        errLoadBatches: 'Failed to load batch data from backend server.',
        errUpdateUser: 'Failed to update user account status.',
        userStatusUpdated: 'Account {name} updated to {status}.',
      },
      table: {
        searchPlaceholder: 'Search batch, seed ID, variety...',
        searchAria: 'Search seedling batches',
        batchesShown: '{count} batches shown',
        colBatchVariety: 'Batch ID & Variety',
        colSeeds: 'Seedling Units',
        colNurseryDate: 'Nursery Date',
        colOwner: 'Current Owner',
        colStatus: 'Status',
        colActions: 'Actions',
        readyToSubmit: '{count} ready to submit',
        certifiedReady: '{count} CERTIFIED ready to ship',
        ownedByYou: '{count} owned by you',
        originalOwnerBadge: 'Original owner: {owner}',
        viewPublicReadOnly: 'View Public Passport (Read-Only)',
        manageSeeds: 'Manage Seeds',
        transfer: 'Transfer',
        transferToFarmer: 'Transfer to Farmer',
        focusMap: 'Map',
        focusMapTitle: 'Focus this batch location on map',
        seedsBtn: 'Seeds',
        passportTitle: 'View Digital Passport & QR Code',
      },
      producer: {
        tabMine: 'My Batches',
        tabLedger: 'Network Ledger (All Companies)',
        mineBannerPrefix: 'Showing batches owned by',
        mineBannerSuffix:
          '. You can only manage seedlings and initiate transfers for your own batches.',
        ledgerBannerTitle: '(Read-Only)',
        ledgerBannerPrefix: 'Read-only mode',
        ledgerBannerSuffix:
          'Shared Ledger displays all batches across all producers for blockchain transparency. Management and transfer actions are hidden in this view.',
        emptyMineTitle: 'No nursery batches owned by your account yet',
        emptyMineSubtitle:
          'Use the Register New Batch tab to register your first batch.',
        emptyLedgerTitle: 'No batch records on the blockchain network yet',
        emptyLedgerSubtitle:
          'All batches from every producer will appear transparently in this ledger.',
        registerFirstBtn: 'Register New Batch',
      },
      regulator: {
        emptyArchiveTitle: 'No certified batches yet',
        emptyArchiveSubtitle:
          'Batches containing certified or reviewed seedlings will appear in this archive.',
      },
      distributor: {
        stockBannerPrefix: 'Showing batches containing seedlings with status',
        stockBannerMiddle: 'owned by',
        emptyStockTitle: 'No stock ready for distribution owned by your account',
        emptyStockSubtitle:
          'Wait until a Producer transfers certified seedlings to {identity}.',
        ledgerBannerPrefix: 'Read-only mode',
        ledgerBannerSuffix:
          'displays all batches across the blockchain network with no edit/transfer actions.',
        emptyLedgerTitle: 'No batch records on the blockchain network yet',
        emptyLedgerSubtitle: 'All network batches and transactions will appear here.',
      },
      farmer: {
        ledgerBannerPrefix: 'Read-only mode',
        ledgerBannerSuffix:
          'displays all batches across the blockchain network with no edit/planting actions.',
        emptyLedgerTitle: 'No batch records on the blockchain network yet',
        emptyLedgerSubtitle: 'All network batches and transactions will appear here.',
      },
    },
    registerBatch: {
      title: 'Nursery Batch Registration Form',
      subtitlePrefix: 'Batch codes and per-seedling serial IDs (e.g.',
      subtitleSuffix: ') are automatically generated by the backend with initial status',
      varietyLabel: 'Oil Palm Seed Variety',
      varietyHint: 'Select from the list of officially recognized elite seed varieties.',
      dateLabel: 'Nursery Start Date',
      qtyLabel: 'Seedling Quantity',
      qtyPlaceholder: 'Example: 10',
      qtyHint: 'Each seedling unit receives a unique automatic serial code.',
      notesLabel: 'Manual Quality Inspection Notes',
      notesPlaceholder:
        'Describe physical inspection results: average height, stem diameter, leaf count, or pest-free health status...',
      resetBtn: 'Reset Form',
      submitBtn: 'Register Batch',
      submittingBtn: 'Creating batch & serial IDs...',
      errRequired: 'Please select a seed variety and nursery date.',
      errQty: 'Seedling quantity must be a whole number greater than 0.',
      errGeneric: 'Failed to register new batch on blockchain.',
      successWithId:
        'Batch {batchId} ({qty} seedling units) was automatically created on Hyperledger Fabric.',
      successNoId:
        'New batch ({qty} seedling units) was successfully registered on Hyperledger Fabric.',
      sideTitle: 'Automatic Serialization Flow',
      sideDesc: 'Producers do not need to enter Batch Codes or Certificate Numbers manually.',
      sideStep1Prefix: 'Backend assigns batch code and unique seed IDs with initial status',
      sideStep2Prefix: 'Select seedling units under',
      sideStep2Strong: 'Nursery Batches',
      sideStep2Suffix: 'and submit them to a Regulator.',
      sideStep3:
        'Official certificate numbers are issued only by Regulators after inspection passes.',
    },
    batchSeedsModal: {
      titleRegulator: 'Select Target Regulator Agency',
      titleDetail: 'Seedling Units Detail · {batchId}',
      descRegulator: 'Choose the Regulator account to verify {count} selected seedling units.',
      descDetail: '{variety} · Nursery Date {date} · {count} seedling units',
      readyToSubmit: '{count} seedling units ready to submit',
      regulatorLabel: 'Target Regulator Agency',
      reloadRegulators: 'Reload',
      loadingRegulators: 'Loading Regulator accounts...',
      errLoadRegulators: 'Failed to load Regulator agencies from server.',
      noRegulators: 'No registered/approved Regulator accounts found in the system.',
      errPickRegulator: 'Please select a target Regulator agency first.',
      errSubmit: 'Failed to submit seedlings for certification.',
      successSubmit:
        '{count} seedling units from batch {batchId} submitted to Regulator {regulator}.',
      backBtn: 'Back',
      sendSubmitBtn: 'Submit Request',
      sendingSubmitBtn: 'Submitting to blockchain...',
      selectAllDraft: 'Select All Drafts ({count})',
      selectedCount: '{count} selected',
      transferToDist: 'Transfer to Distributor ({count})',
      submitCertBtn: 'Submit to Regulator',
      noSeedsTitle: 'Serialized seedling data is not available for this batch',
      noSeedsHint: 'Ensure the backend returns the seeds array in GET /api/passports.',
      colSelect: 'Select',
      colSeedId: 'Seed ID',
      colStatus: 'Status',
      colCertNo: 'Certificate No.',
      colOwner: 'Current Owner',
      colGps: 'GPS Location',
      colPassport: 'Passport',
      openPassportTitle: 'Open digital passport for {seedId}',
    },
    regulatorQueue: {
      emptyTitle: 'Certification queue is empty',
      emptySubtitle:
        'There are currently no SUBMITTED seedlings awaiting inspection and certificate issuance.',
      submittedBadge: '{count} SUBMITTED seedlings',
      producerPrefix: 'Producer',
      seededPrefix: 'Sown',
      batchPassportBtn: 'Batch Passport',
      selectAllSubmitted: 'Select All Submitted Seedlings ({count})',
      selectedSeeds: '{count} seedlings selected',
      colSelect: 'Select',
      colSeedId: 'Seed ID',
      colStatus: 'Status',
      colPrevNotes: 'Previous Notes',
      certNoLabel: 'Official Certificate Number',
      certNoRequiredNote: '(required to certify)',
      certNoPlaceholder: 'Example: SK-BENIH-2026-088',
      reviewNotesLabel: 'Inspection Notes',
      reviewNotesPlaceholder: 'Example: Passed physical & quality document verification',
      rejectBtn: 'Reject',
      rejectingBtn: 'Rejecting...',
      certifyBtn: 'Approve & Certify',
      certifyingBtn: 'Issuing certificate...',
      errSelectSeed: 'Select at least 1 seedling unit to review.',
      errCertNoRequired: 'Official Certificate Number is required before certifying seedlings.',
      errDecision: 'Failed to record certification decision on blockchain.',
      successCertified: '{count} seedlings in batch {batchId} certified ({certNo}).',
      successRejected: '{count} seedlings in batch {batchId} rejected (REJECTED).',
    },
    transferModal: {
      titleProducer: 'Transfer Seedlings to Distributor',
      titleDistributor: 'Transfer Seedlings to Farmer',
      descProducer:
        'Select your CERTIFIED seedlings from batch {batchId} to distribute strictly to registered DISTRIBUTOR accounts.',
      descDistributor:
        'Select your DISTRIBUTED seedlings from batch {batchId} to transfer strictly to registered FARMER accounts.',
      activeOwner: 'Active owner',
      targetLabel: 'Target',
      selectAll: 'Select All ({count})',
      selectedCount: '{count} seedlings selected',
      noEligibleSeeds:
        'No {status} seedlings owned by your account in this batch.',
      colSelect: 'Select',
      colSeedId: 'Seed ID',
      colStatus: 'Status',
      colCertNo: 'Certificate No.',
      receiverDistLabel: 'Recipient Distributor Account',
      receiverFarmLabel: 'Recipient Farmer Account',
      reloadBtn: 'Reload',
      loadingReceivers: 'Loading {role} accounts...',
      errLoadReceivers: 'Failed to load {role} accounts from server.',
      noReceivers: 'No registered/approved {role} accounts found in the system.',
      errSelectSeed: 'Select at least 1 seedling unit to transfer.',
      errSelectReceiver: 'Please select a recipient account first.',
      errSubmit: 'Failed to record seedling transfer on blockchain.',
      successMsg:
        '{count} seedlings from batch {batchId} transferred to {receiver} ({role}).',
      submittingBtn: 'Processing transfer...',
      submitProducerBtn: 'Send to Distributor',
      submitDistributorBtn: 'Send to Farmer',
    },
    qrStickers: {
      emptyTitle: 'No QR Code stickers available yet',
      emptySubtitle:
        'Register a new nursery batch first to generate digital passport QR stickers.',
      sheetTitle: 'QR Code Sticker Sheet ({count} Batches)',
      sheetSubtitle:
        'Download individual PNG images or print all cards to attach to seedling polybags or packaging.',
      printAllBtn: 'Print All Stickers',
      loadingQr: 'Loading QR...',
      failedQr: 'Failed to load QR',
      retryBtn: 'Retry',
      unavailableQr: 'QR unavailable',
      downloadPng: 'Download PNG',
      passportBtn: 'Passport',
    },
    distributionHistory: {
      title: 'Shipment & Transfer History',
      subtitle:
        'Chronological trail of all seedling ownership transfers recorded on the ledger.',
      countLabel: '{count} distribution transactions',
      emptyTitle: 'No shipment history recorded yet',
      emptySubtitle:
        'Ownership transfer transactions you perform will appear automatically here.',
      colTime: 'Time',
      colBatchId: 'Batch ID',
      colActivity: 'Activity',
      colActorRole: 'Actor & Role',
      colQty: 'Quantity',
      colNotesLoc: 'Notes / Location',
      colPassport: 'Passport',
    },
    plantingForm: {
      emptyTitle: 'No seedlings owned by your account are ready to plant yet',
      emptySubtitlePrefix: 'This page filters seedlings owned by',
      emptySubtitleSuffix: '. Wait until a Distributor transfers seedlings to your account.',
      title: 'Per-Seedling Planting & GPS Form',
      subtitlePrefix: 'Showing seedlings owned by',
      subtitleSuffix: 'ready for planting.',
      batchLabel: 'Select Seedling Batch',
      selectAllSeeds: 'Select All Seedlings ({count})',
      selectedSeeds: '{count} seedlings selected',
      noEligibleInBatch: 'No seedlings owned by you are ready to plant in this batch.',
      colSelect: 'Select',
      colSeedId: 'Seed ID',
      colStatus: 'Status',
      colCertNo: 'Certificate No.',
      gpsCardTitle: 'Capture Plot GPS Coordinates',
      gpsCardHint:
        'Click the button when you are on-site at the plantation to auto-fill Latitude and Longitude.',
      gpsBtn: 'Auto-Capture GPS Coordinates',
      gpsLocatingBtn: 'Locating GPS...',
      gpsCaptured: 'Device coordinates captured (accuracy ±{accuracy} m).',
      errNoGeo: 'This browser does not support automatic GPS geolocation.',
      errGeoDenied:
        'Location permission denied. Allow location access or enter coordinates manually.',
      errGeoUnavailable:
        'Location signal unavailable right now. Please enter Latitude and Longitude manually.',
      errGeoTimeout: 'GPS request timed out. Please try again or enter manually.',
      errGeoGeneric: 'Failed to retrieve device GPS coordinates.',
      latLabel: 'Latitude',
      latPlaceholder: 'Example: 0.507068',
      lngLabel: 'Longitude',
      lngPlaceholder: 'Example: 101.447779',
      previewLabel: 'Plot Coordinate Live Preview',
      landIdLabel: 'Land ID / Estate Block',
      landIdPlaceholder: 'Example: BLOCK-A12-KAMPAR',
      submitBtn: 'Save Planting',
      submittingBtn: 'Recording planting...',
      errBatchRequired: 'Please select a seedling batch first.',
      errSeedsRequired: 'Select at least 1 seedling unit being planted.',
      errLatRange: 'Latitude must be a valid number between -90 and 90.',
      errLngRange: 'Longitude must be a valid number between -180 and 180.',
      errLandRequired: 'Land ID / Estate Block is required.',
      errSubmit: 'Failed to record planting on blockchain.',
      successMsg:
        '{count} seedlings from batch {batchId} recorded as planted at plot {landId}.',
      summaryTitle: 'Batch Summary',
      summaryVariety: 'Variety',
      summaryOwned: 'Owned by You',
      summaryTotal: 'Total Batch Units',
    },
    plantedLands: {
      emptyTitle: 'No planted seedlings owned by your account yet',
      emptySubtitlePrefix: 'Showing PLANTED seedlings owned by',
      mapTitle: 'Planted Seedlings Map',
      mapSubtitlePrefix: 'Seedlings owned by',
      mapSubtitleSuffix: '. Click a green pin or the Focus Map button on any card.',
      activeGpsCount: '{count} active GPS points',
      mapEmpty: 'No PLANTED seedlings have valid GPS coordinates to display yet.',
      certNoLabel: 'Certificate No.',
      nurseryDateLabel: 'Nursery Date',
      geoBoxTitle: 'Planting Coordinates',
      landIdLabel: 'Land ID',
      gpsLabel: 'GPS Point',
      noGeoText: 'GPS coordinates have not been attached to this unit yet.',
      focusMapBtn: 'Focus Map',
      passportBtn: 'Passport',
      oneUnit: '1 seedling unit',
    },
    accountSettings: {
      profileTitle: 'Update Account Profile',
      activeRoleLabel: 'Active role',
      nameLabel: 'Full Name',
      emailLabel: 'Email',
      orgLabel: 'Organization / Estate Name',
      saveProfileBtn: 'Save Profile',
      savingProfileBtn: 'Saving profile...',
      errProfileRequired: 'Full name, email, and organization/estate name are required.',
      errProfileSave: 'Failed to update account profile.',
      successProfileSave: 'Account profile updated and saved.',
      passwordTitle: 'Change Password',
      passwordSubtitle: 'Use a strong password with at least 6 characters.',
      currentPwLabel: 'Current Password',
      currentPwPlaceholder: 'Enter current password',
      newPwLabel: 'New Password',
      newPwPlaceholder: 'Minimum 6 characters',
      confirmPwLabel: 'Confirm New Password',
      confirmPwPlaceholder: 'Repeat new password',
      showPw: 'Show password',
      hidePw: 'Hide password',
      updatePwBtn: 'Update Password',
      updatingPwBtn: 'Updating password...',
      errPwRequired: 'All password fields are required.',
      errPwMin: 'New password must be at least 6 characters.',
      errPwMismatch: 'New password confirmation does not match.',
      errPwSave: 'Failed to change account password.',
      successPwSave: 'Account password updated successfully.',
    },
  },
  ZH: {
    common: {
      appName: 'BenihNusa Track',
      loading: '加载中...',
      retry: '重试',
      reload: '刷新数据',
      cancel: '取消',
      close: '关闭',
      back: '返回',
      home: '首页',
      dashboard: '控制台',
      openDashboard: '进入控制台',
      login: '登录',
      register: '注册',
      logout: '退出登录',
      search: '查询',
      open: '查看',
      all: '全部',
      select: '选择',
      status: '状态',
      actions: '操作',
      units: '株',
      seedlings: '株种苗',
      selectedCount: '已选 {count} 项',
      batchId: '批次编号',
      seedId: '种苗编号',
      variety: '品种',
      certNumber: '证书编号',
      nurseryDate: '育苗日期',
      currentOwner: '当前持有者',
      originalOwner: '原始所有者',
      passport: '护照',
      closeDialog: '关闭对话框',
      closeNotice: '关闭通知',
      languageLabel: '选择语言',
    },
    header: {
      workflow: '系统流程',
      roles: '供应链角色',
      checkPassport: '查验护照',
      login: '登录',
      registerAccount: '注册账号',
      dashboard: '控制台',
      openNav: '打开导航',
      closeNav: '关闭导航',
    },
    footer: {
      tagline: '基于 Hyperledger Fabric 的油棕种苗认证与全链路溯源平台。',
      workflow: '系统流程',
      userRoles: '用户角色',
      publicPassport: '公开护照',
      login: '登录',
      register: '注册',
      rights: '© {year} BenihNusa Track。保留所有权利。',
      networkNote: '印尼油棕种苗认证与全链路溯源网络',
    },
    map: {
      landLabel: '地块',
      viewPassport: '查看数字护照',
      emptyDefault: '暂无有效的定植 GPS 坐标可在地图上显示。',
    },
    landing: {
      eyebrow: 'Hyperledger Fabric 区块链溯源',
      heroTitle: '可验证的油棕种苗认证与全链路溯源系统。',
      heroSubtitle:
        'BenihNusa Track 将每一株种苗从育苗登记、监管认证、分销流转到实际地块 GPS 定植的全过程记录于公开可验证的数字护照中。',
      searchTitle: '查询种苗数字护照',
      searchHint: '无需登录，输入批次编号或单株编号即可验证真伪与完整履历。',
      searchPlaceholder: '示例：BATCH-2026-001',
      searchBtn: '查看护照',
      searchError: '请先输入种苗批次编号。',
      goDashboard: '进入控制台',
      requestNewAccount: '申请注册新机构账号',
      heroCaptionTag: '登记 · 认证 · 分销 · 定植',
      heroCaptionText: '每个种苗批次都拥有唯一二维码数字护照，直连 Hyperledger Fabric 账本记录。',
      heroImageAlt: '清晨阳光下的认证油棕种苗育苗场',
      heroFallback: '油棕育苗场',
      lifecycleTitle: '从育苗播种到田间定植的四大可追溯阶段。',
      lifecycleSubtitle: '每次状态变更均按时间顺序上链存证，包含操作者身份、角色、数量、地点及检验备注。',
      steps: [
        {
          number: '01',
          statusKey: 'REGISTERED',
          title: '育苗批次登记',
          description: '生产商登记优质种苗批次，包含品种、育苗日期、单株序列号、数量及质量检验记录。',
        },
        {
          number: '02',
          statusKey: 'CERTIFIED',
          title: '证书核验签发',
          description: '监管机构核查资质文件与现场质量，并在 Hyperledger Fabric 上签发官方认证结果。',
        },
        {
          number: '03',
          statusKey: 'DISTRIBUTED',
          title: '链式分销流转',
          description: '生产商与分销商记录每一次所有权转移和流转数量，确保供应链完整且可审计。',
        },
        {
          number: '04',
          statusKey: 'PLANTED',
          title: '地理标记定植',
          description: '种植户在田间记录地块编号并自动获取 GPS 坐标，完成全周期溯源闭环。',
        },
      ],
      auditCardTitle: '流转前公开透明的质量审计',
      auditCardDesc: '监管机构核验官方证书编号及技术记录后，种苗方可转移至分销商或种植园。',
      auditImageAlt: '农艺师在育苗场检验油棕幼苗叶片质量',
      auditFallback: '种苗质量检验',
      geoCardTitle: '直连实际种植地块 GPS 坐标',
      geoCardDesc: '定植时记录地块编号与经纬度坐标，随时可证明每片种植园的种苗来源。',
      geoImageAlt: '航拍规划整齐的油棕种植园区块',
      geoFallback: '油棕种植园区',
      rolesTitle: '为供应链各角色提供独立权限隔离。',
      rolesSubtitle: '每个新机构账号须经系统管理员审核批准后，方可向区块链网络提交交易。',
      ctaTitle: '在同一控制台管理种苗认证与分销。',
      ctaSubtitle: '使用已批准账号登录，或申请注册机构账号以开始记录种苗批次交易。',
      ctaLogin: '立即登录',
      ctaRegister: '注册账号',
    },
    login: {
      title: '账号登录',
      subtitle: '请使用经系统管理员批准的机构邮箱和密码登录。',
      emailLabel: '电子邮箱',
      emailPlaceholder: 'name@organization.com',
      passwordLabel: '密码',
      passwordPlaceholder: '请输入密码',
      showPassword: '显示密码',
      hidePassword: '隐藏密码',
      submit: '登录控制台',
      submitting: '正在验证账号...',
      noAccount: '还没有账号？',
      registerNow: '立即注册',
      errRequired: '请填写邮箱和密码。',
      errIncomplete: '服务器返回的登录信息不完整。',
      errGeneric: '登录失败，请稍后重试。',
      sideTitle: '基于 Hyperledger Fabric 的油棕种苗认证与分销账本。',
      sideSubtitle: '按角色访问控制台，管理批次、审核证书、转移所有权或登记定植 GPS 坐标。',
      sideImageAlt: '印度尼西亚油棕育苗场全景',
    },
    register: {
      title: '注册机构账号',
      subtitle: '请选择您的供应链角色，新账号须经系统管理员审核通过。',
      nameLabel: '姓名',
      namePlaceholder: '示例：Budi Santoso',
      orgLabel: '机构 / 种植园名称',
      orgPlaceholder: '示例：PT Sawit Unggul Riau',
      roleLabel: '供应链角色',
      emailLabel: '电子邮箱',
      emailPlaceholder: 'name@organization.com',
      passwordLabel: '密码',
      passwordPlaceholder: '至少 6 个字符',
      showPassword: '显示密码',
      hidePassword: '隐藏密码',
      submit: '提交注册',
      submitting: '正在提交注册...',
      hasAccount: '已有已批准的账号？',
      loginHere: '点击登录',
      errRequired: '请完整填写所有注册字段。',
      errPasswordMin: '密码长度至少为 6 位。',
      errGeneric: '提交注册失败，请重试。',
      successTitle: '注册申请已提交',
      successDefaultMsg: '您的注册信息已提交，当前处于待管理员审核状态，通过后即可登录。',
      summaryName: '姓名',
      summaryEmail: '邮箱',
      summaryRole: '角色',
      summaryOrg: '机构',
      successHint: '管理员批准账号后，请前往登录页面进入系统。',
      goLogin: '前往登录',
      backHome: '返回首页',
      sideTitle: '经管理员核验后接入区块链网络。',
      sideSubtitle: '审核每一家机构身份，以保障认证、分销及地理标记定植数据的可信与完整。',
      sideImageAlt: '农艺师检验油棕幼苗品质',
    },
    passport: {
      backToDashboard: '返回控制台',
      backToHome: '返回首页',
      searchPlaceholder: '输入批次编号或种苗编号...',
      searchAria: '查询批次编号或种苗编号',
      searchBtn: '查询',
      errInvalidId: '批次编号或种苗编号无效。',
      errFetch: '获取数字护照数据时发生错误。',
      errTitle: '无法加载数字护照数据',
      codePrefix: '编号',
      highlightedBadge: '当前扫码的单株种苗',
      partOfBatch: '所属批次',
      seedCertLabel: '单株证书编号',
      notIssuedYet: '尚未签发',
      currentOwnerLabel: '当前持有者',
      gpsLabel: '地块 GPS 坐标',
      notPlantedYet: '尚未定植',
      cardEyebrow: '油棕种苗批次数字护照',
      qrAlt: '{id} 的数字护照二维码',
      qrUnavailable: '服务器暂未提供二维码',
      qrHint: '扫描此二维码可免登录公开核验溯源记录。',
      downloadQr: '下载二维码',
      copyLink: '复制链接',
      copied: '已复制',
      batchCertLabel: '批次证书编号',
      issuedPerSeed: '按单株签发',
      nurseryDateLabel: '育苗日期',
      ownerBatchLabel: '初始持有者 / 批次',
      quantityLabel: '种苗数量',
      initialSeedlings: '初始株数',
      qualityNotesLabel: '质量检验备注',
      noQualityNotes: '暂无附加质量检验说明。',
      mapTitle: '定植位置地图（已记录 {count} 个坐标点）',
      seedsSectionTitle: '单株种苗状态明细',
      seedsSectionSubtitle: '每一株种苗均拥有独立的认证状态、证书编号及地块坐标。',
      seedsUnitCount: '共 {count} 株种苗',
      colSeedId: '种苗编号',
      colStatus: '状态',
      colCertNo: '证书编号',
      colOwner: '当前持有者',
      colGps: 'GPS 与地块编号',
      colDetail: '详情',
      selectedBadge: '当前',
      openSeed: '查看',
      historyTitle: '供应链溯源时间轴',
      historySubtitle: '直接来自区块链账本的不可篡改时间顺序记录。',
      historyEntries: '共 {count} 条记录',
      historyEmpty: '该批次暂无上链交易记录。',
      actorLabel: '操作者',
      roleLabel: '角色',
      quantityInline: '数量',
      locationLabel: '位置',
      seedUnitsLabel: '涉及种苗',
    },
    dashboard: {
      workspacePanel: '工作台',
      openMenu: '打开导航菜单',
      closeMenu: '关闭菜单',
      accountSettings: '账号设置',
      checkPublicPassport: '公开护照查验',
      quickRegisterBtn: '登记新批次',
      loadErrorTitle: '数据加载失败',
      pendingUsersTip: '{count} 个账号待审核',
      submittedSeedsTip: '{count} 株种苗待认证',
      tabs: {
        adminUsers: {
          label: '机构账号管理',
          title: '机构账号管理',
          subtitle: '审核、批准或拒绝新提交的机构账号注册申请。',
        },
        adminMonitor: {
          label: '全网批次监控',
          title: '全网批次监控',
          subtitle: '监控区块链上的全部数字护照及已定植地块分布地图。',
        },
        produsenBatches: {
          label: '育苗批次',
          title: '育苗批次',
          subtitle: '点击批次查看单株种苗明细，并向监管机构提交认证申请。',
        },
        produsenRegister: {
          label: '登记新批次',
          title: '登记新批次',
          subtitle: '批次编号及单株序列号由系统自动生成，证书编号由监管机构签发。',
        },
        produsenQr: {
          label: '打印二维码',
          title: '打印二维码',
          subtitle: '各批次二维码标签卡片，支持一键下载 PNG 或批量打印。',
        },
        regulatorQueue: {
          label: '待认证队列',
          title: '待认证队列',
          subtitle: '检查状态为“已提交”的种苗，签发官方证书编号或驳回。',
        },
        regulatorArchive: {
          label: '已认证档案',
          title: '已认证档案',
          subtitle: '查看包含已认证、已分销或已种植种苗的历史批次档案。',
        },
        distributorStock: {
          label: '待分销库存',
          title: '待分销库存',
          subtitle: '选择归属您账号的已分销或已认证种苗，办理所有权转移。',
        },
        distributorHistory: {
          label: '发货记录',
          title: '发货记录',
          subtitle: '查看所有权转移与种苗配送的历史交易记录。',
        },
        distributorLedger: {
          label: '全网共享账本',
          title: '全网共享账本（只读）',
          subtitle: '透明查看区块链上的所有批次与流转记录，不包含任何修改操作。',
        },
        farmerPlant: {
          label: '定植记录与 GPS',
          title: '定植记录与 GPS',
          subtitle: '选择归属您账号的种苗并登记地块编号与 GPS 坐标。',
        },
        farmerLands: {
          label: '地图与已种植地块',
          title: '地图与已种植地块',
          subtitle: '交互式地图与已种植种苗列表。',
        },
        farmerLedger: {
          label: '全网共享账本',
          title: '全网共享账本（只读）',
          subtitle: '透明查看区块链上的所有批次与流转记录，不包含任何修改操作。',
        },
        accountSettings: {
          label: '账号设置',
          title: '账号设置',
          subtitle: '更新机构资料信息或修改当前账号密码。',
        },
      },
      admin: {
        totalAccounts: '账号总数',
        pendingAccounts: '待审核',
        approvedAccounts: '已批准',
        rejectedAccounts: '已拒绝',
        orgAccountsTitle: '机构账号列表',
        accountCount: '{count} 个账号',
        noUsersTitle: '暂无用户数据',
        noUsersSubtitle: '通过注册页面提交的新账号将会显示在此处。',
        colName: '姓名',
        colEmail: '邮箱',
        colOrg: '机构',
        colRole: '角色',
        colStatus: '状态',
        colActions: '操作',
        approve: '批准',
        reject: '拒绝',
        totalBatches: '批次总数',
        mapTitle: '已定植种苗分布地图',
        mapSubtitle: '可视化展示所有已种植单株种苗的 GPS 坐标。',
        mappedLocations: '{count} 个已标注位置',
        mapEmpty: '暂无带 GPS 坐标的已种植种苗。',
        adminEmptyTitle: '暂无数字护照记录',
        adminEmptySubtitle: '生产商登记的批次将会显示在此表格中。',
        errLoadUsers: '加载用户账号列表失败。',
        errLoadMonitor: '加载批次监控数据失败。',
        errLoadBatches: '从后端服务器加载批次数据失败。',
        errUpdateUser: '更新用户账号状态失败。',
        userStatusUpdated: '账号 {name} 状态已更新为 {status}。',
      },
      table: {
        searchPlaceholder: '搜索批次号、种苗号或品种...',
        searchAria: '搜索种苗批次',
        batchesShown: '共显示 {count} 个批次',
        colBatchVariety: '批次编号与品种',
        colSeeds: '种苗数量',
        colNurseryDate: '育苗日期',
        colOwner: '当前持有者',
        colStatus: '状态',
        colActions: '操作',
        readyToSubmit: '{count} 株待提交认证',
        certifiedReady: '{count} 株已认证可发货',
        ownedByYou: '{count} 株归属您',
        originalOwnerBadge: '原始所有者：{owner}',
        viewPublicReadOnly: '查看公开护照（只读）',
        manageSeeds: '管理种苗',
        transfer: '转移',
        transferToFarmer: '转移给种植户',
        focusMap: '地图',
        focusMapTitle: '在地图上定位该批次',
        seedsBtn: '明细',
        passportTitle: '查看数字护照与二维码',
      },
      producer: {
        tabMine: '我的批次',
        tabLedger: '全网账本（所有企业）',
        mineBannerPrefix: '当前仅显示归属',
        mineBannerSuffix: '的批次。您只能管理及转移本人名下的种苗批次。',
        ledgerBannerTitle: '（只读）',
        ledgerBannerPrefix: '只读模式',
        ledgerBannerSuffix:
          '共享账本透明展示所有生产商的批次记录，该视图已隐藏管理与转移操作按钮。',
        emptyMineTitle: '您的账号名下暂无育苗批次',
        emptyMineSubtitle: '请前往“登记新批次”标签页创建您的第一个批次。',
        emptyLedgerTitle: '区块链网络中暂无批次记录',
        emptyLedgerSubtitle: '所有生产商创建的批次将会在此透明呈现。',
        registerFirstBtn: '登记新批次',
      },
      regulator: {
        emptyArchiveTitle: '暂无已认证批次',
        emptyArchiveSubtitle: '包含已认证或已审核种苗的批次将显示于此档案。',
      },
      distributor: {
        stockBannerPrefix: '显示包含状态为',
        stockBannerMiddle: '且归属',
        emptyStockTitle: '您的账号名下暂无待分销库存',
        emptyStockSubtitle: '请等待生产商将已认证种苗转移至 {identity}。',
        ledgerBannerPrefix: '只读模式',
        ledgerBannerSuffix: '展示区块链全网所有批次历史记录，不含任何数据修改操作。',
        emptyLedgerTitle: '区块链网络中暂无批次记录',
        emptyLedgerSubtitle: '全网所有批次及交易将显示在此处。',
      },
      farmer: {
        ledgerBannerPrefix: '只读模式',
        ledgerBannerSuffix: '展示区块链全网所有批次历史记录，不含任何数据修改操作。',
        emptyLedgerTitle: '区块链网络中暂无批次记录',
        emptyLedgerSubtitle: '全网所有批次及交易将显示在此处。',
      },
    },
    registerBatch: {
      title: '育苗批次登记表单',
      subtitlePrefix: '批次编号和单株序列号（例如',
      subtitleSuffix: '）将由后端服务器自动生成，初始状态为',
      varietyLabel: '油棕种苗品种',
      varietyHint: '请从官方认可的优质油棕品种列表中选择。',
      dateLabel: '育苗开始日期',
      qtyLabel: '种苗数量',
      qtyPlaceholder: '示例：10',
      qtyHint: '每株种苗将自动获得唯一序列号。',
      notesLabel: '人工质量检验记录',
      notesPlaceholder: '请填写种苗物理检验结果：平均高度、茎粗、叶片数及病虫害检查情况...',
      resetBtn: '重置表单',
      submitBtn: '登记批次',
      submittingBtn: '正在生成批次与序列号...',
      errRequired: '请选择种苗品种与育苗日期。',
      errQty: '种苗数量必须为大于 0 的整数。',
      errGeneric: '向区块链登记新批次失败。',
      successWithId: '批次 {batchId}（共 {qty} 株种苗）已在 Hyperledger Fabric 上自动创建。',
      successNoId: '新批次（共 {qty} 株种苗）已成功登记至 Hyperledger Fabric。',
      sideTitle: '自动序列号流程',
      sideDesc: '生产商无需手动填写批次编号或证书编号。',
      sideStep1Prefix: '后端自动生成批次编号及单株唯一编号，初始状态为',
      sideStep2Prefix: '在',
      sideStep2Strong: '育苗批次',
      sideStep2Suffix: '标签页勾选种苗后提交给监管机构审核。',
      sideStep3: '官方证书编号仅在种苗检验合格后由监管机构签发。',
    },
    batchSeedsModal: {
      titleRegulator: '选择目标监管机构',
      titleDetail: '单株种苗明细 · {batchId}',
      descRegulator: '请选择负责核验所选 {count} 株种苗的监管机构账号。',
      descDetail: '{variety} · 育苗日期 {date} · 共 {count} 株种苗',
      readyToSubmit: '已选择 {count} 株种苗待提交',
      regulatorLabel: '目标监管机构',
      reloadRegulators: '刷新',
      loadingRegulators: '正在加载监管机构列表...',
      errLoadRegulators: '从服务器加载监管机构列表失败。',
      noRegulators: '系统中暂无已注册/已批准的监管机构账号。',
      errPickRegulator: '请先选择目标监管机构。',
      errSubmit: '提交种苗认证申请失败。',
      successSubmit: '批次 {batchId} 中 {count} 株种苗已提交至监管机构 {regulator}。',
      backBtn: '返回',
      sendSubmitBtn: '确认提交',
      sendingSubmitBtn: '正在上链提交...',
      selectAllDraft: '全选草稿（{count}）',
      selectedCount: '已选 {count} 株',
      transferToDist: '转移给分销商（{count}）',
      submitCertBtn: '提交监管认证',
      noSeedsTitle: '该批次暂无单株序列化数据',
      noSeedsHint: '请确认后端 GET /api/passports 响应中包含 seeds 数组。',
      colSelect: '选择',
      colSeedId: '种苗编号',
      colStatus: '状态',
      colCertNo: '证书编号',
      colOwner: '当前持有者',
      colGps: 'GPS 位置',
      colPassport: '护照',
      openPassportTitle: '打开 {seedId} 的数字护照',
    },
    regulatorQueue: {
      emptyTitle: '待认证队列为空',
      emptySubtitle: '当前没有状态为“已提交”的种苗等待检查与发证。',
      submittedBadge: '{count} 株待审',
      producerPrefix: '生产商',
      seededPrefix: '育苗于',
      batchPassportBtn: '批次护照',
      selectAllSubmitted: '全选已提交种苗（{count}）',
      selectedSeeds: '已选 {count} 株种苗',
      colSelect: '选择',
      colSeedId: '种苗编号',
      colStatus: '状态',
      colPrevNotes: '历史备注',
      certNoLabel: '官方证书编号',
      certNoRequiredNote: '（签发认证必填）',
      certNoPlaceholder: '示例：SK-BENIH-2026-088',
      reviewNotesLabel: '审查备注',
      reviewNotesPlaceholder: '示例：现场实物与质检文件核验通过',
      rejectBtn: '驳回',
      rejectingBtn: '驳回中...',
      certifyBtn: '签发认证',
      certifyingBtn: '正在签发证书...',
      errSelectSeed: '请至少选择 1 株待审查的种苗。',
      errCertNoRequired: '签发认证前必须填写官方证书编号。',
      errDecision: '向区块链提交审核结果失败。',
      successCertified: '批次 {batchId} 中 {count} 株种苗已认证通过（{certNo}）。',
      successRejected: '批次 {batchId} 中 {count} 株种苗已被驳回（REJECTED）。',
    },
    transferModal: {
      titleProducer: '向分销商转移种苗',
      titleDistributor: '向种植户转移种苗',
      descProducer: '选择批次 {batchId} 中归属您的已认证种苗，仅可转移至已注册的分销商账号。',
      descDistributor: '选择批次 {batchId} 中归属您的已分销种苗，仅可转移至已注册的种植户账号。',
      activeOwner: '当前持有者',
      targetLabel: '目标角色',
      selectAll: '全选（{count}）',
      selectedCount: '已选 {count} 株种苗',
      noEligibleSeeds: '该批次中暂无归属您账号且状态为 {status} 的种苗。',
      colSelect: '选择',
      colSeedId: '种苗编号',
      colStatus: '状态',
      colCertNo: '证书编号',
      receiverDistLabel: '接收分销商账号',
      receiverFarmLabel: '接收种植户账号',
      reloadBtn: '刷新',
      loadingReceivers: '正在加载 {role} 账号...',
      errLoadReceivers: '从服务器加载 {role} 账号失败。',
      noReceivers: '系统中暂无已注册/已批准的 {role} 账号。',
      errSelectSeed: '请至少选择 1 株需要转移的种苗。',
      errSelectReceiver: '请先选择接收账号。',
      errSubmit: '记录种苗转移至区块链失败。',
      successMsg: '批次 {batchId} 中 {count} 株种苗已成功转移至 {receiver}（{role}）。',
      submittingBtn: '正在处理转移...',
      submitProducerBtn: '转移给分销商',
      submitDistributorBtn: '转移给种植户',
    },
    qrStickers: {
      emptyTitle: '暂无可用二维码贴纸',
      emptySubtitle: '请先登记新的育苗批次以生成数字护照二维码标签。',
      sheetTitle: '二维码贴纸列表（{count} 个批次）',
      sheetSubtitle: '可单独下载 PNG 图片或批量打印贴纸用于育苗袋/外包装。',
      printAllBtn: '打印全部贴纸',
      loadingQr: '加载二维码中...',
      failedQr: '二维码加载失败',
      retryBtn: '重试',
      unavailableQr: '暂无二维码',
      downloadPng: '下载 PNG',
      passportBtn: '护照',
    },
    distributionHistory: {
      title: '发货与所有权转移记录',
      subtitle: '账本记录的全部种苗所有权转移历史。',
      countLabel: '共 {count} 笔流转记录',
      emptyTitle: '暂无发货记录',
      emptySubtitle: '您执行的所有权转移交易将自动显示在此页面。',
      colTime: '时间',
      colBatchId: '批次编号',
      colActivity: '操作类型',
      colActorRole: '操作者与角色',
      colQty: '数量',
      colNotesLoc: '备注 / 地点',
      colPassport: '护照',
    },
    plantingForm: {
      emptyTitle: '您的账号名下暂无可定植的种苗',
      emptySubtitlePrefix: '本页面仅筛选归属',
      emptySubtitleSuffix: '的种苗，请等待分销商向您的账号转移种苗。',
      title: '单株定植与 GPS 记录表单',
      subtitlePrefix: '当前显示归属',
      subtitleSuffix: '且可定植的种苗。',
      batchLabel: '选择种苗批次',
      selectAllSeeds: '全选种苗（{count}）',
      selectedSeeds: '已选 {count} 株种苗',
      noEligibleInBatch: '该批次中暂无归属您账号的可定植种苗。',
      colSelect: '选择',
      colSeedId: '种苗编号',
      colStatus: '状态',
      colCertNo: '证书编号',
      gpsCardTitle: '获取地块 GPS 坐标',
      gpsCardHint: '到达种植地块现场后点击右侧按钮自动填入经纬度。',
      gpsBtn: '自动获取 GPS 坐标',
      gpsLocatingBtn: '正在定位 GPS...',
      gpsCaptured: '已成功获取设备坐标（精度 ±{accuracy} 米）。',
      errNoGeo: '当前浏览器不支持自动获取 GPS 定位。',
      errGeoDenied: '位置权限被拒绝，请在浏览器中允许定位或手动输入坐标。',
      errGeoUnavailable: '当前无法获取定位信号，请手动输入经纬度。',
      errGeoTimeout: '获取 GPS 超时，请重试或手动输入。',
      errGeoGeneric: '获取设备 GPS 坐标失败。',
      latLabel: '纬度（Latitude）',
      latPlaceholder: '示例：0.507068',
      lngLabel: '经度（Longitude）',
      lngPlaceholder: '示例：101.447779',
      previewLabel: '地块坐标实时预览',
      landIdLabel: '地块编号 / 园区分块',
      landIdPlaceholder: '示例：BLOCK-A12-KAMPAR',
      submitBtn: '保存定植记录',
      submittingBtn: '正在记录定植...',
      errBatchRequired: '请先选择种苗批次。',
      errSeedsRequired: '请至少选择 1 株要定植的种苗。',
      errLatRange: '纬度必须是 -90 到 90 之间的有效数字。',
      errLngRange: '经度必须是 -180 到 180 之间的有效数字。',
      errLandRequired: '请填写地块编号 / 园区分块。',
      errSubmit: '将定植记录上链失败。',
      successMsg: '批次 {batchId} 中 {count} 株种苗已记录定植于地块 {landId}。',
      summaryTitle: '批次摘要',
      summaryVariety: '品种',
      summaryOwned: '归属您的种苗',
      summaryTotal: '批次总株数',
    },
    plantedLands: {
      emptyTitle: '您的账号名下暂无已定植种苗',
      emptySubtitlePrefix: '显示状态为已种植且归属',
      mapTitle: '已定植种苗分布地图',
      mapSubtitlePrefix: '归属',
      mapSubtitleSuffix: '的种苗。点击绿色标记点或卡片上的“定位地图”按钮查看。',
      activeGpsCount: '{count} 个有效 GPS 坐标',
      mapEmpty: '暂无带有效 GPS 坐标的已种植种苗。',
      certNoLabel: '证书编号',
      nurseryDateLabel: '育苗日期',
      geoBoxTitle: '定植地块坐标',
      landIdLabel: '地块编号',
      gpsLabel: 'GPS 坐标',
      noGeoText: '该种苗尚未附带 GPS 坐标数据。',
      focusMapBtn: '定位地图',
      passportBtn: '护照',
      oneUnit: '1 株种苗',
    },
    accountSettings: {
      profileTitle: '修改账号资料',
      activeRoleLabel: '当前角色',
      nameLabel: '姓名',
      emailLabel: '电子邮箱',
      orgLabel: '机构 / 种植园名称',
      saveProfileBtn: '保存资料',
      savingProfileBtn: '正在保存资料...',
      errProfileRequired: '姓名、电子邮箱及机构/地块名称均不能为空。',
      errProfileSave: '更新账号资料失败。',
      successProfileSave: '账号资料已成功更新并保存。',
      passwordTitle: '修改密码',
      passwordSubtitle: '请使用至少 6 位字符的安全密码组合。',
      currentPwLabel: '当前密码',
      currentPwPlaceholder: '请输入当前密码',
      newPwLabel: '新密码',
      newPwPlaceholder: '至少 6 个字符',
      confirmPwLabel: '确认新密码',
      confirmPwPlaceholder: '请再次输入新密码',
      showPw: '显示密码',
      hidePw: '隐藏密码',
      updatePwBtn: '更新密码',
      updatingPwBtn: '正在更新密码...',
      errPwRequired: '请填写所有密码字段。',
      errPwMin: '新密码长度至少为 6 位。',
      errPwMismatch: '两次输入的新密码不一致。',
      errPwSave: '修改账号密码失败。',
      successPwSave: '账号密码已成功更新。',
    },
  },
};
