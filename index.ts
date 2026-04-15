import { useState, useEffect, useCallback } from 'react';

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const TIMES = ['08:00-10:00', '10:00-12:00', '14:00-16:00', '16:00-18:00'];

const DEFAULT_DATA = {
  users: [
    {
      id: 'admin1',
      username: 'admin',
      password: 'admin123',
      role: 'admin',
      name: 'Administration',
      filiere: null,
    },
    {
      id: 'prof1',
      username: 'prof.ahmed',
      password: 'prof123',
      role: 'professeur',
      name: 'Ahmed Bennani',
      filiere: 'Coiffure',
    },
    {
      id: 'prof2',
      username: 'prof.fatima',
      password: 'prof123',
      role: 'professeur',
      name: 'Fatima Zahra',
      filiere: 'Pâtisserie',
    },
    {
      id: 'prof3',
      username: 'prof.karim',
      password: 'prof123',
      role: 'professeur',
      name: 'Karim Idrissi',
      filiere: 'Informatique',
    },
    {
      id: 'etud1',
      username: 'sara.el',
      password: 'etud123',
      role: 'etudiant',
      name: 'Sara El Amrani',
      filiere: 'Coiffure',
    },
    {
      id: 'etud2',
      username: 'youssef.b',
      password: 'etud123',
      role: 'etudiant',
      name: 'Youssef Bouazza',
      filiere: 'Pâtisserie',
    },
    {
      id: 'etud3',
      username: 'amina.h',
      password: 'etud123',
      role: 'etudiant',
      name: 'Amina Hajji',
      filiere: 'Informatique',
    },
    {
      id: 'etud4',
      username: 'omar.t',
      password: 'etud123',
      role: 'etudiant',
      name: 'Omar Tazi',
      filiere: 'Coiffure',
    },
    {
      id: 'etud5',
      username: 'khadija.m',
      password: 'etud123',
      role: 'etudiant',
      name: 'Khadija Mouline',
      filiere: 'Informatique',
    },
  ],
  filieres: ['Coiffure', 'Pâtisserie', 'Informatique'],
  planning: [
    {
      day: 'Lundi',
      time: '08:00-10:00',
      filiere: 'Coiffure',
      matiere: 'Coupe Femme',
      prof: 'prof1',
      salle: 'Salle A1',
    },
    {
      day: 'Lundi',
      time: '10:00-12:00',
      filiere: 'Coiffure',
      matiere: 'Coloration',
      prof: 'prof1',
      salle: 'Salle A1',
    },
    {
      day: 'Lundi',
      time: '08:00-10:00',
      filiere: 'Pâtisserie',
      matiere: 'Viennoiserie',
      prof: 'prof2',
      salle: 'Atelier B1',
    },
    {
      day: 'Lundi',
      time: '10:00-12:00',
      filiere: 'Pâtisserie',
      matiere: 'Décoration Gâteaux',
      prof: 'prof2',
      salle: 'Atelier B1',
    },
    {
      day: 'Lundi',
      time: '08:00-10:00',
      filiere: 'Informatique',
      matiere: 'Programmation Web',
      prof: 'prof3',
      salle: 'Labo C1',
    },
    {
      day: 'Lundi',
      time: '10:00-12:00',
      filiere: 'Informatique',
      matiere: 'Base de données',
      prof: 'prof3',
      salle: 'Labo C1',
    },
    {
      day: 'Mardi',
      time: '08:00-10:00',
      filiere: 'Coiffure',
      matiere: 'Brushing',
      prof: 'prof1',
      salle: 'Salle A1',
    },
    {
      day: 'Mardi',
      time: '10:00-12:00',
      filiere: 'Coiffure',
      matiere: 'Soin Capillaire',
      prof: 'prof1',
      salle: 'Salle A2',
    },
    {
      day: 'Mardi',
      time: '14:00-16:00',
      filiere: 'Pâtisserie',
      matiere: 'Chocolaterie',
      prof: 'prof2',
      salle: 'Atelier B1',
    },
    {
      day: 'Mardi',
      time: '08:00-10:00',
      filiere: 'Informatique',
      matiere: 'Réseaux',
      prof: 'prof3',
      salle: 'Labo C1',
    },
    {
      day: 'Mercredi',
      time: '08:00-10:00',
      filiere: 'Coiffure',
      matiere: 'Coupe Homme',
      prof: 'prof1',
      salle: 'Salle A1',
    },
    {
      day: 'Mercredi',
      time: '10:00-12:00',
      filiere: 'Pâtisserie',
      matiere: 'Boulangerie',
      prof: 'prof2',
      salle: 'Atelier B2',
    },
    {
      day: 'Mercredi',
      time: '14:00-16:00',
      filiere: 'Informatique',
      matiere: 'Bureautique',
      prof: 'prof3',
      salle: 'Labo C2',
    },
    {
      day: 'Jeudi',
      time: '08:00-10:00',
      filiere: 'Coiffure',
      matiere: 'Maquillage',
      prof: 'prof1',
      salle: 'Salle A2',
    },
    {
      day: 'Jeudi',
      time: '10:00-12:00',
      filiere: 'Pâtisserie',
      matiere: 'Pâtisserie Marocaine',
      prof: 'prof2',
      salle: 'Atelier B1',
    },
    {
      day: 'Jeudi',
      time: '14:00-16:00',
      filiere: 'Informatique',
      matiere: 'Programmation Web',
      prof: 'prof3',
      salle: 'Labo C1',
    },
    {
      day: 'Vendredi',
      time: '08:00-10:00',
      filiere: 'Coiffure',
      matiere: 'Stage Pratique',
      prof: 'prof1',
      salle: 'Salon',
    },
    {
      day: 'Vendredi',
      time: '08:00-10:00',
      filiere: 'Pâtisserie',
      matiere: 'Stage Pratique',
      prof: 'prof2',
      salle: 'Cuisine',
    },
    {
      day: 'Vendredi',
      time: '08:00-10:00',
      filiere: 'Informatique',
      matiere: 'Projet',
      prof: 'prof3',
      salle: 'Labo C1',
    },
  ],
  absences: [
    {
      id: 'abs1',
      etudiantId: 'etud1',
      date: '2026-04-13',
      seance: '08:00-10:00',
      matiere: 'Coupe Femme',
      justifiee: false,
    },
    {
      id: 'abs2',
      etudiantId: 'etud3',
      date: '2026-04-10',
      seance: '14:00-16:00',
      matiere: 'Bureautique',
      justifiee: true,
    },
  ],
  notes: [
    {
      id: 'n1',
      etudiantId: 'etud1',
      matiere: 'Coupe Femme',
      note: 16,
      type: 'Contrôle 1',
      filiere: 'Coiffure',
    },
    {
      id: 'n1b',
      etudiantId: 'etud1',
      matiere: 'Coloration',
      note: 14.5,
      type: 'Contrôle 1',
      filiere: 'Coiffure',
    },
    {
      id: 'n2',
      etudiantId: 'etud4',
      matiere: 'Coupe Femme',
      note: 12,
      type: 'Contrôle 1',
      filiere: 'Coiffure',
    },
    {
      id: 'n3',
      etudiantId: 'etud2',
      matiere: 'Viennoiserie',
      note: 18,
      type: 'Contrôle 1',
      filiere: 'Pâtisserie',
    },
    {
      id: 'n4',
      etudiantId: 'etud3',
      matiere: 'Programmation Web',
      note: 15,
      type: 'Contrôle 1',
      filiere: 'Informatique',
    },
    {
      id: 'n5',
      etudiantId: 'etud5',
      matiere: 'Programmation Web',
      note: 17,
      type: 'Contrôle 1',
      filiere: 'Informatique',
    },
    {
      id: 'n6',
      etudiantId: 'etud5',
      matiere: 'Base de données',
      note: 14,
      type: 'Contrôle 1',
      filiere: 'Informatique',
    },
  ],
};

