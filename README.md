# Katalis Dashboard Template

Template dashboard modern untuk project Katalis menggunakan React, TypeScript, TailwindCSS, dan Recharts.

## 🎨 Fitur

- **Modern UI/UX** - Design bersih dan responsif seperti TailAdmin
- **Stat Cards** - Menampilkan metrik penting (Customers, Orders, Revenue, Growth)
- **Interactive Charts** - Grafik Sales dan Statistics dengan Recharts
- **Data Tables** - Tabel Recent Orders dengan status
- **Customer Demographics** - Visualisasi data customer berdasarkan negara
- **Responsive Design** - Optimal untuk desktop, tablet, dan mobile
- **Sidebar Navigation** - Menu navigasi yang mudah digunakan
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework

## 📦 Teknologi yang Digunakan

- **React 18** - Library UI
- **TypeScript** - Type safety
- **Vite** - Build tool yang cepat
- **TailwindCSS** - Styling framework
- **Recharts** - Library untuk grafik
- **Lucide React** - Icon library

## 🚀 Instalasi

1. **Clone atau download project ini**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Jalankan development server:**
   ```bash
   npm run dev
   ```

4. **Buka browser dan akses:**
   ```
   http://localhost:5173
   ```

## 📁 Struktur Project

```
katalis-dashboard-template/
├── src/
│   ├── components/
│   │   ├── Layout.tsx              # Main layout wrapper
│   │   ├── Sidebar.tsx             # Sidebar navigation
│   │   ├── Header.tsx              # Top header
│   │   ├── StatCard.tsx            # Reusable stat card
│   │   ├── SalesChart.tsx          # Area chart component
│   │   ├── StatisticsChart.tsx     # Bar chart component
│   │   ├── RecentOrders.tsx        # Orders table
│   │   └── CustomerDemographic.tsx # Customer stats
│   ├── App.tsx                     # Main dashboard page
│   ├── index.css                   # TailwindCSS imports
│   └── main.tsx                    # Entry point
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 🎯 Cara Menggunakan Template

### 1. Mengubah Data

Edit data di `src/App.tsx`:

```typescript
// Contoh: Ubah data sales
const salesData = [
  { month: 'Jan', sales: 300 },
  { month: 'Feb', sales: 400 },
  // ... tambahkan atau ubah data
];
```

### 2. Menambah Stat Card

```typescript
<StatCard
  title="Your Title"
  value="Your Value"
  icon={YourIcon}
  trend={{ value: '10%', isPositive: true }}
  color="blue" // blue, green, purple, orange
/>
```

### 3. Menambah Menu di Sidebar

Edit `src/components/Sidebar.tsx`:

```typescript
const menuItems = [
  { icon: YourIcon, label: 'Your Menu', active: false },
  // ... tambahkan menu baru
];
```

### 4. Membuat Halaman Baru

1. Buat file baru di `src/pages/` (buat folder jika belum ada)
2. Import Layout: `import Layout from '../components/Layout'`
3. Wrap content dengan `<Layout>...</Layout>`

## 🎨 Kustomisasi Warna

Edit `tailwind.config.js` untuk mengubah tema warna:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#3b82f6', // Ubah warna primary
        // ... warna lainnya
      },
    },
  },
}
```

## 📊 Integrasi dengan Backend

Untuk menghubungkan dengan API:

1. Install axios atau fetch API
   ```bash
   npm install axios
   ```

2. Buat service untuk fetch data:
   ```typescript
   // src/services/api.ts
   import axios from 'axios';
   
   export const fetchDashboardData = async () => {
     const response = await axios.get('your-api-url');
     return response.data;
   };
   ```

3. Gunakan di component dengan useEffect:
   ```typescript
   useEffect(() => {
     fetchDashboardData().then(data => {
       // Update state dengan data dari API
     });
   }, []);
   ```

## 🔧 Build untuk Production

```bash
npm run build
```

File production akan ada di folder `dist/`

## 📱 Responsive Breakpoints

Template ini menggunakan breakpoints TailwindCSS:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🎓 Tips Development

1. **Komponen Reusable** - Semua komponen dibuat reusable untuk mudah digunakan ulang
2. **TypeScript** - Gunakan interface/type untuk data yang kompleks
3. **TailwindCSS** - Gunakan utility classes untuk styling cepat
4. **Recharts** - Lihat dokumentasi Recharts untuk kustomisasi chart lebih lanjut

## 📝 To-Do / Pengembangan Selanjutnya

- [ ] Tambah routing (React Router)
- [ ] Tambah authentication
- [ ] Tambah dark mode
- [ ] Tambah more chart types
- [ ] Tambah export to PDF/Excel
- [ ] Tambah filter dan search
- [ ] Tambah pagination untuk tabel
- [ ] Integrasi dengan real API/Backend

## 🤝 Kontribusi

Silahkan fork dan submit pull request untuk improvement!

## 📄 License

MIT License - Free to use untuk project Katalis

## 📞 Support

Jika ada pertanyaan atau butuh bantuan, silahkan buat issue di repository ini.

---

**Dibuat dengan ❤️ untuk Project Katalis
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
