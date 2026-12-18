export interface GiftAccount {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface InvitationData {
  brideName: string;
  brideParents: string;
  groomName: string;
  groomParents: string;
  dayName: string;
  dayNumber: string;
  monthYear: string;
  isoDateTime: string;
  akadTime: string;
  resepsiTime: string;
  venueLabel: string;
  venueAddress: string;
  mapsUrl: string;
  turutMengundangLeft: string[];
  turutMengundangRight: string[];
  giftAccounts: GiftAccount[];
}

export interface WishEntry {
  id: string;
  name: string;
  attendance: 'Hadir' | 'Berhalangan';
  guests: number;
  message: string;
  createdAt: string;
}

export const DEFAULT_INVITATION: InvitationData = {
  brideName: 'Nurjannah, S.Kom',
  brideParents: 'Putri Ke empat dari Ibu dan Bapak Matjeman',
  groomName: 'Afrido Safrian, S.Sos',
  groomParents: 'Putra Pertama dari Ibu dan Bapak Joko Handoko',
  dayName: 'Minggu',
  dayNumber: '03',
  monthYear: 'Januari 2027',
  isoDateTime: '2027-01-03T07:30:00+07:00',
  akadTime: '07.30 WIB s/d selesai',
  resepsiTime: '13.00 WIB s/d selesai',
  venueLabel: 'Bertempat di kediaman mempelai wanita',
  venueAddress: 'Jl. Raya Desa Kapur Gg. Amanah',
  mapsUrl: 'https://maps.google.com/?q=Jl.+Raya+Desa+Kapur+Gg.+Amanah',
  turutMengundangLeft: [
    'Bapak Jhoni/istri',
    'Bapak Abdul Muin/istri',
    'Bapak Saputra/istri',
    'Ibu Darmawati',
    'Bapak Nazir/istri',
  ],
  turutMengundangRight: [
    'Bapak Mawardi/istri',
    'Bapak Sukur ismail/istri',
  ],
  giftAccounts: [
    {
      bankName: 'Bank Jago',
      accountNumber: '107983511000',
      accountHolder: 'Nurjannah',
    },
    {
      bankName: 'Bank Mandiri',
      accountNumber: '1460022788439',
      accountHolder: 'AFRIDO SAFRIAN',
    },
  ],
};

export const INITIAL_WISHES: WishEntry[] = [
  {
    id: 'wish-1',
    name: 'Keluarga Besar Bapak Jhoni',
    attendance: 'Hadir',
    guests: 2,
    message:
      'Barakallahu lakuma wa baraka alaikuma wa jama’a bainakuma fi khair. Semoga menjadi keluarga sakinah, mawaddah, warahmah.',
    createdAt: '2026-12-01T09:15:00Z',
  },
  {
    id: 'wish-2',
    name: 'Rizky Pratama & Rekan',
    attendance: 'Hadir',
    guests: 2,
    message:
      'Selamat menempuh hidup baru untuk Nurjannah & Afrido. Semoga dilancarkan hingga hari H dan selalu penuh keberkahan.',
    createdAt: '2026-12-03T14:20:00Z',
  },
];