// Icons as simple SVG components
const Icons = {
  Calendar: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  ),
  Users: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  Check: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  ),
  Star: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Logout: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  ),
  Lock: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  ),
  Plus: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  Trash: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
  ),
  Home: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  Settings: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
};

const ROLE_COLORS = {
  admin: {
    primary: '#0C4A6E',
    accent: '#0EA5E9',
    bg: '#F0F9FF',
    light: '#E0F2FE',
  },
  professeur: {
    primary: '#166534',
    accent: '#22C55E',
    bg: '#F0FDF4',
    light: '#DCFCE7',
  },
  etudiant: {
    primary: '#7C2D12',
    accent: '#F97316',
    bg: '#FFF7ED',
    light: '#FFEDD5',
  },
};

const ROLE_LABELS = {
  admin: 'Administration',
  professeur: 'Professeur',
  etudiant: 'Étudiant',
};

export default function SchoolManagement() {
  const [data, setData] = useState(DEFAULT_DATA);
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loaded, setLoaded] = useState(false);

  // Persistent storage
  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get('school-data');
        if (result?.value) {
          setData(JSON.parse(result.value));
        }
      } catch {
        /* first load */
      }
      setLoaded(true);
    })();
  }, []);

  const saveData = useCallback(async (newData) => {
    setData(newData);
    try {
      await window.storage.set('school-data', JSON.stringify(newData));
    } catch {
      /* silent */
    }
  }, []);

  const handleLogin = () => {
    const found = data.users.find(
      (u) =>
        u.username === loginForm.username && u.password === loginForm.password
    );
    if (found) {
      setUser(found);
      setPage('dashboard');
      setLoginError('');
    } else {
      setLoginError("Nom d'utilisateur ou mot de passe incorrect");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setPage('dashboard');
    setLoginForm({ username: '', password: '' });
  };

  if (!loaded)
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        Chargement...
      </div>
    );

  if (!user)
    return (
      <LoginPage
        form={loginForm}
        setForm={setLoginForm}
        error={loginError}
        onLogin={handleLogin}
      />
    );

  const colors = ROLE_COLORS[user.role];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.bg,
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <Sidebar
        user={user}
        page={page}
        setPage={setPage}
        onLogout={handleLogout}
        colors={colors}
      />
      <div style={{ marginLeft: 260, padding: '28px 36px' }}>
        {page === 'dashboard' && (
          <Dashboard user={user} data={data} colors={colors} />
        )}
        {page === 'planning' && (
          <Planning
            user={user}
            data={data}
            saveData={saveData}
            colors={colors}
          />
        )}
        {page === 'absences' && (
          <Absences
            user={user}
            data={data}
            saveData={saveData}
            colors={colors}
          />
        )}
        {page === 'notes' && (
          <Notes user={user} data={data} saveData={saveData} colors={colors} />
        )}
        {page === 'users' && user.role === 'admin' && (
          <UserManagement data={data} saveData={saveData} colors={colors} />
        )}
      </div>
    </div>
  );
}

/* ============ LOGIN ============ */
function LoginPage({ form, setForm, error, onLogin }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #0C4A6E 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <div
        style={{
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
          borderRadius: 24,
          padding: '48px 44px',
          width: 420,
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: 'linear-gradient(135deg, #0EA5E9, #06B6D4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              boxShadow: '0 8px 30px rgba(14,165,233,0.4)',
            }}
          >
            <Icons.Lock />
          </div>
          <h1
            style={{
              color: '#fff',
              fontSize: 26,
              fontWeight: 700,
              margin: 0,
              letterSpacing: '-0.5px',
            }}
          >
            Espace Connexion
          </h1>
          <p
            style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: 14,
              marginTop: 8,
            }}
          >
            Centre de Formation Professionnelle
          </p>
        </div>

        {error && (
          <div
            style={{
              background: 'rgba(239,68,68,0.15)',
              border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 12,
              padding: '12px 16px',
              marginBottom: 20,
              color: '#FCA5A5',
              fontSize: 13,
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}

        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: 12,
              fontWeight: 500,
              display: 'block',
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            Nom d'utilisateur
          </label>
          <input
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && onLogin()}
            placeholder="Entrez votre identifiant"
            style={{
              width: '100%',
              padding: '14px 18px',
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.06)',
              color: '#fff',
              fontSize: 15,
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color 0.2s',
            }}
          />
        </div>

        <div style={{ marginBottom: 28 }}>
          <label
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: 12,
              fontWeight: 500,
              display: 'block',
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            Mot de passe
          </label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && onLogin()}
            placeholder="Entrez votre mot de passe"
            style={{
              width: '100%',
              padding: '14px 18px',
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.06)',
              color: '#fff',
              fontSize: 15,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <button
          onClick={onLogin}
          style={{
            width: '100%',
            padding: '15px',
            borderRadius: 12,
            border: 'none',
            background: 'linear-gradient(135deg, #0EA5E9, #06B6D4)',
            color: '#fff',
            fontSize: 16,
            fontWeight: 600,
            cursor: 'pointer',
            letterSpacing: 0.5,
            boxShadow: '0 8px 25px rgba(14,165,233,0.35)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 12px 35px rgba(14,165,233,0.45)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 8px 25px rgba(14,165,233,0.35)';
          }}
        >
          Se Connecter
        </button>

        <div
          style={{
            marginTop: 32,
            padding: '20px 18px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: 14,
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <p
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: 11,
              margin: '0 0 10px',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              fontWeight: 600,
            }}
          >
            Comptes de démonstration
          </p>
          {[
            { label: 'Admin', user: 'admin', pass: 'admin123' },
            { label: 'Professeur', user: 'prof.ahmed', pass: 'prof123' },
            { label: 'Étudiant', user: 'sara.el', pass: 'etud123' },
          ].map((acc) => (
            <div
              key={acc.user}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
                {acc.label}
              </span>
              <span
                style={{
                  color: 'rgba(255,255,255,0.35)',
                  fontSize: 12,
                  fontFamily: 'monospace',
                }}
              >
                {acc.user} / {acc.pass}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============ SIDEBAR ============ */
function Sidebar({ user, page, setPage, onLogout, colors }) {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: <Icons.Home /> },
    { id: 'planning', label: 'Emploi du temps', icon: <Icons.Calendar /> },
  ];
  if (user.role !== 'etudiant')
    menuItems.push({
      id: 'absences',
      label: 'Absences',
      icon: <Icons.Check />,
    });
  if (user.role === 'etudiant')
    menuItems.push({
      id: 'absences',
      label: 'Mes Absences',
      icon: <Icons.Check />,
    });
  menuItems.push({
    id: 'notes',
    label: user.role === 'etudiant' ? 'Mes Notes' : 'Notes',
    icon: <Icons.Star />,
  });
  if (user.role === 'admin')
    menuItems.push({
      id: 'users',
      label: 'Gestion Utilisateurs',
      icon: <Icons.Users />,
    });

  return (
    <div
      style={{
        width: 260,
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        background: `linear-gradient(180deg, ${colors.primary} 0%, ${colors.primary}ee 100%)`,
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
        boxShadow: '4px 0 20px rgba(0,0,0,0.15)',
      }}
    >
      <div
        style={{
          padding: '28px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: '-0.3px',
          }}
        >
          Centre de Formation
        </h2>
        <p style={{ margin: '4px 0 0', fontSize: 12, opacity: 0.6 }}>
          Professionnelle
        </p>
      </div>

      <div
        style={{
          padding: '20px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <div
          style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: 14,
            padding: '14px 16px',
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 600 }}>{user.name}</div>
          <div
            style={{
              display: 'inline-block',
              marginTop: 6,
              padding: '3px 10px',
              borderRadius: 20,
              background: colors.accent,
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 0.8,
            }}
          >
            {ROLE_LABELS[user.role]}
          </div>
          {user.filiere && (
            <div style={{ fontSize: 12, opacity: 0.6, marginTop: 6 }}>
              {user.filiere}
            </div>
          )}
        </div>
      </div>

      <nav style={{ flex: 1, padding: '16px 12px' }}>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              width: '100%',
              padding: '12px 16px',
              borderRadius: 12,
              border: 'none',
              background:
                page === item.id ? 'rgba(255,255,255,0.18)' : 'transparent',
              color: '#fff',
              fontSize: 14,
              fontWeight: page === item.id ? 600 : 400,
              cursor: 'pointer',
              marginBottom: 4,
              transition: 'all 0.2s',
              opacity: page === item.id ? 1 : 0.7,
            }}
            onMouseOver={(e) => {
              if (page !== item.id)
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
            }}
            onMouseOut={(e) => {
              if (page !== item.id)
                e.currentTarget.style.background = 'transparent';
            }}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </nav>

      <div style={{ padding: '16px' }}>
        <button
          onClick={onLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            width: '100%',
            padding: '12px 16px',
            borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.15)',
            background: 'rgba(255,255,255,0.05)',
            color: '#fff',
            fontSize: 14,
            cursor: 'pointer',
            fontWeight: 500,
            opacity: 0.8,
          }}
        >
          <Icons.Logout /> Déconnexion
        </button>
      </div>
    </div>
  );
}

/* ============ CARD ============ */
function Card({ title, children, style: s, colors, action }) {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 18,
        padding: '24px 28px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        border: '1px solid #f0f0f0',
        ...s,
      }}
    >
      {title && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: 17,
              fontWeight: 700,
              color: colors?.primary || '#1E293B',
              letterSpacing: '-0.3px',
            }}
          >
            {title}
          </h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

/* ============ STAT BOX ============ */
function StatBox({ icon, label, value, color, bg }) {
  return (
    <div
      style={{
        background: bg || '#F8FAFC',
        borderRadius: 16,
        padding: '22px 24px',
        border: '1px solid #F1F5F9',
        flex: 1,
        minWidth: 160,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 10,
        }}
      >
        <div style={{ color }}>{icon}</div>
        <span style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>
          {label}
        </span>
      </div>
      <div
        style={{ fontSize: 32, fontWeight: 800, color, letterSpacing: '-1px' }}
      >
        {value}
      </div>
    </div>
  );
}

/* ============ DASHBOARD ============ */
function Dashboard({ user, data, colors }) {
  const students = data.users.filter((u) => u.role === 'etudiant');
  const profs = data.users.filter((u) => u.role === 'professeur');
  const myAbsences = data.absences.filter((a) => a.etudiantId === user.id);
  const myNotes = data.notes.filter((n) => n.etudiantId === user.id);
  const avg = myNotes.length
    ? (myNotes.reduce((s, n) => s + n.note, 0) / myNotes.length).toFixed(2)
    : '—';

  return (
    <div>
      <h2
        style={{
          margin: '0 0 8px',
          fontSize: 26,
          fontWeight: 800,
          color: colors.primary,
          letterSpacing: '-0.5px',
        }}
      >
        Bienvenue, {user.name.split(' ')[0]} 👋
      </h2>
      <p style={{ color: '#94A3B8', fontSize: 14, margin: '0 0 28px' }}>
        {new Date().toLocaleDateString('fr-FR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </p>

      <div
        style={{ display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}
      >
        {user.role === 'admin' && (
          <>
            <StatBox
              icon={<Icons.Users />}
              label="Étudiants"
              value={students.length}
              color={colors.accent}
              bg={colors.light}
            />
            <StatBox
              icon={<Icons.Users />}
              label="Professeurs"
              value={profs.length}
              color="#8B5CF6"
              bg="#F5F3FF"
            />
            <StatBox
              icon={<Icons.Calendar />}
              label="Filières"
              value={data.filieres.length}
              color="#F59E0B"
              bg="#FFFBEB"
            />
            <StatBox
              icon={<Icons.Check />}
              label="Absences"
              value={data.absences.length}
              color="#EF4444"
              bg="#FEF2F2"
            />
          </>
        )}
        {user.role === 'professeur' && (
          <>
            <StatBox
              icon={<Icons.Users />}
              label="Mes Étudiants"
              value={students.filter((s) => s.filiere === user.filiere).length}
              color={colors.accent}
              bg={colors.light}
            />
            <StatBox
              icon={<Icons.Check />}
              label="Absences Enregistrées"
              value={
                data.absences.filter((a) => {
                  const et = data.users.find((u) => u.id === a.etudiantId);
                  return et?.filiere === user.filiere;
                }).length
              }
              color="#EF4444"
              bg="#FEF2F2"
            />
            <StatBox
              icon={<Icons.Star />}
              label="Notes Saisies"
              value={
                data.notes.filter((n) => n.filiere === user.filiere).length
              }
              color="#8B5CF6"
              bg="#F5F3FF"
            />
          </>
        )}
        {user.role === 'etudiant' && (
          <>
            <StatBox
              icon={<Icons.Star />}
              label="Moyenne Générale"
              value={avg}
              color={colors.accent}
              bg={colors.light}
            />
            <StatBox
              icon={<Icons.Check />}
              label="Absences"
              value={myAbsences.length}
              color="#EF4444"
              bg="#FEF2F2"
            />
            <StatBox
              icon={<Icons.Star />}
              label="Notes"
              value={myNotes.length}
              color="#8B5CF6"
              bg="#F5F3FF"
            />
          </>
        )}
      </div>

      {/* Today's schedule */}
      <Card title="Emploi du temps - Aujourd'hui" colors={colors}>
        {(() => {
          const today = DAYS[new Date().getDay() - 1] || 'Lundi';
          const filiere =
            user.role === 'etudiant'
              ? user.filiere
              : user.role === 'professeur'
              ? user.filiere
              : null;
          const slots = data.planning.filter(
            (p) => p.day === today && (!filiere || p.filiere === filiere)
          );
          if (!slots.length)
            return (
              <p style={{ color: '#94A3B8', fontSize: 14 }}>
                Pas de cours aujourd'hui
              </p>
            );
          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {slots.map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '14px 18px',
                    borderRadius: 12,
                    background: colors.light,
                    border: `1px solid ${colors.accent}22`,
                  }}
                >
                  <div
                    style={{
                      padding: '6px 14px',
                      borderRadius: 8,
                      background: colors.accent,
                      color: '#fff',
                      fontSize: 12,
                      fontWeight: 700,
                      minWidth: 100,
                      textAlign: 'center',
                    }}
                  >
                    {s.time}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 14,
                        color: colors.primary,
                      }}
                    >
                      {s.matiere}
                    </div>
                    <div style={{ fontSize: 12, color: '#94A3B8' }}>
                      {s.salle} • {s.filiere}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </Card>
    </div>
  );
}

/* ============ PLANNING ============ */
function Planning({ user, data, saveData, colors }) {
  const [selFiliere, setSelFiliere] = useState(
    user.filiere || data.filieres[0]
  );
  const [adding, setAdding] = useState(false);
  const [newSlot, setNewSlot] = useState({
    day: 'Lundi',
    time: '08:00-10:00',
    matiere: '',
    salle: '',
    filiere: selFiliere,
    prof: '',
  });

  const slots = data.planning.filter((p) => p.filiere === selFiliere);
  const canEdit = user.role === 'admin';

  const addSlot = () => {
    if (!newSlot.matiere || !newSlot.salle) return;
    const updated = {
      ...data,
      planning: [...data.planning, { ...newSlot, filiere: selFiliere }],
    };
    saveData(updated);
    setAdding(false);
    setNewSlot({
      day: 'Lundi',
      time: '08:00-10:00',
      matiere: '',
      salle: '',
      filiere: selFiliere,
      prof: '',
    });
  };

  const removeSlot = (idx) => {
    const fSlots = data.planning.filter((p) => p.filiere === selFiliere);
    const toRemove = fSlots[idx];
    const pi = data.planning.indexOf(toRemove);
    const updated = {
      ...data,
      planning: data.planning.filter((_, i) => i !== pi),
    };
    saveData(updated);
  };

  return (
    <div>
      <h2
        style={{
          margin: '0 0 24px',
          fontSize: 26,
          fontWeight: 800,
          color: colors.primary,
        }}
      >
        Emploi du Temps
      </h2>
      <div
        style={{
          display: 'flex',
          gap: 10,
          marginBottom: 24,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        {data.filieres.map((f) => (
          <button
            key={f}
            onClick={() => setSelFiliere(f)}
            style={{
              padding: '10px 22px',
              borderRadius: 12,
              border: 'none',
              background: selFiliere === f ? colors.accent : '#fff',
              color: selFiliere === f ? '#fff' : '#64748B',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            {f}
          </button>
        ))}
        {canEdit && (
          <button
            onClick={() => setAdding(!adding)}
            style={{
              padding: '10px 18px',
              borderRadius: 12,
              border: `2px dashed ${colors.accent}`,
              background: 'transparent',
              color: colors.accent,
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Icons.Plus /> Ajouter
          </button>
        )}
      </div>

      {adding && canEdit && (
        <Card colors={colors} style={{ marginBottom: 20 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr auto',
              gap: 12,
              alignItems: 'end',
            }}
          >
            <div>
              <label style={labelStyle}>Jour</label>
              <select
                value={newSlot.day}
                onChange={(e) =>
                  setNewSlot({ ...newSlot, day: e.target.value })
                }
                style={inputStyle}
              >
                {DAYS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Horaire</label>
              <select
                value={newSlot.time}
                onChange={(e) =>
                  setNewSlot({ ...newSlot, time: e.target.value })
                }
                style={inputStyle}
              >
                {TIMES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Matière</label>
              <input
                value={newSlot.matiere}
                onChange={(e) =>
                  setNewSlot({ ...newSlot, matiere: e.target.value })
                }
                style={inputStyle}
                placeholder="Ex: Coupe Femme"
              />
            </div>
            <div>
              <label style={labelStyle}>Salle</label>
              <input
                value={newSlot.salle}
                onChange={(e) =>
                  setNewSlot({ ...newSlot, salle: e.target.value })
                }
                style={inputStyle}
                placeholder="Ex: Salle A1"
              />
            </div>
            <button
              onClick={addSlot}
              style={{
                padding: '10px 20px',
                borderRadius: 10,
                border: 'none',
                background: colors.accent,
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: 13,
              }}
            >
              Ajouter
            </button>
          </div>
        </Card>
      )}

      <Card colors={colors}>
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: '0 6px',
            }}
          >
            <thead>
              <tr>
                <th style={thStyle}>Horaire</th>
                {DAYS.map((d) => (
                  <th key={d} style={thStyle}>
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TIMES.map((time) => (
                <tr key={time}>
                  <td
                    style={{
                      ...tdStyle,
                      fontWeight: 700,
                      color: colors.primary,
                      fontSize: 12,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {time}
                  </td>
                  {DAYS.map((day) => {
                    const slot = slots.find(
                      (s) => s.day === day && s.time === time
                    );
                    return (
                      <td key={day} style={tdStyle}>
                        {slot ? (
                          <div
                            style={{
                              background: colors.light,
                              borderRadius: 10,
                              padding: '10px 12px',
                              borderLeft: `3px solid ${colors.accent}`,
                              position: 'relative',
                            }}
                          >
                            <div
                              style={{
                                fontWeight: 600,
                                fontSize: 13,
                                color: colors.primary,
                              }}
                            >
                              {slot.matiere}
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                color: '#94A3B8',
                                marginTop: 3,
                              }}
                            >
                              {slot.salle}
                            </div>
                            {canEdit && (
                              <button
                                onClick={() => {
                                  const idx = slots.indexOf(slot);
                                  removeSlot(idx);
                                }}
                                style={{
                                  position: 'absolute',
                                  top: 6,
                                  right: 6,
                                  background: 'none',
                                  border: 'none',
                                  cursor: 'pointer',
                                  color: '#CBD5E1',
                                  padding: 2,
                                }}
                              >
                                <Icons.Trash />
                              </button>
                            )}
                          </div>
                        ) : (
                          <div
                            style={{
                              color: '#E2E8F0',
                              fontSize: 20,
                              textAlign: 'center',
                            }}
                          >
                            —
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* ============ ABSENCES ============ */
function Absences({ user, data, saveData, colors }) {
  const [selFiliere, setSelFiliere] = useState(
    user.filiere || data.filieres[0]
  );
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    etudiantId: '',
    date: '',
    seance: '08:00-10:00',
    matiere: '',
  });

  const canEdit = user.role === 'professeur' || user.role === 'admin';
  const students = data.users.filter(
    (u) => u.role === 'etudiant' && u.filiere === selFiliere
  );

  let absences = data.absences;
  if (user.role === 'etudiant')
    absences = absences.filter((a) => a.etudiantId === user.id);
  else
    absences = absences.filter((a) => {
      const et = data.users.find((u) => u.id === a.etudiantId);
      return et?.filiere === selFiliere;
    });

  const addAbsence = () => {
    if (!form.etudiantId || !form.date || !form.matiere) return;
    const newAbs = { id: 'abs' + Date.now(), ...form, justifiee: false };
    saveData({ ...data, absences: [...data.absences, newAbs] });
    setAdding(false);
    setForm({ etudiantId: '', date: '', seance: '08:00-10:00', matiere: '' });
  };

  const toggleJustifiee = (id) => {
    if (!canEdit) return;
    saveData({
      ...data,
      absences: data.absences.map((a) =>
        a.id === id ? { ...a, justifiee: !a.justifiee } : a
      ),
    });
  };

  const deleteAbsence = (id) => {
    saveData({ ...data, absences: data.absences.filter((a) => a.id !== id) });
  };

  return (
    <div>
      <h2
        style={{
          margin: '0 0 24px',
          fontSize: 26,
          fontWeight: 800,
          color: colors.primary,
        }}
      >
        {user.role === 'etudiant' ? 'Mes Absences' : 'Gestion des Absences'}
      </h2>

      {user.role !== 'etudiant' && (
        <div
          style={{
            display: 'flex',
            gap: 10,
            marginBottom: 24,
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          {data.filieres.map((f) => (
            <button
              key={f}
              onClick={() => setSelFiliere(f)}
              style={{
                padding: '10px 22px',
                borderRadius: 12,
                border: 'none',
                background: selFiliere === f ? colors.accent : '#fff',
                color: selFiliere === f ? '#fff' : '#64748B',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              {f}
            </button>
          ))}
          {canEdit && (
            <button
              onClick={() => setAdding(!adding)}
              style={{
                padding: '10px 18px',
                borderRadius: 12,
                border: `2px dashed ${colors.accent}`,
                background: 'transparent',
                color: colors.accent,
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Icons.Plus /> Enregistrer Absence
            </button>
          )}
        </div>
      )}

      {adding && canEdit && (
        <Card colors={colors} style={{ marginBottom: 20 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr auto',
              gap: 12,
              alignItems: 'end',
            }}
          >
            <div>
              <label style={labelStyle}>Étudiant</label>
              <select
                value={form.etudiantId}
                onChange={(e) =>
                  setForm({ ...form, etudiantId: e.target.value })
                }
                style={inputStyle}
              >
                <option value="">Choisir...</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Séance</label>
              <select
                value={form.seance}
                onChange={(e) => setForm({ ...form, seance: e.target.value })}
                style={inputStyle}
              >
                {TIMES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Matière</label>
              <input
                value={form.matiere}
                onChange={(e) => setForm({ ...form, matiere: e.target.value })}
                style={inputStyle}
                placeholder="Ex: Coupe Femme"
              />
            </div>
            <button
              onClick={addAbsence}
              style={{
                padding: '10px 20px',
                borderRadius: 10,
                border: 'none',
                background: colors.accent,
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: 13,
              }}
            >
              Ajouter
            </button>
          </div>
        </Card>
      )}

      <Card colors={colors}>
        {absences.length === 0 ? (
          <p
            style={{
              color: '#94A3B8',
              textAlign: 'center',
              padding: 30,
              fontSize: 14,
            }}
          >
            Aucune absence enregistrée
          </p>
        ) : (
          <table
            style={{
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: '0 6px',
            }}
          >
            <thead>
              <tr>
                <th style={thStyle}>Étudiant</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Séance</th>
                <th style={thStyle}>Matière</th>
                <th style={thStyle}>Statut</th>
                {canEdit && <th style={thStyle}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {absences.map((a) => {
                const et = data.users.find((u) => u.id === a.etudiantId);
                return (
                  <tr key={a.id}>
                    <td style={tdStyle}>
                      <span style={{ fontWeight: 600, color: colors.primary }}>
                        {et?.name || '—'}
                      </span>
                    </td>
                    <td style={tdStyle}>{a.date}</td>
                    <td style={tdStyle}>{a.seance}</td>
                    <td style={tdStyle}>{a.matiere}</td>
                    <td style={tdStyle}>
                      <span
                        style={{
                          padding: '4px 14px',
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: 600,
                          background: a.justifiee ? '#DCFCE7' : '#FEE2E2',
                          color: a.justifiee ? '#16A34A' : '#DC2626',
                        }}
                      >
                        {a.justifiee ? 'Justifiée' : 'Non justifiée'}
                      </span>
                    </td>
                    {canEdit && (
                      <td style={tdStyle}>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            onClick={() => toggleJustifiee(a.id)}
                            style={actionBtnStyle(colors.accent)}
                          >
                            {a.justifiee ? 'Retirer' : 'Justifier'}
                          </button>
                          <button
                            onClick={() => deleteAbsence(a.id)}
                            style={actionBtnStyle('#EF4444')}
                          >
                            <Icons.Trash />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

/* ============ NOTES ============ */
function Notes({ user, data, saveData, colors }) {
  const [selFiliere, setSelFiliere] = useState(
    user.filiere || data.filieres[0]
  );
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    etudiantId: '',
    matiere: '',
    note: '',
    type: 'Contrôle 1',
  });

  const canEdit = user.role === 'professeur' || user.role === 'admin';
  const students = data.users.filter(
    (u) => u.role === 'etudiant' && u.filiere === selFiliere
  );

  let notes = data.notes;
  if (user.role === 'etudiant')
    notes = notes.filter((n) => n.etudiantId === user.id);
  else notes = notes.filter((n) => n.filiere === selFiliere);

  const addNote = () => {
    if (!form.etudiantId || !form.matiere || form.note === '') return;
    const newNote = {
      id: 'n' + Date.now(),
      ...form,
      note: parseFloat(form.note),
      filiere: selFiliere,
    };
    saveData({ ...data, notes: [...data.notes, newNote] });
    setAdding(false);
    setForm({ etudiantId: '', matiere: '', note: '', type: 'Contrôle 1' });
  };

  const deleteNote = (id) => {
    saveData({ ...data, notes: data.notes.filter((n) => n.id !== id) });
  };

  return (
    <div>
      <h2
        style={{
          margin: '0 0 24px',
          fontSize: 26,
          fontWeight: 800,
          color: colors.primary,
        }}
      >
        {user.role === 'etudiant' ? 'Mes Notes' : 'Gestion des Notes'}
      </h2>

      {user.role !== 'etudiant' && (
        <div
          style={{
            display: 'flex',
            gap: 10,
            marginBottom: 24,
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          {data.filieres.map((f) => (
            <button
              key={f}
              onClick={() => setSelFiliere(f)}
              style={{
                padding: '10px 22px',
                borderRadius: 12,
                border: 'none',
                background: selFiliere === f ? colors.accent : '#fff',
                color: selFiliere === f ? '#fff' : '#64748B',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              {f}
            </button>
          ))}
          {canEdit && (
            <button
              onClick={() => setAdding(!adding)}
              style={{
                padding: '10px 18px',
                borderRadius: 12,
                border: `2px dashed ${colors.accent}`,
                background: 'transparent',
                color: colors.accent,
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Icons.Plus /> Ajouter Note
            </button>
          )}
        </div>
      )}

      {adding && canEdit && (
        <Card colors={colors} style={{ marginBottom: 20 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr auto',
              gap: 12,
              alignItems: 'end',
            }}
          >
            <div>
              <label style={labelStyle}>Étudiant</label>
              <select
                value={form.etudiantId}
                onChange={(e) =>
                  setForm({ ...form, etudiantId: e.target.value })
                }
                style={inputStyle}
              >
                <option value="">Choisir...</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Matière</label>
              <input
                value={form.matiere}
                onChange={(e) => setForm({ ...form, matiere: e.target.value })}
                style={inputStyle}
                placeholder="Ex: Coupe Femme"
              />
            </div>
            <div>
              <label style={labelStyle}>Note (/20)</label>
              <input
                type="number"
                min="0"
                max="20"
                step="0.5"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                style={inputStyle}
                placeholder="15"
              />
            </div>
            <div>
              <label style={labelStyle}>Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                style={inputStyle}
              >
                <option>Contrôle 1</option>
                <option>Contrôle 2</option>
                <option>Examen Final</option>
                <option>TP</option>
              </select>
            </div>
            <button
              onClick={addNote}
              style={{
                padding: '10px 20px',
                borderRadius: 10,
                border: 'none',
                background: colors.accent,
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: 13,
              }}
            >
              Ajouter
            </button>
          </div>
        </Card>
      )}

      <Card colors={colors}>
        {notes.length === 0 ? (
          <p
            style={{
              color: '#94A3B8',
              textAlign: 'center',
              padding: 30,
              fontSize: 14,
            }}
          >
            Aucune note enregistrée
          </p>
        ) : (
          <table
            style={{
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: '0 6px',
            }}
          >
            <thead>
              <tr>
                <th style={thStyle}>Étudiant</th>
                <th style={thStyle}>Matière</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Note</th>
                {canEdit && <th style={thStyle}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {notes.map((n) => {
                const et = data.users.find((u) => u.id === n.etudiantId);
                const noteColor =
                  n.note >= 14
                    ? '#16A34A'
                    : n.note >= 10
                    ? '#F59E0B'
                    : '#DC2626';
                return (
                  <tr key={n.id}>
                    <td style={tdStyle}>
                      <span style={{ fontWeight: 600, color: colors.primary }}>
                        {et?.name || '—'}
                      </span>
                    </td>
                    <td style={tdStyle}>{n.matiere}</td>
                    <td style={tdStyle}>
                      <span
                        style={{
                          padding: '3px 12px',
                          borderRadius: 20,
                          fontSize: 12,
                          background: '#F1F5F9',
                          color: '#475569',
                          fontWeight: 500,
                        }}
                      >
                        {n.type}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: 18,
                          color: noteColor,
                        }}
                      >
                        {n.note}
                      </span>
                      <span
                        style={{
                          color: '#CBD5E1',
                          fontSize: 13,
                          fontWeight: 500,
                        }}
                      >
                        /20
                      </span>
                    </td>
                    {canEdit && (
                      <td style={tdStyle}>
                        <button
                          onClick={() => deleteNote(n.id)}
                          style={actionBtnStyle('#EF4444')}
                        >
                          <Icons.Trash />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>

      {user.role === 'etudiant' && notes.length > 0 && (
        <Card title="Récapitulatif" colors={colors} style={{ marginTop: 20 }}>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            <div
              style={{
                padding: '18px 28px',
                borderRadius: 14,
                background: colors.light,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 6 }}>
                Moyenne Générale
              </div>
              <div
                style={{ fontSize: 36, fontWeight: 800, color: colors.accent }}
              >
                {(notes.reduce((s, n) => s + n.note, 0) / notes.length).toFixed(
                  2
                )}
              </div>
            </div>
            <div
              style={{
                padding: '18px 28px',
                borderRadius: 14,
                background: '#F0FDF4',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 6 }}>
                Meilleure Note
              </div>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#16A34A' }}>
                {Math.max(...notes.map((n) => n.note))}
              </div>
            </div>
            <div
              style={{
                padding: '18px 28px',
                borderRadius: 14,
                background: '#FEF2F2',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 6 }}>
                Note la plus basse
              </div>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#EF4444' }}>
                {Math.min(...notes.map((n) => n.note))}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

/* ============ USER MANAGEMENT ============ */
function UserManagement({ data, saveData, colors }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    username: '',
    password: '',
    name: '',
    role: 'etudiant',
    filiere: data.filieres[0],
  });
  const [filter, setFilter] = useState('all');

  const addUser = () => {
    if (!form.username || !form.password || !form.name) return;
    if (data.users.some((u) => u.username === form.username))
      return alert("Ce nom d'utilisateur existe déjà!");
    const newUser = {
      id: 'u' + Date.now(),
      ...form,
      filiere: form.role === 'admin' ? null : form.filiere,
    };
    saveData({ ...data, users: [...data.users, newUser] });
    setAdding(false);
    setForm({
      username: '',
      password: '',
      name: '',
      role: 'etudiant',
      filiere: data.filieres[0],
    });
  };

  const deleteUser = (id) => {
    if (id === 'admin1') return;
    saveData({ ...data, users: data.users.filter((u) => u.id !== id) });
  };

  const filtered =
    filter === 'all' ? data.users : data.users.filter((u) => u.role === filter);

  return (
    <div>
      <h2
        style={{
          margin: '0 0 24px',
          fontSize: 26,
          fontWeight: 800,
          color: colors.primary,
        }}
      >
        Gestion des Utilisateurs
      </h2>

      <div
        style={{
          display: 'flex',
          gap: 10,
          marginBottom: 24,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        {['all', 'admin', 'professeur', 'etudiant'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '10px 22px',
              borderRadius: 12,
              border: 'none',
              background: filter === f ? colors.accent : '#fff',
              color: filter === f ? '#fff' : '#64748B',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            {f === 'all' ? 'Tous' : ROLE_LABELS[f]}
          </button>
        ))}
        <button
          onClick={() => setAdding(!adding)}
          style={{
            padding: '10px 18px',
            borderRadius: 12,
            border: `2px dashed ${colors.accent}`,
            background: 'transparent',
            color: colors.accent,
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Icons.Plus /> Ajouter Utilisateur
        </button>
      </div>

      {adding && (
        <Card colors={colors} style={{ marginBottom: 20 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr auto',
              gap: 12,
              alignItems: 'end',
            }}
          >
            <div>
              <label style={labelStyle}>Nom complet</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={inputStyle}
                placeholder="Ahmed Bennani"
              />
            </div>
            <div>
              <label style={labelStyle}>Nom d'utilisateur</label>
              <input
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                style={inputStyle}
                placeholder="ahmed.b"
              />
            </div>
            <div>
              <label style={labelStyle}>Mot de passe</label>
              <input
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                style={inputStyle}
                placeholder="••••••"
              />
            </div>
            <div>
              <label style={labelStyle}>Rôle</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                style={inputStyle}
              >
                <option value="etudiant">Étudiant</option>
                <option value="professeur">Professeur</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Filière</label>
              <select
                value={form.filiere}
                onChange={(e) => setForm({ ...form, filiere: e.target.value })}
                style={inputStyle}
                disabled={form.role === 'admin'}
              >
                {data.filieres.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </div>
            <button
              onClick={addUser}
              style={{
                padding: '10px 20px',
                borderRadius: 10,
                border: 'none',
                background: colors.accent,
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: 13,
              }}
            >
              Ajouter
            </button>
          </div>
        </Card>
      )}

      <Card colors={colors}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'separate',
            borderSpacing: '0 6px',
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>Nom</th>
              <th style={thStyle}>Identifiant</th>
              <th style={thStyle}>Rôle</th>
              <th style={thStyle}>Filière</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td style={tdStyle}>
                  <span style={{ fontWeight: 600, color: colors.primary }}>
                    {u.name}
                  </span>
                </td>
                <td style={tdStyle}>
                  <code
                    style={{
                      background: '#F1F5F9',
                      padding: '3px 10px',
                      borderRadius: 6,
                      fontSize: 13,
                    }}
                  >
                    {u.username}
                  </code>
                </td>
                <td style={tdStyle}>
                  <span
                    style={{
                      padding: '4px 14px',
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 600,
                      background: ROLE_COLORS[u.role].light,
                      color: ROLE_COLORS[u.role].primary,
                    }}
                  >
                    {ROLE_LABELS[u.role]}
                  </span>
                </td>
                <td style={tdStyle}>{u.filiere || '—'}</td>
                <td style={tdStyle}>
                  {u.id !== 'admin1' && (
                    <button
                      onClick={() => deleteUser(u.id)}
                      style={actionBtnStyle('#EF4444')}
                    >
                      <Icons.Trash />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ============ SHARED STYLES ============ */
const thStyle = {
  textAlign: 'left',
  padding: '10px 14px',
  fontSize: 12,
  fontWeight: 600,
  color: '#94A3B8',
  textTransform: 'uppercase',
  letterSpacing: 0.8,
};
const tdStyle = { padding: '12px 14px', fontSize: 14, color: '#475569' };
const labelStyle = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  color: '#64748B',
  marginBottom: 6,
  textTransform: 'uppercase',
  letterSpacing: 0.5,
};
const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid #E2E8F0',
  fontSize: 14,
  outline: 'none',
  boxSizing: 'border-box',
  background: '#F8FAFC',
};
const actionBtnStyle = (color) => ({
  padding: '6px 14px',
  borderRadius: 8,
  border: 'none',
  background: color + '15',
  color,
  fontWeight: 600,
  fontSize: 12,
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
});
