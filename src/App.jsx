import React, { useState, useEffect } from 'react'
import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth'
import { getFirestore, collection, doc, setDoc, onSnapshot, addDoc, deleteDoc } from 'firebase/firestore'
import {
  Check,
  History,
  Trophy,
  Save,
  TrendingUp,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  X,
  Search,
  Dumbbell,
  Database,
  CalendarDays,
  BarChart3,
  Plus,
  Settings2,
  PlayCircle,
  Filter,
  Clock,
  Calendar,
  BookOpen,
  ChevronUp,
  ChevronDown,
  Trash2,
  AlertTriangle,
  FileText,
  Download,
} from 'lucide-react'

const initialGlobalDB = {
  'Ławka płaska': {
    category: 'Klatka piersiowa',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [5, 7],
    currentAim: 5,
    targetWeight: 90,
  },
  'Klata skos': {
    category: 'Klatka piersiowa',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [5, 7],
    currentAim: 5,
    targetWeight: 67.5,
  },
  'Rozpiętki na ławce płaskiej': {
    category: 'Klatka piersiowa',
    notes: 'Przerwa: 3 min',
    targetSets: 2,
    repRange: [12, 15],
    currentAim: 12,
    targetWeight: 10,
  },
  'Pompki na podwyższeniu': {
    category: 'Klatka piersiowa',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [15, 20],
    currentAim: 15,
    targetWeight: 0,
  },
  Dipy: {
    category: 'Klatka piersiowa',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [5, 7],
    currentAim: 5,
    targetWeight: 10,
  },
  'Wyciskanie hantli siedząc': {
    category: 'Barki',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [8, 10],
    currentAim: 8,
    targetWeight: 30,
  },
  Żołnierskie: {
    category: 'Barki',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [5, 7],
    currentAim: 5,
    targetWeight: 48.75,
  },
  'Wyciskanie na barki maszyna': {
    category: 'Barki',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [8, 10],
    currentAim: 8,
    targetWeight: 60,
  },
  Arnoldki: {
    category: 'Barki',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [8, 10],
    currentAim: 8,
    targetWeight: 16,
  },
  'Hantle bok stojąc': {
    category: 'Barki',
    notes: 'Przerwa: 2 min',
    targetSets: 3,
    repRange: [12, 15],
    currentAim: 12,
    targetWeight: 12,
  },
  'Wyciskanie sztangi wąskim uchwytem': {
    category: 'Triceps',
    notes: 'Przerwa: 2 min',
    targetSets: 3,
    repRange: [10, 12],
    currentAim: 10,
    targetWeight: 60,
  },
  'Francuzy hantlami leżąc': {
    category: 'Triceps',
    notes: 'Przerwa: 2 min',
    targetSets: 2,
    repRange: [10, 12],
    currentAim: 10,
    targetWeight: 7,
  },
  'Pompki w podporze tyłem': {
    category: 'Triceps',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [12, 15],
    currentAim: 12,
    targetWeight: 0,
  },
  'Podciąganie podchwytem': {
    category: 'Plecy',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [5, 7],
    currentAim: 5,
    targetWeight: 5,
  },
  'Gorilla Row': {
    category: 'Plecy',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [10, 12],
    currentAim: 10,
    targetWeight: 12,
  },
  'Wiosłowanie hantlem na ławce': {
    category: 'Plecy',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [8, 10],
    currentAim: 8,
    targetWeight: 20,
  },
  Przysiad: {
    category: 'Nogi',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [5, 7],
    currentAim: 5,
    targetWeight: 90,
  },
  'Martwy sumo': {
    category: 'Nogi',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [5, 7],
    currentAim: 5,
    targetWeight: 150,
  },
  'Hip thrust': {
    category: 'Nogi',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [8, 10],
    currentAim: 8,
    targetWeight: 80,
  },
  Fronty: {
    category: 'Nogi',
    notes: 'Przerwa: 3 min',
    targetSets: 3,
    repRange: [4, 6],
    currentAim: 4,
    targetWeight: 76.5,
  },
}

const EXERCISE_ATLAS = {
  // Klatka piersiowa
  'Wyciskanie sztangi leżąc': 'Klatka piersiowa',
  'Wyciskanie hantli leżąc': 'Klatka piersiowa',
  'Wyciskanie sztangi na ławce skośnej': 'Klatka piersiowa',
  'Rozpiętki z hantlami': 'Klatka piersiowa',
  'Rozpiętki na maszynie (Pec Deck)': 'Klatka piersiowa',
  'Krzyżowanie linek wyciągu': 'Klatka piersiowa',
  'Pompki klasyczne': 'Klatka piersiowa',
  'Pompki na poręczach (Dipy)': 'Klatka piersiowa',
  'Przenoszenie hantla za głowę': 'Klatka piersiowa',
  'Wyciskanie gilotynowe': 'Klatka piersiowa',
  // Plecy
  'Podciąganie na drążku nachwytem': 'Plecy',
  'Podciąganie na drążku podchwytem': 'Plecy',
  'Martwy ciąg klasyczny': 'Plecy',
  'Wiosłowanie sztangą w opadzie tułowia': 'Plecy',
  'Wiosłowanie hantlem jednorącz': 'Plecy',
  'Ściąganie drążka wyciągu górnego do klatki': 'Plecy',
  'Ściąganie drążka wyciągu górnego za kark': 'Plecy',
  'Przyciąganie linki wyciągu dolnego w siadzie': 'Plecy',
  'Narciarz (ściąganie linek wyciągu)': 'Plecy',
  'Szrugsy ze sztangą': 'Plecy',
  'Szrugsy z hantlami': 'Plecy',
  'Wiosłowanie na maszynie T-bar': 'Plecy',
  // Nogi
  'Przysiad ze sztangą na karku (High Bar)': 'Nogi',
  'Przysiad ze sztangą z przodu (Front Squat)': 'Nogi',
  'Wyciskanie nóg na suwnicy': 'Nogi',
  'Wykroki z hantlami': 'Nogi',
  'Zakroki ze sztangą': 'Nogi',
  'Martwy ciąg rumuński (RDL)': 'Nogi',
  'Martwy ciąg na prostych nogach': 'Nogi',
  'Uginanie podudzi na maszynie leżąc': 'Nogi',
  'Uginanie podudzi na maszynie siedząc': 'Nogi',
  'Prostowanie nóg na maszynie siedząc': 'Nogi',
  'Wspięcia na palce stojąc': 'Nogi',
  'Wspięcia na palce siedząc': 'Nogi',
  'Odwodzenie nóg na maszynie': 'Nogi',
  'Przywodzenie nóg na maszynie': 'Nogi',
  'Hip Thrust ze sztangą': 'Nogi',
  'Wykroki bułgarskie': 'Nogi',
  // Barki
  'Wyciskanie żołnierskie sztangi stojąc': 'Barki',
  'Wyciskanie hantli siedząc (Barki)': 'Barki',
  'Wyciskanie na maszynie (Barki)': 'Barki',
  'Wznosy ramion przodem z hantlami': 'Barki',
  'Wznosy ramion bokiem z hantlami': 'Barki',
  'Wznosy ramion bokiem na wyciągu dolnym': 'Barki',
  'Odwrotne rozpiętki na maszynie (Tył barku)': 'Barki',
  'Face Pull z liną wyciągu': 'Barki',
  'Wznosy hantli w opadzie tułowia': 'Barki',
  'Podciąganie sztangi wzdłuż tułowia': 'Barki',
  // Triceps
  'Wyciskanie francuskie sztangi leżąc': 'Triceps',
  'Wyciskanie francuskie hantla jednorącz siedząc': 'Triceps',
  'Prostowanie ramion na wyciągu górnym (lina)': 'Triceps',
  'Prostowanie ramion na wyciągu górnym (drążek)': 'Triceps',
  'Prostowanie ramienia z hantlem w opadzie tułowia': 'Triceps',
  'Wyciskanie sztangi w wąskim chwycie': 'Triceps',
  'Pompki w podporze tyłem (na ławeczkach)': 'Triceps',
  // Biceps
  'Uginanie ramion ze sztangą łamaną (Modlitewnik)': 'Biceps',
  'Uginanie ramion ze sztangą prostą stojąc': 'Biceps',
  'Uginanie ramion z hantlami z supinacją nadgarstka': 'Biceps',
  'Uginanie ramion z hantlami chwytem młotkowym': 'Biceps',
  'Uginanie ramion na wyciągu dolnym': 'Biceps',
  'Uginanie ramienia z hantlem w oparciu o kolano': 'Biceps',
  // Brzuch
  'Plank (Deska)': 'Brzuch',
  'Allahy (Spięcia brzucha na wyciągu górnym)': 'Brzuch',
  'Wznosy nóg w zwisie na drążku': 'Brzuch',
  'Spięcia brzucha leżąc (Crunches)': 'Brzuch',
  'Rowerek (Bicycle Crunches)': 'Brzuch',
  'Russian Twist (Skręty tułowia z obciążeniem)': 'Brzuch',
  'Kółko do ćwiczeń (Ab Roller)': 'Brzuch',
}

const CATEGORIES = ['Wszystkie', 'Klatka piersiowa', 'Plecy', 'Nogi', 'Barki', 'Triceps', 'Biceps', 'Brzuch']

const initialPlansDB = {
  'Trening 1A': [
    'Wyciskanie hantli siedząc',
    'Pike push-up',
    'Wyciskanie sztangi wąskim uchwytem',
    'Hip thrust',
    'Wspięcia stojąc maszyna',
  ],
  'Trening 2A': [
    'Ściąganie wyciąg jednorącz',
    'Gorilla Row',
    'Odwodzenie nóg na maszynie',
    'Odwrotne rozpiętki z gumą',
    'Herkuleski',
    'Dead Bug',
  ],
  'Trening 3A': [
    'Żołnierskie',
    'Przenoszenie za głowę',
    'Pompki na linach',
    'Rozpiętki na ławce płaskiej',
    'Prostowanie jednorącz',
  ],
  'Trening 4A': [
    'Grzbiety',
    'Podciąganie nachwytem maszyna',
    'Wiosłowanie gumą oporową',
    'Podciąganie hantli wzdłuż tułowia',
    'Bic maszyna młotkowo',
    'Allahy powtórzenia',
  ],
  'Trening 1B': [
    'Ławka płaska',
    'Maszyna klata skos',
    'Arnoldki',
    'Francuzy hantlami leżąc',
    'Kettebell swing',
    'Skakanka',
  ],
  'Trening 2B': ['Wiosłona ławce hantel', 'Wznosy hantli w opadzie', 'Bic hantle siedząc', 'Nogi do do klaty w zwisie'],
  'Trening 3B': [
    'Wyciskanie na barki na Smithie',
    'Skos hantle',
    'Pompki w podporze tyłem o ławeczkę',
    'Rozpiętki na bramie 2',
    'Fronty',
  ],
  'Trening 4B': [
    'Ściąganie w dół na maszynie',
    'Szrugsy z hantlami',
    'Hantle bok wyciąg',
    'Bic o kolano',
    'Deska',
    'Przeciąganie po trawie',
  ],
  'Trening 1C': [
    'Klata skos',
    'Pompki zwykłe',
    'Powell Raise',
    'Francuz jednorączw opadzie tułowia',
    'Przywodzenie nóg na maszynie',
  ],
  'Trening 2C': [
    'Ściąganie drążka wyciągu górnego do klatki',
    'Odwrotne wiosłowanie',
    'Martwy ciąg na prostych',
    'Barki bokiem maszyna',
    'Bic sztanga gotowa',
    'Plank bokiem z hantlą i rotacją',
  ],
  'Trening 3C': ['Landmine press', 'Dipy', 'Rozpiętki na maszynie', 'Krzyżowe prostowanie ramion przy wuciągu'],
  'Trening 4C': [
    'Podciąganie na drążku neutralnym chwytem',
    'Wiosłowanie maszyna pionowo',
    'Hantle bok stojąc',
    'Uginanie ramion na maszynie',
    'Sauna',
  ],
  'Trening 1D': [
    'Pompki na podwyższeniu',
    'Wyciskanie hantli na łąwce poziomej',
    'Wyciskanie barki maszyna',
    'Prostowanie ramienia przy lince wyciągu górnego pochylając się do przodu',
    'Przysiad',
  ],
  'Trening 2D': [
    'Podciąganie podchwytem',
    'Barki bokiem siedząc',
    'Facepull',
    'Trzymanie prosowania',
    'Przukuc z gumą',
    'Wioślarz',
  ],
  'Trening 3D': [
    'Wyciskanie hantla jednorącz',
    'Pompki z rękami wąsko',
    'Rozpiętki na bramie od dołu',
    'Monster walk',
    'Przedramię na wyciągu',
    'Liny',
  ],
  'Trening 4D': ['Martwy sumo', 'Narciarz', 'Przyciaganie jednorącz', 'Młotek', 'Wspinanie po śćiance'],
}

// ====================================================================
// TWOJE KLUCZE FIREBASE:
// ====================================================================
const firebaseConfig = {
  apiKey: 'AIzaSyBdEmqA1He8NRaEDJl2N8tLQjnk0ucllKs',
  authDomain: 'trening-abcd-suchanino.firebaseapp.com',
  projectId: 'trening-abcd-suchanino',
  storageBucket: 'trening-abcd-suchanino.firebasestorage.app',
  messagingSenderId: '274640687076',
  appId: '1:274640687076:web:793d6b72222f6bbc6d81f1',
}
// ====================================================================

const activeConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : firebaseConfig
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id'

const app = initializeApp(activeConfig)
const auth = getAuth(app)
const db = getFirestore(app)

export default function App() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('workout')
  const [globalDB, setGlobalDB] = useState(initialGlobalDB)
  const [plansDB, setPlansDB] = useState(initialPlansDB)
  const [historyData, setHistoryData] = useState([])

  // LOGOWANIE I BAZA
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token)
        } else {
          await signInAnonymously(auth)
        }
      } catch (error) {
        console.error('Błąd logowania:', error)
      }
    }
    initAuth()
    const unsubscribe = onAuthStateChanged(auth, setUser)
    return () => unsubscribe()
  }, [])

  // SYNCHRONIZACJA
  useEffect(() => {
    if (!user) return

    const dbRef = doc(db, 'artifacts', appId, 'users', user.uid, 'database', 'globalDB')
    const unsubDB = onSnapshot(
      dbRef,
      docSnap => {
        if (docSnap.exists()) {
          setGlobalDB(docSnap.data())
        } else {
          setDoc(dbRef, initialGlobalDB).catch(console.error)
        }
      },
      err => console.error(err)
    )

    const plansRef = doc(db, 'artifacts', appId, 'users', user.uid, 'database', 'plansDB')
    const unsubPlans = onSnapshot(
      plansRef,
      docSnap => {
        if (docSnap.exists()) {
          setPlansDB(docSnap.data())
        } else {
          setDoc(plansRef, initialPlansDB).catch(console.error)
        }
      },
      err => console.error(err)
    )

    const histRef = collection(db, 'artifacts', appId, 'users', user.uid, 'history')
    const unsubHist = onSnapshot(
      histRef,
      snap => {
        const h = snap.docs.map(d => ({ id: d.id, ...d.data() }))
        h.sort((a, b) => b.timestamp - a.timestamp)
        setHistoryData(h)
      },
      err => console.error(err)
    )

    return () => {
      unsubDB()
      unsubPlans()
      unsubHist()
    }
  }, [user])

  const [workoutName, setWorkoutName] = useState('Trening 1A')
  const [exercises, setExercises] = useState([])
  const [workoutStartTime, setWorkoutStartTime] = useState(null)

  // MODALE I STANY
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [showLevelUpModal, setShowLevelUpModal] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, sessionId: null })

  const [exercisesToLevelUp, setExercisesToLevelUp] = useState([])
  const [pendingAutoIncrements, setPendingAutoIncrements] = useState([])
  const [savedSummary, setSavedSummary] = useState({ reps: [], levelUps: [] })

  const [swapModal, setSwapModal] = useState({ isOpen: false, exerciseId: null, currentName: '' })
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Wszystkie')

  const [editExerciseModal, setEditExerciseModal] = useState({ isOpen: false, data: null })
  const [selectedHistorySession, setSelectedHistorySession] = useState(null)
  const [pendingPlan, setPendingPlan] = useState(null)

  // STANY DLA ATLASU / DODAWANIA NOWYCH ĆWICZEŃ
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [addSearchQuery, setAddSearchQuery] = useState('')
  const [addSelectedCategory, setAddSelectedCategory] = useState('Wszystkie')

  // STANY DLA EDYCJI PLANÓW
  const [planModal, setPlanModal] = useState({ isOpen: false, originalName: '', name: '', exercises: [] })
  const [showPlanExerciseSelector, setShowPlanExerciseSelector] = useState({ isOpen: false, swapIndex: null })
  const [planExerciseSearch, setPlanExerciseSearch] = useState('')

  // STANY DLA RAPORTÓW PDF
  const [reportStartDate, setReportStartDate] = useState(() => {
    const d = new Date()
    d.setDate(1)
    return d.toISOString().split('T')[0]
  })
  const [reportEndDate, setReportEndDate] = useState(new Date().toISOString().split('T')[0])
  const [reportStatus, setReportStatus] = useState('')

  useEffect(() => {
    if (exercises.length === 0 && Object.keys(globalDB).length > 0 && user) {
      if (plansDB['Trening 1A']) {
        executeStartPlan('Trening 1A')
      } else if (Object.keys(plansDB).length > 0) {
        executeStartPlan(Object.keys(plansDB)[0])
      }
    }
  }, [globalDB, plansDB, exercises.length, user])

  useEffect(() => {
    if (exercises.length > 0 && !workoutStartTime) {
      setWorkoutStartTime(Date.now())
    }
  }, [exercises, workoutStartTime])

  const handleStartPlanClick = planName => {
    const isWorkoutStarted = exercises.some(ex => ex.sets.some(s => s.isDone))
    if (isWorkoutStarted) {
      setPendingPlan(planName)
    } else {
      executeStartPlan(planName)
    }
  }

  const executeStartPlan = planName => {
    const planExercises = plansDB[planName] || []
    const timestamp = Date.now()

    setWorkoutStartTime(timestamp)

    const newExercises = planExercises.map((exName, index) => {
      const dbEx = globalDB[exName] || {
        category: 'Inne',
        notes: '',
        targetSets: 3,
        repRange: [8, 12],
        currentAim: 8,
        targetWeight: 0,
        trackingType: 'reps',
      }

      let prevSetsFromHistory = null
      for (let i = 0; i < historyData.length; i++) {
        const found = historyData[i].exercises?.find(e => e.name === exName)
        if (found) {
          prevSetsFromHistory = found.sets
          break
        }
      }

      const sets = Array.from({ length: dbEx.targetSets }, (_, i) => {
        const prevSet = prevSetsFromHistory ? prevSetsFromHistory[i] : null

        // Tutaj ładujemy OSTATNIE WYNIKI tylko do wyświetlania w lewej kolumnie,
        // a pola edycyjne (currentWeight, currentReps, currentTime) zapełniamy CELEM.
        return {
          id: `set-${timestamp}-${index}-${i}`,
          setNo: i + 1,
          prevWeight: prevSet && prevSet.weight !== undefined ? prevSet.weight : '-',
          prevReps: prevSet && prevSet.reps !== undefined ? prevSet.reps : '-',
          prevTime: prevSet && prevSet.time !== undefined ? prevSet.time : '-',
          currentWeight: dbEx.targetWeight || 0,
          currentReps: dbEx.currentAim || 0,
          currentTime: dbEx.currentAim || 0,
          isDone: false,
        }
      })

      return {
        id: `ex-${timestamp}-${index}`,
        name: exName,
        ...dbEx,
        sets,
      }
    })

    if (newExercises.length > 0) {
      setExercises(newExercises)
      setWorkoutName(planName)
    }
    setPendingPlan(null)
    setActiveTab('workout')
  }

  const toggleSetComplete = (exerciseId, setId) => {
    setExercises(
      exercises.map(ex => {
        if (ex.id === exerciseId) {
          return { ...ex, sets: ex.sets.map(s => (s.id === setId ? { ...s, isDone: !s.isDone } : s)) }
        }
        return ex
      })
    )
  }

  const updateSetValue = (exerciseId, setId, field, value) => {
    const parsedValue = value === '' ? '' : Number(value)
    setExercises(
      exercises.map(ex => {
        if (ex.id === exerciseId) {
          return { ...ex, sets: ex.sets.map(s => (s.id === setId ? { ...s, [field]: parsedValue } : s)) }
        }
        return ex
      })
    )
  }

  const handleNewWeightChange = (exerciseId, newWeight) => {
    const parsedWeight = newWeight === '' ? '' : Number(newWeight)
    setExercisesToLevelUp(prev => prev.map(ex => (ex.id === exerciseId ? { ...ex, newWeight: parsedWeight } : ex)))
  }

  const handleNewTimeChange = (exerciseId, newTime) => {
    const parsedTime = newTime === '' ? '' : Number(newTime)
    setExercisesToLevelUp(prev => prev.map(ex => (ex.id === exerciseId ? { ...ex, newTime: parsedTime } : ex)))
  }

  const openSwapModal = (exerciseId, currentName) => {
    const cat = globalDB[currentName]?.category || 'Wszystkie'
    setSelectedCategory(cat)
    setSwapModal({ isOpen: true, exerciseId, currentName })
  }

  const executeSwap = newName => {
    const newData = globalDB[newName] || {
      category: 'Inne',
      notes: '',
      targetSets: 3,
      repRange: [8, 12],
      currentAim: 8,
      targetWeight: 0,
      trackingType: 'reps',
    }

    // Szukamy historii dla wymienianego ćwiczenia
    let prevSetsFromHistory = null
    for (let i = 0; i < historyData.length; i++) {
      const found = historyData[i].exercises?.find(e => e.name === newName)
      if (found) {
        prevSetsFromHistory = found.sets
        break
      }
    }

    setExercises(
      exercises.map(ex => {
        if (ex.id === swapModal.exerciseId) {
          const timestamp = Date.now()
          const newSets = Array.from({ length: newData.targetSets }, (_, i) => {
            const prevSet = prevSetsFromHistory ? prevSetsFromHistory[i] : null
            return {
              id: `set-${timestamp}-${i}`,
              setNo: i + 1,
              prevWeight: prevSet && prevSet.weight !== undefined ? prevSet.weight : '-',
              prevReps: prevSet && prevSet.reps !== undefined ? prevSet.reps : '-',
              prevTime: prevSet && prevSet.time !== undefined ? prevSet.time : '-',
              currentWeight: newData.targetWeight || 0,
              currentReps: newData.currentAim || 0,
              currentTime: newData.currentAim || 0,
              isDone: false,
            }
          })
          return { ...ex, name: newName, ...newData, sets: newSets }
        }
        return ex
      })
    )
    setSwapModal({ isOpen: false, exerciseId: null, currentName: '' })
    setSearchQuery('')
  }

  const openNewPlanModal = () => {
    setPlanModal({ isOpen: true, originalName: '', name: 'Mój Nowy Plan', exercises: [] })
  }

  const openEditPlanModal = planName => {
    setPlanModal({ isOpen: true, originalName: planName, name: planName, exercises: [...plansDB[planName]] })
  }

  const savePlanToDB = async () => {
    if (!user || !planModal.name.trim()) return
    const newPlansDB = { ...plansDB }

    if (planModal.originalName && planModal.originalName !== planModal.name.trim()) {
      delete newPlansDB[planModal.originalName]
    }

    newPlansDB[planModal.name.trim()] = planModal.exercises

    try {
      await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'database', 'plansDB'), newPlansDB)
      setPlanModal({ isOpen: false, originalName: '', name: '', exercises: [] })
    } catch (err) {
      console.error('Błąd zapisu planu:', err)
    }
  }

  const deletePlanFromDB = async () => {
    if (!user || !planModal.originalName) return
    const newPlansDB = { ...plansDB }
    delete newPlansDB[planModal.originalName]

    try {
      await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'database', 'plansDB'), newPlansDB)
      setPlanModal({ isOpen: false, originalName: '', name: '', exercises: [] })
    } catch (err) {
      console.error('Błąd usuwania planu:', err)
    }
  }

  const moveExerciseInPlan = (index, direction) => {
    const newExercises = [...planModal.exercises]
    if (direction === 'up' && index > 0) {
      ;[newExercises[index - 1], newExercises[index]] = [newExercises[index], newExercises[index - 1]]
    } else if (direction === 'down' && index < newExercises.length - 1) {
      ;[newExercises[index + 1], newExercises[index]] = [newExercises[index], newExercises[index + 1]]
    }
    setPlanModal({ ...planModal, exercises: newExercises })
  }

  const removeExerciseFromPlan = index => {
    const newExercises = [...planModal.exercises]
    newExercises.splice(index, 1)
    setPlanModal({ ...planModal, exercises: newExercises })
  }

  const addExerciseToPlan = exName => {
    const newExercises = [...planModal.exercises]
    if (showPlanExerciseSelector.swapIndex !== null) {
      newExercises[showPlanExerciseSelector.swapIndex] = exName
    } else {
      newExercises.push(exName)
    }
    setPlanModal({ ...planModal, exercises: newExercises })
    setShowPlanExerciseSelector({ isOpen: false, swapIndex: null })
    setPlanExerciseSearch('')
  }

  const openPlanExerciseSelector = (index = null) => {
    setShowPlanExerciseSelector({ isOpen: true, swapIndex: index })
  }

  const executeAddToDB = async (name, categoryInput) => {
    if (!user) return

    let finalCategory = categoryInput
    if (finalCategory === 'Wszystkie') {
      finalCategory = EXERCISE_ATLAS[name] || 'Inne'
    }

    const newEx = {
      category: finalCategory,
      notes: '',
      targetSets: 3,
      repRange: [8, 12],
      currentAim: 8,
      targetWeight: 0,
      trackingType: 'reps',
      timeUnit: 'min',
    }

    const updatedDB = { ...globalDB, [name]: newEx }

    try {
      await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'database', 'globalDB'), updatedDB)
      setIsAddModalOpen(false)
      setAddSearchQuery('')
      setAddSelectedCategory('Wszystkie')
      setEditExerciseModal({ isOpen: true, data: { name, ...newEx } })
    } catch (err) {
      console.error('Błąd dodawania do bazy:', err)
    }
  }

  const handleFinishWorkout = () => {
    const toLevelUp = []
    const toAutoIncrement = []

    exercises.forEach(ex => {
      const type = ex.trackingType || 'reps'
      const allDone = ex.sets.every(s => s.isDone)

      const validSets = ex.sets.filter(s => {
        if (type === 'time') return (s.currentTime || 0) >= ex.currentAim
        if (type === 'weight_time')
          return (s.currentWeight || 0) >= ex.targetWeight && (s.currentTime || 0) >= ex.currentAim
        return (s.currentWeight || 0) >= ex.targetWeight && (s.currentReps || 0) >= ex.currentAim
      })

      if (allDone && validSets.length === ex.targetSets) {
        if (type === 'reps') {
          const avgReps = validSets.reduce((sum, s) => sum + (s.currentReps || 0), 0) / validSets.length

          if (avgReps >= ex.repRange[1]) {
            toLevelUp.push({ ...ex, newWeight: ex.targetWeight })
          } else if (avgReps >= ex.currentAim) {
            toAutoIncrement.push({ name: ex.name, nextAim: Math.min(ex.repRange[1], ex.currentAim + 1) })
          }
        } else if (type === 'time' || type === 'weight_time') {
          toLevelUp.push({
            ...ex,
            newWeight: ex.targetWeight,
            newTime: ex.currentAim,
          })
        }
      }
    })

    if (toLevelUp.length > 0) {
      setExercisesToLevelUp(toLevelUp)
      setPendingAutoIncrements(toAutoIncrement)
      setShowLevelUpModal(true)
    } else {
      executeSaveWithIncrements(toAutoIncrement, [])
    }
  }

  const executeSaveWithIncrements = async (autoIncrements = [], levelUps = []) => {
    if (!user) return
    const updatedDB = { ...globalDB }
    let isDbChanged = false

    exercises.forEach(ex => {
      if (!updatedDB[ex.name]) {
        updatedDB[ex.name] = {
          category: ex.category || 'Inne',
          targetSets: ex.targetSets,
          repRange: ex.repRange,
          currentAim: ex.currentAim,
          targetWeight: ex.targetWeight,
          trackingType: ex.trackingType || 'reps',
          timeUnit: ex.timeUnit || 'min',
        }
        isDbChanged = true
      }
    })

    autoIncrements.forEach(inc => {
      if (updatedDB[inc.name]) {
        updatedDB[inc.name].currentAim = inc.nextAim
        isDbChanged = true
      }
    })

    levelUps.forEach(ex => {
      if (updatedDB[ex.name]) {
        if (!ex.trackingType || ex.trackingType === 'reps') {
          updatedDB[ex.name].targetWeight = Number(ex.newWeight)
          updatedDB[ex.name].currentAim = updatedDB[ex.name].repRange[0]
        } else if (ex.trackingType === 'time') {
          updatedDB[ex.name].currentAim = Number(ex.newTime)
        } else if (ex.trackingType === 'weight_time') {
          updatedDB[ex.name].targetWeight = Number(ex.newWeight)
          updatedDB[ex.name].currentAim = Number(ex.newTime)
        }
        isDbChanged = true
      }
    })

    setSavedSummary({ reps: autoIncrements, levelUps: levelUps })

    try {
      if (isDbChanged) {
        await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'database', 'globalDB'), updatedDB)
      }

      let totalVolume = 0
      let prsCount = 0

      const formattedExercises = exercises.map(ex => {
        const isTimeBased = ex.trackingType === 'time'
        const isWeightTimeBased = ex.trackingType === 'weight_time'

        const sets = ex.sets.map(s => {
          let isGoalMet = false
          let isPR = false

          if (isTimeBased) {
            const t = s.currentTime || 0
            isGoalMet = t >= ex.currentAim
            isPR = s.prevTime !== '-' && t > s.prevTime
            return { setNo: s.setNo, time: t, isGoalMet, isPR }
          } else if (isWeightTimeBased) {
            const w = s.currentWeight || 0
            const t = s.currentTime || 0
            isGoalMet = w >= ex.targetWeight && t >= ex.currentAim
            isPR =
              w > (s.prevWeight === '-' ? 0 : s.prevWeight) ||
              (w === (s.prevWeight === '-' ? 0 : s.prevWeight) && t > (s.prevTime === '-' ? 0 : s.prevTime))
            return { setNo: s.setNo, weight: w, time: t, isGoalMet, isPR }
          } else {
            const w = s.currentWeight || 0
            const r = s.currentReps || 0
            isGoalMet = w >= ex.targetWeight && r >= ex.currentAim
            totalVolume += w * r
            isPR =
              w > (s.prevWeight === '-' ? 0 : s.prevWeight) ||
              (w === (s.prevWeight === '-' ? 0 : s.prevWeight) && r > (s.prevReps === '-' ? 0 : s.prevReps))
            return { setNo: s.setNo, weight: w, reps: r, isGoalMet, isPR }
          }
        })

        sets.forEach(s => {
          if (s.isPR) prsCount++
        })

        return {
          name: ex.name,
          category: ex.category,
          trackingType: ex.trackingType || 'reps',
          timeUnit: ex.timeUnit || 'min',
          sets,
        }
      })

      const now = new Date()
      const dateStr = now.toLocaleDateString('pl-PL', { day: '2-digit', month: 'long', year: 'numeric' })
      const timeStr = now.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })

      const endTime = Date.now()
      const startMs = workoutStartTime || endTime - 75 * 60 * 1000
      const diffMins = Math.max(1, Math.floor((endTime - startMs) / 60000))
      const h = Math.floor(diffMins / 60)
      const m = diffMins % 60
      const durationStr = h > 0 ? `${h}h ${m}m` : `${m}m`

      const session = {
        name: workoutName,
        date: `${dateStr}, ${timeStr}`,
        timestamp: endTime,
        duration: durationStr,
        volume: (totalVolume / 1000).toFixed(1) + 't',
        rawVolume: totalVolume,
        exercisesCount: exercises.length,
        prs: prsCount,
        exercises: formattedExercises,
      }

      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'history'), session)

      setExercises(prev => prev.map(ex => ({ ...ex, sets: ex.sets.map(s => ({ ...s, isDone: false })) })))
      setWorkoutStartTime(null)

      setShowLevelUpModal(false)
      setShowSaveModal(true)
    } catch (err) {
      console.error('Błąd zapisu:', err)
    }
  }

  const confirmLevelUpAndSave = () => {
    executeSaveWithIncrements(pendingAutoIncrements, exercisesToLevelUp)
  }

  const executeDeleteSession = async () => {
    if (!user || !deleteConfirm.sessionId) return
    try {
      await deleteDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'history', deleteConfirm.sessionId))
      setDeleteConfirm({ isOpen: false, sessionId: null })
      if (selectedHistorySession && selectedHistorySession.id === deleteConfirm.sessionId) {
        setSelectedHistorySession(null)
      }
    } catch (err) {
      console.error('Błąd usuwania historii:', err)
    }
  }

  const saveEditedExercise = async () => {
    if (!user) return
    const updatedDB = {
      ...globalDB,
      [editExerciseModal.data.name]: {
        ...globalDB[editExerciseModal.data.name],
        targetSets: editExerciseModal.data.targetSets,
        repRange: editExerciseModal.data.repRange,
        targetWeight: editExerciseModal.data.targetWeight,
        currentAim: editExerciseModal.data.currentAim,
        category: editExerciseModal.data.category,
        trackingType: editExerciseModal.data.trackingType || 'reps',
        timeUnit: editExerciseModal.data.timeUnit || 'min',
      },
    }
    try {
      await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'database', 'globalDB'), updatedDB)
      setEditExerciseModal({ isOpen: false, data: null })
    } catch (err) {
      console.error(err)
    }
  }

  const deleteExerciseFromDB = async () => {
    if (!user || !editExerciseModal.data.name) return
    const updatedDB = { ...globalDB }
    delete updatedDB[editExerciseModal.data.name]
    try {
      await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'database', 'globalDB'), updatedDB)
      setEditExerciseModal({ isOpen: false, data: null })
    } catch (err) {
      console.error('Błąd usuwania z bazy:', err)
    }
  }

  const handleGeneratePDF = async () => {
    const start = new Date(reportStartDate).setHours(0, 0, 0, 0)
    const end = new Date(reportEndDate).setHours(23, 59, 59, 999)

    const filtered = historyData.filter(s => s.timestamp >= start && s.timestamp <= end)

    if (filtered.length === 0) {
      setReportStatus('Brak treningów w tym okresie!')
      setTimeout(() => setReportStatus(''), 3000)
      return
    }

    setReportStatus('Pobieranie bibliotek...')

    try {
      if (!window.jspdf) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script')
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
          script.onload = resolve
          script.onerror = reject
          document.head.appendChild(script)
        })
      }
      if (!window.jspdf.jsPDF.API.autoTable) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script')
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js'
          script.onload = resolve
          script.onerror = reject
          document.head.appendChild(script)
        })
      }

      setReportStatus('Generowanie...')

      const { jsPDF } = window.jspdf
      const doc = new jsPDF()

      const stripPl = str => {
        if (!str) return ''
        const chars = {
          ą: 'a',
          ć: 'c',
          ę: 'e',
          ł: 'l',
          ń: 'n',
          ó: 'o',
          ś: 's',
          ź: 'z',
          ż: 'z',
          Ą: 'A',
          Ć: 'C',
          Ę: 'E',
          Ł: 'L',
          Ń: 'N',
          Ó: 'O',
          Ś: 'S',
          Ź: 'Z',
          Ż: 'Z',
        }
        return str.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, m => chars[m] || m)
      }

      doc.setFontSize(22)
      doc.text('Raport Treningowy', 14, 20)

      doc.setFontSize(11)
      doc.setTextColor(100)
      doc.text(`Okres: ${reportStartDate} do ${reportEndDate}`, 14, 28)

      let totalVol = 0
      let totalPrs = 0
      const volByCat = {}

      filtered.forEach(session => {
        totalPrs += session.prs || 0
        session.exercises?.forEach(ex => {
          const cat = ex.category || 'Inne'
          if (!volByCat[cat]) volByCat[cat] = 0
          ex.sets?.forEach(s => {
            if (ex.trackingType !== 'time' && ex.trackingType !== 'weight_time') {
              volByCat[cat] += (Number(s.weight) || 0) * (Number(s.reps) || 0)
              totalVol += (Number(s.weight) || 0) * (Number(s.reps) || 0)
            }
          })
        })
      })

      doc.setFontSize(14)
      doc.setTextColor(0)
      doc.text('Szybkie podsumowanie:', 14, 40)

      doc.autoTable({
        startY: 45,
        head: [['Liczba Treningow', 'Przerzucony Tonaz', 'Pobite Rekordy (PR)']],
        body: [[`${filtered.length}`, `${(totalVol / 1000).toFixed(1)} ton`, `${totalPrs}`]],
        theme: 'grid',
        headStyles: { fillColor: [79, 70, 229] },
      })

      const catData = Object.keys(volByCat).map(k => [stripPl(k), `${(volByCat[k] / 1000).toFixed(1)} t`])
      catData.sort((a, b) => parseFloat(b[1]) - parseFloat(a[1]))

      if (catData.length > 0) {
        doc.text('Tonaz wg partii:', 14, doc.lastAutoTable.finalY + 15)
        doc.autoTable({
          startY: doc.lastAutoTable.finalY + 20,
          head: [['Partia', 'Tonaz']],
          body: catData,
          theme: 'striped',
          headStyles: { fillColor: [79, 70, 229] },
        })
      }

      doc.addPage()
      doc.setFontSize(18)
      doc.setTextColor(0)
      doc.text('Szczegolowy wykaz treningow:', 14, 20)

      let currentY = 30
      const chronological = [...filtered].sort((a, b) => a.timestamp - b.timestamp)

      chronological.forEach((session, sIdx) => {
        if (currentY > 260) {
          doc.addPage()
          currentY = 20
        }

        doc.setFontSize(14)
        doc.setTextColor(0)
        doc.text(`${sIdx + 1}. ${stripPl(session.name)} - ${stripPl(session.date.split(',')[0])}`, 14, currentY)
        currentY += 6

        doc.setFontSize(10)
        doc.setTextColor(100)
        doc.text(
          `Czas trwania: ${session.duration} | Przerzucono: ${session.volume} | Rekordy: ${session.prs || 0}`,
          14,
          currentY
        )
        currentY += 5

        session.exercises?.forEach((ex, eIdx) => {
          if (currentY > 270) {
            doc.addPage()
            currentY = 20
          }
          currentY += 5
          doc.setFontSize(11)
          doc.setTextColor(0)
          doc.text(`${stripPl(ex.name)}`, 14, currentY)

          const isTime = ex.trackingType === 'time'
          const isWT = ex.trackingType === 'weight_time'
          const head = isTime
            ? [['Seria', 'Czas', 'Zaliczone']]
            : isWT
            ? [['Seria', 'Ciezar', 'Czas', 'Zaliczone']]
            : [['Seria', 'Ciezar', 'Powtorzenia', 'Zaliczone']]

          const body =
            ex.sets?.map(s => {
              const met = s.isGoalMet ? 'TAK' : 'NIE'
              const pr = s.isPR ? ' (PR!)' : ''
              if (isTime) return [`${s.setNo}`, `${s.time}${ex.timeUnit || 'min'}${pr}`, met]
              if (isWT) return [`${s.setNo}`, `${s.weight}kg`, `${s.time}${ex.timeUnit || 'min'}${pr}`, met]
              return [`${s.setNo}`, `${s.weight}kg`, `${s.reps}${pr}`, met]
            }) || []

          doc.autoTable({
            startY: currentY + 3,
            head: head,
            body: body,
            theme: 'grid',
            styles: { fontSize: 9, cellPadding: 2 },
            headStyles: { fillColor: [244, 244, 245], textColor: [0, 0, 0], fontStyle: 'bold' },
            margin: { left: 14, right: 14 },
            didDrawPage: data => {
              currentY = data.cursor.y
            },
          })
          currentY = doc.lastAutoTable.finalY
        })
        currentY += 15
      })

      doc.save(`Raport_Treningowy_${reportStartDate}_do_${reportEndDate}.pdf`)
      setReportStatus('Pobrano!')
      setTimeout(() => setReportStatus(''), 3000)
    } catch (err) {
      console.error('Błąd PDF:', err)
      setReportStatus('Błąd generowania!')
      setTimeout(() => setReportStatus(''), 3000)
    }
  }

  const isAllDone = exercises.every(ex => ex.sets.every(s => s.isDone))

  const filteredExercises = Object.keys(globalDB)
    .sort((a, b) => a.localeCompare(b))
    .filter(name => {
      const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'Wszystkie' || globalDB[name].category === selectedCategory
      const isNotCurrent = name !== swapModal.currentName
      return matchesSearch && matchesCategory && isNotCurrent
    })

  const planSelectorFilteredExercises = Object.keys(globalDB)
    .sort((a, b) => a.localeCompare(b))
    .filter(name => {
      return name.toLowerCase().includes(planExerciseSearch.toLowerCase())
    })

  const atlasKeys = Object.keys(EXERCISE_ATLAS).filter(name => !globalDB[name])
  const filteredAtlas = atlasKeys.filter(name => {
    const matchesSearch = name.toLowerCase().includes(addSearchQuery.toLowerCase())
    const matchesCategory = addSelectedCategory === 'Wszystkie' || EXERCISE_ATLAS[name] === addSelectedCategory
    return matchesSearch && matchesCategory
  })

  const generateStats = () => {
    let totalTonnage = 0
    const volumeByCategory = {}
    const workoutsPerMonth = {}

    historyData.forEach(session => {
      session.exercises?.forEach(ex => {
        const cat = ex.category || 'Inne'
        if (!volumeByCategory[cat]) volumeByCategory[cat] = 0

        ex.sets?.forEach(s => {
          if (ex.trackingType !== 'time' && ex.trackingType !== 'weight_time') {
            const w = Number(s.weight) || 0
            const r = Number(s.reps) || 0
            const setVol = w * r
            volumeByCategory[cat] += setVol
            totalTonnage += setVol
          }
        })
      })

      const dateObj = new Date(session.timestamp)
      const monthYear = dateObj.toLocaleDateString('pl-PL', { month: 'short', year: 'numeric' })
      if (!workoutsPerMonth[monthYear]) workoutsPerMonth[monthYear] = 0
      workoutsPerMonth[monthYear]++
    })

    const sortedCategories = Object.keys(volumeByCategory)
      .map(key => ({
        name: key,
        volume: volumeByCategory[key],
      }))
      .sort((a, b) => b.volume - a.volume)

    const maxCatVolume = sortedCategories.length > 0 ? sortedCategories[0].volume : 1

    return { totalTonnage, sortedCategories, maxCatVolume, workoutsPerMonth }
  }

  const stats = generateStats()

  const renderWorkoutTab = () => (
    <div className="pb-32">
      <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">{workoutName}</h1>
            <p className="text-zinc-400 text-sm mt-1 flex items-center">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>W trakcie
            </p>
          </div>
          <button className="bg-zinc-800 p-2 rounded-full text-zinc-300 hover:text-white transition-colors">
            <Settings2 size={20} />
          </button>
        </div>
      </div>
      <div className="max-w-md mx-auto p-4 space-y-6 mt-2">
        {exercises.map((exercise, index) => {
          const type = exercise.trackingType || 'reps'
          const allDone = exercise.sets.every(s => s.isDone)
          const goalAchieved =
            allDone &&
            exercise.sets.every(s => {
              if (type === 'time') return (s.currentTime || 0) >= exercise.currentAim
              if (type === 'weight_time')
                return (s.currentWeight || 0) >= exercise.targetWeight && (s.currentTime || 0) >= exercise.currentAim
              return (s.currentWeight || 0) >= exercise.targetWeight && (s.currentReps || 0) >= exercise.currentAim
            })
          const goalFailed = allDone && !goalAchieved

          return (
            <div
              key={exercise.id}
              className={`bg-zinc-900 rounded-2xl border overflow-hidden shadow-lg transition-all duration-500 ${
                goalAchieved
                  ? 'border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                  : goalFailed
                  ? 'border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.1)]'
                  : 'border-zinc-800 shadow-black/20'
              }`}
            >
              <div
                className={`p-4 border-b transition-colors duration-500 ${
                  goalAchieved
                    ? 'border-emerald-500/20 bg-emerald-900/10'
                    : goalFailed
                    ? 'border-orange-500/20 bg-orange-900/10'
                    : 'border-zinc-800 bg-zinc-800/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-white flex items-start leading-tight pr-2">
                      <span className="text-indigo-500 mr-2 text-sm mt-1">{index + 1}.</span>
                      {exercise.name}
                    </h2>
                    <p className="text-[10px] text-zinc-500 font-medium ml-5 mt-1">{exercise.category}</p>
                  </div>
                  <button
                    onClick={() => openSwapModal(exercise.id, exercise.name)}
                    className="bg-zinc-800 p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors flex-shrink-0"
                  >
                    <RefreshCw size={18} />
                  </button>
                </div>

                <div
                  className={`mt-3 flex items-center p-2 rounded-lg border transition-colors duration-500 ${
                    goalAchieved
                      ? 'bg-emerald-950/30 border-emerald-900/50'
                      : goalFailed
                      ? 'bg-orange-950/30 border-orange-900/50'
                      : 'bg-zinc-950/50 border-zinc-800/50'
                  }`}
                >
                  <div className="flex-1">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Cel na dziś</p>

                    {type === 'time' || type === 'weight_time' ? (
                      <p className="text-sm font-bold text-indigo-400">
                        {exercise.targetSets} serie <span className="text-zinc-500 mx-1">x</span> {exercise.currentAim}{' '}
                        {exercise.timeUnit || 'min'}
                      </p>
                    ) : (
                      <>
                        <p className="text-sm font-bold text-indigo-400">
                          {exercise.targetSets} serie <span className="text-zinc-500 mx-1">x</span>{' '}
                          {exercise.currentAim} powt.
                        </p>
                        <p className="text-[10px] text-zinc-500 mt-0.5">
                          Zakres: {exercise.repRange[0]}-{exercise.repRange[1]}
                        </p>
                      </>
                    )}
                  </div>
                  {type !== 'time' && (
                    <>
                      <div className="w-px h-8 bg-zinc-800 mx-3"></div>
                      <div className="text-right pr-2">
                        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Ciężar</p>
                        <p className="text-lg font-black text-white">{exercise.targetWeight} kg</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="px-3 py-2 flex text-[10px] text-zinc-500 font-medium tracking-wider uppercase mt-2 items-center">
                <div className="w-8 text-center">Set</div>

                {type === 'time' ? (
                  <>
                    <div className="w-24 mx-auto text-center">Ostatnio</div>
                    <div className="w-24 mx-auto text-center">Czas ({exercise.timeUnit || 'min'})</div>
                  </>
                ) : type === 'weight_time' ? (
                  <>
                    <div className="w-16 text-center">Ostatnio</div>
                    <div className="w-16 mx-auto text-center">kg</div>
                    <div className="w-16 mx-auto text-center">Czas ({exercise.timeUnit || 'min'})</div>
                  </>
                ) : (
                  <>
                    <div className="w-16 text-center">Ostatnio</div>
                    <div className="w-16 mx-auto text-center">kg</div>
                    <div className="w-16 mx-auto text-center">Powt.</div>
                  </>
                )}

                <div className="w-12 text-right">OK</div>
              </div>

              <div className="px-2 pb-3 space-y-2">
                {exercise.sets.map(set => {
                  const isSetGoalMet =
                    type === 'time'
                      ? (set.currentTime || 0) >= exercise.currentAim
                      : type === 'weight_time'
                      ? (set.currentWeight || 0) >= exercise.targetWeight &&
                        (set.currentTime || 0) >= exercise.currentAim
                      : (set.currentWeight || 0) >= exercise.targetWeight &&
                        (set.currentReps || 0) >= exercise.currentAim

                  return (
                    <div
                      key={set.id}
                      className={`flex items-center py-1 px-1 rounded-xl transition-colors duration-200 ${
                        set.isDone
                          ? isSetGoalMet
                            ? 'bg-emerald-900/10 border border-emerald-900/30'
                            : 'bg-orange-900/10 border border-orange-900/30'
                          : 'bg-transparent border border-transparent hover:bg-zinc-800/30'
                      }`}
                    >
                      <div className="w-8 flex justify-center">
                        <span
                          className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                            set.isDone
                              ? isSetGoalMet
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-orange-500/20 text-orange-400'
                              : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          {set.setNo}
                        </span>
                      </div>

                      {type === 'time' ? (
                        <>
                          <div className="w-24 flex flex-col justify-center items-center">
                            <span className="text-xs text-zinc-400 font-mono tracking-tighter">
                              {set.prevTime !== undefined && set.prevTime !== '-'
                                ? `${set.prevTime} ${exercise.timeUnit || 'min'}`
                                : '-'}
                            </span>
                          </div>
                          <div className="w-24 mx-auto flex justify-center">
                            <input
                              type="number"
                              value={set.currentTime === 0 ? '' : set.currentTime}
                              onChange={e => updateSetValue(exercise.id, set.id, 'currentTime', e.target.value)}
                              disabled={set.isDone}
                              placeholder="0"
                              className={`w-20 text-center bg-zinc-950 border text-base font-bold rounded-lg py-2 focus:outline-none focus:ring-2 transition-all ${
                                set.isDone
                                  ? isSetGoalMet
                                    ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
                                    : 'border-orange-500/30 text-orange-400 bg-orange-950/20'
                                  : 'border-zinc-700 text-white focus:ring-indigo-500'
                              }`}
                            />
                          </div>
                        </>
                      ) : type === 'weight_time' ? (
                        <>
                          <div className="w-16 flex flex-col justify-center items-center">
                            <span className="text-xs text-zinc-400 font-mono tracking-tighter">
                              {set.prevWeight}
                              {set.prevWeight !== '-' && 'kg'}
                            </span>
                            <span className="text-[10px] text-zinc-600 font-mono">
                              {set.prevTime !== undefined && set.prevTime !== '-'
                                ? `${set.prevTime}${exercise.timeUnit || 'min'}`
                                : '-'}
                            </span>
                          </div>
                          <div className="w-16 mx-auto flex justify-center">
                            <input
                              type="number"
                              value={set.currentWeight === 0 ? '' : set.currentWeight}
                              onChange={e => updateSetValue(exercise.id, set.id, 'currentWeight', e.target.value)}
                              disabled={set.isDone}
                              placeholder="0"
                              className={`w-14 text-center bg-zinc-950 border text-base font-bold rounded-lg py-2 focus:outline-none focus:ring-2 transition-all ${
                                set.isDone
                                  ? isSetGoalMet
                                    ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
                                    : 'border-orange-500/30 text-orange-400 bg-orange-950/20'
                                  : 'border-zinc-700 text-white focus:ring-indigo-500'
                              }`}
                            />
                          </div>
                          <div className="w-16 mx-auto flex justify-center">
                            <input
                              type="number"
                              value={set.currentTime === 0 ? '' : set.currentTime}
                              onChange={e => updateSetValue(exercise.id, set.id, 'currentTime', e.target.value)}
                              disabled={set.isDone}
                              placeholder="0"
                              className={`w-14 text-center bg-zinc-950 border text-base font-bold rounded-lg py-2 focus:outline-none focus:ring-2 transition-all ${
                                set.isDone
                                  ? isSetGoalMet
                                    ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
                                    : 'border-orange-500/30 text-orange-400 bg-orange-950/20'
                                  : 'border-zinc-700 text-white focus:ring-indigo-500'
                              }`}
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-16 flex flex-col justify-center items-center">
                            <span className="text-xs text-zinc-400 font-mono tracking-tighter">
                              {set.prevWeight}
                              {set.prevWeight !== '-' && 'kg'}
                            </span>
                            <span className="text-[10px] text-zinc-600 font-mono">x {set.prevReps}</span>
                          </div>
                          <div className="w-16 mx-auto flex justify-center">
                            <input
                              type="number"
                              value={set.currentWeight === 0 ? '' : set.currentWeight}
                              onChange={e => updateSetValue(exercise.id, set.id, 'currentWeight', e.target.value)}
                              disabled={set.isDone}
                              placeholder="0"
                              className={`w-14 text-center bg-zinc-950 border text-base font-bold rounded-lg py-2 focus:outline-none focus:ring-2 transition-all ${
                                set.isDone
                                  ? isSetGoalMet
                                    ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
                                    : 'border-orange-500/30 text-orange-400 bg-orange-950/20'
                                  : 'border-zinc-700 text-white focus:ring-indigo-500'
                              }`}
                            />
                          </div>
                          <div className="w-16 mx-auto flex justify-center">
                            <input
                              type="number"
                              value={set.currentReps === 0 ? '' : set.currentReps}
                              onChange={e => updateSetValue(exercise.id, set.id, 'currentReps', e.target.value)}
                              disabled={set.isDone}
                              placeholder="0"
                              className={`w-14 text-center bg-zinc-950 border text-base font-bold rounded-lg py-2 focus:outline-none focus:ring-2 transition-all ${
                                set.isDone
                                  ? isSetGoalMet
                                    ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
                                    : 'border-orange-500/30 text-orange-400 bg-orange-950/20'
                                  : 'border-zinc-700 text-white focus:ring-indigo-500'
                              }`}
                            />
                          </div>
                        </>
                      )}

                      <div className="w-12 flex justify-end">
                        <button
                          onClick={() => toggleSetComplete(exercise.id, set.id)}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 active:scale-90 ${
                            set.isDone
                              ? isSetGoalMet
                                ? 'bg-emerald-500 text-zinc-950 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                                : 'bg-orange-500 text-zinc-950 shadow-[0_0_15px_rgba(249,115,22,0.3)]'
                              : 'bg-zinc-800 text-zinc-400 hover:bg-indigo-500 hover:text-white'
                          }`}
                        >
                          <Check size={20} strokeWidth={set.isDone ? 3 : 2} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
      <div className="fixed bottom-[70px] left-0 w-full p-4 bg-gradient-to-t from-zinc-950 via-zinc-950 to-transparent pointer-events-none z-10">
        <div className="max-w-md mx-auto pointer-events-auto">
          <button
            onClick={handleFinishWorkout}
            className={`w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center transition-all shadow-xl active:scale-95 ${
              isAllDone
                ? 'bg-emerald-500 text-zinc-950 shadow-emerald-500/20'
                : 'bg-indigo-600 text-white shadow-indigo-600/20'
            }`}
          >
            <Save className="mr-2" size={24} />
            ZAKOŃCZ TRENING
          </button>
        </div>
      </div>
    </div>
  )

  const renderPlansTab = () => {
    const blocks = ['A', 'B', 'C', 'D', 'Inne']

    return (
      <div className="pb-24">
        <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4">
          <div className="max-w-md mx-auto flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">Gotowe Treningi</h1>
              <p className="text-zinc-400 text-xs mt-1">Wybierz co trenujesz dzisiaj.</p>
            </div>
            <button
              onClick={openNewPlanModal}
              className="bg-indigo-600 p-2 rounded-lg text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
        <div className="max-w-md mx-auto p-4 space-y-6 mt-2">
          {blocks.map(block => {
            const blockPlans = Object.keys(plansDB)
              .filter(name => {
                if (block === 'Inne') {
                  return !['A', 'B', 'C', 'D'].some(b => name.includes(b))
                }
                return name.includes(block)
              })
              .sort((a, b) => a.localeCompare(b))

            if (blockPlans.length === 0) return null

            return (
              <div key={block}>
                <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-3 flex items-center">
                  <Database size={16} className="mr-2" />
                  Treningi {block !== 'Inne' ? `z Bloku ${block}` : '(Własne)'}
                </h2>
                <div className="space-y-3">
                  {blockPlans.map(t => (
                    <div
                      key={t}
                      className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 flex items-center justify-between shadow-md group"
                    >
                      <div className="flex-1 pr-2">
                        <p className="text-white font-bold group-hover:text-indigo-400 transition-colors">{t}</p>
                        <p className="text-zinc-500 text-xs mt-0.5">{plansDB[t].length} ćwiczeń</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditPlanModal(t)}
                          className="bg-zinc-800 text-zinc-400 p-3 rounded-lg hover:text-white transition-colors"
                        >
                          <Settings2 size={18} />
                        </button>
                        <button
                          onClick={() => handleStartPlanClick(t)}
                          className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-emerald-500 transition-colors flex items-center"
                        >
                          <PlayCircle size={18} className="mr-1.5" /> Start
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const renderHistoryTab = () => {
    if (selectedHistorySession) {
      return (
        <div className="pb-32 bg-zinc-950 min-h-screen relative z-30">
          <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4">
            <div className="max-w-md mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedHistorySession(null)}
                  className="bg-zinc-800 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
                >
                  <ArrowLeft size={20} />
                </button>
                <div>
                  <h1 className="text-xl font-black text-white tracking-tight">{selectedHistorySession.name}</h1>
                  <p className="text-zinc-400 text-xs mt-0.5">
                    {selectedHistorySession.date} • {selectedHistorySession.duration}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setDeleteConfirm({ isOpen: true, sessionId: selectedHistorySession.id })}
                className="p-2 rounded-full text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                title="Usuń trening z historii"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>

          <div className="max-w-md mx-auto p-4 space-y-4 mt-2">
            {selectedHistorySession.exercises && selectedHistorySession.exercises.length > 0 ? (
              selectedHistorySession.exercises.map((ex, idx) => {
                const goalAchieved = ex.sets.every(s => s.isGoalMet)
                const isTime = ex.trackingType === 'time'
                const isWeightTime = ex.trackingType === 'weight_time'

                return (
                  <div
                    key={idx}
                    className={`bg-zinc-900 rounded-2xl border overflow-hidden shadow-lg transition-all duration-500 ${
                      goalAchieved
                        ? 'border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                        : 'border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.1)]'
                    }`}
                  >
                    <div
                      className={`p-4 border-b transition-colors duration-500 ${
                        goalAchieved
                          ? 'border-emerald-500/20 bg-emerald-900/10'
                          : 'border-orange-500/20 bg-orange-900/10'
                      }`}
                    >
                      <h2 className="text-md font-bold text-white flex items-center leading-tight">
                        <span className="text-zinc-500 mr-2 text-sm">{idx + 1}.</span>
                        {ex.name}
                      </h2>
                      <p className="text-[10px] text-zinc-500 font-medium ml-5 mt-1">{ex.category}</p>
                    </div>

                    <div className="px-4 py-2 flex text-[10px] text-zinc-500 font-medium tracking-wider uppercase mt-1">
                      <div className="w-12">Seria</div>
                      <div className="w-20 mx-auto text-center">{isTime ? 'Czas' : 'kg'}</div>
                      <div className="w-20 mx-auto text-center">
                        {isTime ? 'Jedn.' : isWeightTime ? 'Czas' : 'Powt.'}
                      </div>
                      <div className="w-12 flex justify-end">
                        <Check size={14} />
                      </div>
                    </div>

                    <div className="px-3 pb-3 space-y-2">
                      {ex.sets.map((set, i) => (
                        <div
                          key={i}
                          className={`flex items-center py-2 px-2 rounded-xl border ${
                            set.isGoalMet
                              ? 'bg-emerald-900/10 border-emerald-900/30'
                              : 'bg-orange-900/10 border-orange-900/30'
                          }`}
                        >
                          <div className="w-10 flex justify-center">
                            <span
                              className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                                set.isGoalMet
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-orange-500/20 text-orange-400'
                              }`}
                            >
                              {set.setNo}
                            </span>
                          </div>
                          <div className="w-20 mx-auto flex justify-center text-white font-bold font-mono">
                            {isTime ? set.time : set.weight}
                          </div>
                          <div className="w-20 mx-auto flex justify-center text-white font-bold font-mono relative">
                            {isTime
                              ? ex.timeUnit || 'min'
                              : isWeightTime
                              ? `${set.time}${ex.timeUnit || 'min'}`
                              : set.reps}
                            {set.isPR && (
                              <Trophy
                                size={12}
                                className="absolute -right-3 text-yellow-500 top-1/2 -translate-y-1/2"
                              />
                            )}
                          </div>
                          <div
                            className={`w-10 flex justify-end ${
                              set.isGoalMet ? 'text-emerald-500' : 'text-orange-500'
                            }`}
                          >
                            <Check size={18} strokeWidth={3} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="text-center py-10 bg-zinc-900 rounded-2xl border border-zinc-800">
                <Database size={32} className="mx-auto text-zinc-700 mb-3" />
                <p className="text-zinc-400 font-medium">Brak szczegółów</p>
                <p className="text-zinc-600 text-sm mt-1">Brak zrealizowanych serii.</p>
              </div>
            )}
          </div>
        </div>
      )
    }

    return (
      <div className="pb-24">
        <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4">
          <h1 className="text-2xl font-black text-white tracking-tight">Historia Treningów</h1>
          <p className="text-zinc-400 text-xs mt-1">Twój dziennik pokładowy.</p>
        </div>

        <div className="max-w-md mx-auto p-4 space-y-4 mt-2">
          {historyData.length === 0 ? (
            <div className="text-center py-12">
              <History size={48} className="mx-auto text-zinc-800 mb-4" />
              <p className="text-zinc-500">Jeszcze tu pusto. Zrób pierwszy trening!</p>
            </div>
          ) : (
            historyData.map(session => (
              <div
                key={session.id}
                onClick={() => setSelectedHistorySession(session)}
                className="bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 rounded-2xl p-4 flex flex-col gap-3 transition-all cursor-pointer group shadow-lg"
              >
                <div className="flex justify-between items-center text-xs text-zinc-500 font-medium border-b border-zinc-800 pb-2">
                  <span className="flex items-center">
                    <Calendar size={14} className="mr-1.5 text-zinc-400" /> {session.date}
                  </span>
                  <span className="flex items-center">
                    <Clock size={14} className="mr-1.5 text-zinc-400" /> {session.duration}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {session.name}
                  </h3>
                  <ArrowRight size={18} className="text-zinc-600 group-hover:text-indigo-400 transition-colors" />
                </div>

                <div className="flex flex-wrap gap-2 mt-1">
                  <div className="bg-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-800 flex items-center gap-2">
                    <Dumbbell size={14} className="text-zinc-400" />
                    <span className="text-xs font-bold text-zinc-300">{session.volume} obj.</span>
                  </div>
                  <div className="bg-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-800 flex items-center gap-2">
                    <Database size={14} className="text-zinc-400" />
                    <span className="text-xs font-bold text-zinc-300">{session.exercisesCount} ćw.</span>
                  </div>
                  {session.prs > 0 && (
                    <div className="bg-indigo-950/30 px-3 py-1.5 rounded-lg border border-indigo-500/30 flex items-center gap-2">
                      <Trophy size={14} className="text-indigo-400" />
                      <span className="text-xs font-bold text-indigo-400">{session.prs} nowe PR!</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    )
  }

  const renderDatabaseTab = () => (
    <div className="pb-24">
      <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black text-white tracking-tight">Baza Ćwiczeń</h1>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-indigo-600 p-2 rounded-lg text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
      <div className="max-w-md mx-auto p-4 space-y-3 mt-2">
        {Object.keys(globalDB)
          .sort((a, b) => a.localeCompare(b))
          .map(exName => {
            const ex = globalDB[exName]
            return (
              <div
                key={exName}
                onClick={() =>
                  setEditExerciseModal({
                    isOpen: true,
                    data: { name: exName, trackingType: 'reps', timeUnit: 'min', ...ex },
                  })
                }
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex justify-between items-center cursor-pointer hover:border-indigo-500/50 transition-all group"
              >
                <div>
                  <h3 className="text-white font-bold text-sm">{exName}</h3>
                  {!ex.trackingType || ex.trackingType === 'reps' ? (
                    <p className="text-zinc-500 text-xs mt-1">
                      {ex.category} • {ex.targetSets}x{ex.repRange[0]}-{ex.repRange[1]} • {ex.targetWeight}kg
                    </p>
                  ) : ex.trackingType === 'weight_time' ? (
                    <p className="text-zinc-500 text-xs mt-1">
                      {ex.category} • Ciężar + Czas: {ex.targetSets}x{ex.currentAim}
                      {ex.timeUnit || 'min'} • {ex.targetWeight}kg
                    </p>
                  ) : (
                    <p className="text-zinc-500 text-xs mt-1">
                      {ex.category} • Tylko Czas: {ex.targetSets}x{ex.currentAim}
                      {ex.timeUnit || 'min'}
                    </p>
                  )}
                </div>
                <Settings2 size={18} className="text-zinc-600 group-hover:text-indigo-400" />
              </div>
            )
          })}
      </div>
    </div>
  )

  const renderStatsTab = () => (
    <div className="pb-24">
      <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4">
        <h1 className="text-2xl font-black text-white tracking-tight">Analityka</h1>
        <p className="text-zinc-400 text-xs mt-1">Twoje postępy w liczbach.</p>
      </div>
      <div className="max-w-md mx-auto p-4 space-y-6 mt-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-lg flex flex-col justify-center">
            <p className="text-zinc-500 text-[10px] uppercase tracking-wider mb-1 font-bold">Wszystkie Treningi</p>
            <p className="text-3xl font-black text-white">{historyData.length}</p>
          </div>
          <div className="bg-zinc-900 border border-emerald-900/30 rounded-2xl p-4 shadow-lg flex flex-col justify-center bg-gradient-to-br from-zinc-900 to-emerald-950/20">
            <p className="text-emerald-500/70 text-[10px] uppercase tracking-wider mb-1 font-bold">Przerzucony tonaż</p>
            <p className="text-2xl font-black text-emerald-400">
              {(stats.totalTonnage / 1000).toFixed(1)} <span className="text-sm">ton</span>
            </p>
          </div>
        </div>

        {/* Aktywność miesięczna */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-lg">
          <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center">
            <CalendarDays size={16} className="mr-2" />
            Treningi w miesiącach
          </h2>
          {Object.keys(stats.workoutsPerMonth).length > 0 ? (
            <div className="space-y-3">
              {Object.keys(stats.workoutsPerMonth).map(month => (
                <div key={month} className="flex items-center justify-between">
                  <span className="text-zinc-300 text-sm font-medium">{month}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-zinc-950 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${(stats.workoutsPerMonth[month] / 30) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-indigo-400 font-bold text-sm w-6 text-right">
                      {stats.workoutsPerMonth[month]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-600 text-xs">Brak danych.</p>
          )}
        </div>

        {/* Wykres partii mięśniowych */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-lg">
          <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center">
            <TrendingUp size={16} className="mr-2" />
            Tonaż wg Partii
          </h2>
          {stats.sortedCategories.length > 0 ? (
            <div className="space-y-4">
              {stats.sortedCategories.map(cat => (
                <div key={cat.name}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-white font-medium">{cat.name}</span>
                    <span className="text-zinc-500">{(cat.volume / 1000).toFixed(1)} t</span>
                  </div>
                  <div className="w-full h-2.5 bg-zinc-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full"
                      style={{ width: `${(cat.volume / stats.maxCatVolume) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-600 text-xs">Zrób trening, aby zobaczyć wykresy.</p>
          )}
        </div>

        {/* Generowanie Raportu PDF */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-lg mt-6 mb-8">
          <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center">
            <FileText size={16} className="mr-2" />
            Raport PDF
          </h2>
          <p className="text-xs text-zinc-500 mb-4">
            Wygeneruj szczegółowe zestawienie wszystkich wykonanych serii i ćwiczeń we wskazanym okresie.
          </p>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1">
              <label className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">Od</label>
              <input
                type="date"
                value={reportStartDate}
                onChange={e => setReportStartDate(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="flex-1">
              <label className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">Do</label>
              <input
                type="date"
                value={reportEndDate}
                onChange={e => setReportEndDate(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            onClick={handleGeneratePDF}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center shadow-lg shadow-indigo-600/20"
          >
            <Download size={18} className="mr-2" />
            {reportStatus || 'Pobierz Raport PDF'}
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30">
      {activeTab === 'workout' && renderWorkoutTab()}
      {activeTab === 'plans' && renderPlansTab()}
      {activeTab === 'history' && renderHistoryTab()}
      {activeTab === 'database' && renderDatabaseTab()}
      {activeTab === 'stats' && renderStatsTab()}

      {!selectedHistorySession && (
        <nav className="fixed bottom-0 w-full bg-zinc-950 border-t border-zinc-800 pb-safe z-40">
          <div className="max-w-md mx-auto flex justify-between p-2">
            <button
              onClick={() => setActiveTab('workout')}
              className={`flex flex-col items-center p-2 rounded-xl flex-1 transition-colors ${
                activeTab === 'workout' ? 'text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Dumbbell size={24} className="mb-1" />
              <span className="text-[10px] font-bold">Trwa</span>
            </button>
            <button
              onClick={() => setActiveTab('plans')}
              className={`flex flex-col items-center p-2 rounded-xl flex-1 transition-colors ${
                activeTab === 'plans' ? 'text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <CalendarDays size={24} className="mb-1" />
              <span className="text-[10px] font-bold">Plany</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex flex-col items-center p-2 rounded-xl flex-1 transition-colors ${
                activeTab === 'history' ? 'text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <History size={24} className="mb-1" />
              <span className="text-[10px] font-bold">Historia</span>
            </button>
            <button
              onClick={() => setActiveTab('database')}
              className={`flex flex-col items-center p-2 rounded-xl flex-1 transition-colors ${
                activeTab === 'database' ? 'text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Database size={24} className="mb-1" />
              <span className="text-[10px] font-bold">Baza</span>
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex flex-col items-center p-2 rounded-xl flex-1 transition-colors ${
                activeTab === 'stats' ? 'text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <BarChart3 size={24} className="mb-1" />
              <span className="text-[10px] font-bold">Staty</span>
            </button>
          </div>
        </nav>
      )}

      {/* ========================================= */}
      {/* MODALE */}
      {/* ========================================= */}

      {/* MODAL USUWANIA Z HISTORII */}
      {deleteConfirm.isOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-red-500/30 rounded-3xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center">
                <AlertTriangle size={32} />
              </div>
            </div>
            <h3 className="text-xl font-black text-white text-center mb-2">Usunąć trening?</h3>
            <p className="text-zinc-400 text-sm text-center mb-6">
              Tej operacji nie można cofnąć. Trening zniknie na zawsze z Twojej historii oraz statystyk.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm({ isOpen: false, sessionId: null })}
                className="flex-1 bg-zinc-800 text-white font-bold py-3.5 rounded-xl hover:bg-zinc-700 transition-all"
              >
                Anuluj
              </button>
              <button
                onClick={executeDeleteSession}
                className="flex-1 bg-red-600 text-white font-bold py-3.5 rounded-xl hover:bg-red-500 shadow-lg shadow-red-500/20 transition-all"
              >
                Usuń trwale
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL EDYCJI / TWORZENIA PLANU */}
      {planModal.isOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-zinc-900 border-t sm:border border-zinc-800 rounded-t-3xl sm:rounded-3xl p-4 sm:p-6 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 h-[90vh] sm:h-[85vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">{planModal.originalName ? 'Edytuj Plan' : 'Nowy Plan'}</h3>
              <button
                onClick={() => setPlanModal({ isOpen: false, originalName: '', name: '', exercises: [] })}
                className="text-zinc-500 hover:text-white bg-zinc-800 p-2 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-4">
              <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Nazwa Planu</label>
              <input
                type="text"
                value={planModal.name}
                onChange={e => setPlanModal({ ...planModal, name: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 text-white font-bold rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="np. Trening 1A"
              />
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-2 pb-4">
              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Ćwiczenia w planie:</p>

              {planModal.exercises.map((exName, idx) => (
                <div
                  key={`${exName}-${idx}`}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-600 text-xs font-mono w-4">{idx + 1}.</span>
                    <div>
                      <span className="font-bold text-sm text-white block">{exName}</span>
                      <span className="text-[10px] text-zinc-500 uppercase">
                        {globalDB[exName]?.category || 'Inne'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveExerciseInPlan(idx, 'up')}
                      disabled={idx === 0}
                      className={`p-1.5 rounded-lg ${
                        idx === 0 ? 'text-zinc-800' : 'text-zinc-500 hover:bg-zinc-800 hover:text-white'
                      }`}
                    >
                      <ChevronUp size={16} />
                    </button>
                    <button
                      onClick={() => moveExerciseInPlan(idx, 'down')}
                      disabled={idx === planModal.exercises.length - 1}
                      className={`p-1.5 rounded-lg ${
                        idx === planModal.exercises.length - 1
                          ? 'text-zinc-800'
                          : 'text-zinc-500 hover:bg-zinc-800 hover:text-white'
                      }`}
                    >
                      <ChevronDown size={16} />
                    </button>
                    <button
                      onClick={() => openPlanExerciseSelector(idx)}
                      className="p-1.5 rounded-lg text-indigo-400 hover:bg-indigo-500/20 ml-1"
                    >
                      <RefreshCw size={16} />
                    </button>
                    <button
                      onClick={() => removeExerciseFromPlan(idx)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/20 ml-1"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}

              <button
                onClick={() => openPlanExerciseSelector()}
                className="w-full mt-2 border-2 border-dashed border-zinc-800 hover:border-indigo-500/50 text-zinc-400 hover:text-indigo-400 bg-transparent rounded-xl py-3 flex items-center justify-center gap-2 transition-all"
              >
                <Plus size={18} /> Dodaj ćwiczenie
              </button>
            </div>

            <div className="mt-4 flex gap-3 pt-4 border-t border-zinc-800">
              {planModal.originalName && (
                <button
                  onClick={deletePlanFromDB}
                  className="bg-zinc-950 text-red-500 border border-red-500/20 font-bold p-3.5 rounded-xl hover:bg-red-500/10 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              )}
              <button
                onClick={savePlanToDB}
                className="flex-1 bg-indigo-600 text-white font-bold py-3.5 rounded-xl hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition-all flex justify-center items-center"
              >
                <Save size={20} className="mr-2" /> Zapisz Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-MODAL WYBORU ĆWICZENIA DO PLANU */}
      {showPlanExerciseSelector.isOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-zinc-900 border-t sm:border border-zinc-800 rounded-t-3xl sm:rounded-3xl p-4 sm:p-6 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">
                {showPlanExerciseSelector.swapIndex !== null ? 'Zamień na...' : 'Wybierz z bazy'}
              </h3>
              <button
                onClick={() => {
                  setShowPlanExerciseSelector({ isOpen: false, swapIndex: null })
                  setPlanExerciseSearch('')
                }}
                className="text-zinc-500 hover:text-white bg-zinc-800 p-2 rounded-full"
              >
                <X size={20} />
              </button>
            </div>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input
                type="text"
                placeholder="Szukaj..."
                value={planExerciseSearch}
                onChange={e => setPlanExerciseSearch(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-2 pb-4">
              {planSelectorFilteredExercises.map((exName, idx) => (
                <button
                  key={idx}
                  onClick={() => addExerciseToPlan(exName)}
                  className="w-full text-left bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-white p-3 rounded-xl transition-all flex items-center justify-between group"
                >
                  <div>
                    <span className="font-medium block text-sm">{exName}</span>
                    <span className="text-[10px] text-zinc-500 uppercase">{globalDB[exName].category}</span>
                  </div>
                  {showPlanExerciseSelector.swapIndex !== null ? (
                    <RefreshCw size={16} className="text-zinc-600 group-hover:text-indigo-400" />
                  ) : (
                    <Plus size={16} className="text-zinc-600 group-hover:text-indigo-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL ZAMIANY ĆWICZENIA (W TRAKCIE TRENINGU) */}
      {swapModal.isOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-zinc-900 border-t sm:border border-zinc-800 rounded-t-3xl sm:rounded-3xl p-4 sm:p-6 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 h-[85vh] sm:h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xl font-bold text-white">Zamień ćwiczenie</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Zamiast: <span className="text-indigo-400 font-bold">{swapModal.currentName}</span>
                </p>
              </div>
              <button
                onClick={() => {
                  setSwapModal({ isOpen: false, exerciseId: null, currentName: '' })
                  setSearchQuery('')
                }}
                className="text-zinc-500 hover:text-white bg-zinc-800 p-2 rounded-full"
              >
                <X size={20} />
              </button>
            </div>
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input
                type="text"
                placeholder="Szukaj w bazie..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
            <div className="flex overflow-x-auto pb-2 mb-2 space-x-2 no-scrollbar shrink-0">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-colors border ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-2 pb-4">
              {filteredExercises.length > 0 ? (
                filteredExercises.map((altName, idx) => (
                  <button
                    key={idx}
                    onClick={() => executeSwap(altName)}
                    className="w-full text-left bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-indigo-500/50 text-white p-3 rounded-xl transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="font-medium block text-sm">{altName}</span>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                        {globalDB[altName].category}
                      </span>
                    </div>
                    <ArrowRight size={16} className="text-zinc-600 group-hover:text-indigo-400" />
                  </button>
                ))
              ) : (
                <div className="text-center py-8">
                  <Filter size={32} className="mx-auto text-zinc-700 mb-2" />
                  <p className="text-zinc-500 text-sm">Brak ćwiczeń w tej kategorii.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL DODAWANIA Z ATLASU */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-zinc-900 border-t sm:border border-zinc-800 rounded-t-3xl sm:rounded-3xl p-4 sm:p-6 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 h-[85vh] sm:h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <BookOpen size={20} className="text-indigo-500" /> Dodaj do bazy
                </h3>
                <p className="text-xs text-zinc-400 mt-1">Wybierz z Atlasu lub utwórz własne</p>
              </div>
              <button
                onClick={() => {
                  setIsAddModalOpen(false)
                  setAddSearchQuery('')
                }}
                className="text-zinc-500 hover:text-white bg-zinc-800 p-2 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input
                type="text"
                placeholder="Szukaj w Atlasie..."
                value={addSearchQuery}
                onChange={e => setAddSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div className="flex overflow-x-auto pb-2 mb-2 space-x-2 no-scrollbar shrink-0">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setAddSelectedCategory(cat)}
                  className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-colors border ${
                    addSelectedCategory === cat
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-2 pb-4">
              {/* Opcja dodania własnego ćwiczenia jeśli wpisano coś w wyszukiwarkę */}
              {addSearchQuery.trim() !== '' &&
                !filteredAtlas.find(name => name.toLowerCase() === addSearchQuery.toLowerCase()) && (
                  <button
                    onClick={() => executeAddToDB(addSearchQuery.trim(), addSelectedCategory)}
                    className="w-full text-left bg-indigo-950/30 border border-indigo-500/50 hover:bg-indigo-900/50 text-white p-3 rounded-xl transition-all flex items-center justify-between group mb-4"
                  >
                    <div>
                      <span className="font-bold text-indigo-400 text-sm block">Utwórz własne ćwiczenie:</span>
                      <span className="font-medium block text-base mt-0.5">{addSearchQuery}</span>
                    </div>
                    <Plus size={20} className="text-indigo-400" />
                  </button>
                )}

              {filteredAtlas.length > 0
                ? filteredAtlas.map((altName, idx) => (
                    <button
                      key={idx}
                      onClick={() => executeAddToDB(altName, addSelectedCategory)}
                      className="w-full text-left bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-indigo-500/50 text-white p-3 rounded-xl transition-all flex items-center justify-between group"
                    >
                      <div>
                        <span className="font-medium block text-sm">{altName}</span>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                          {EXERCISE_ATLAS[altName]}
                        </span>
                      </div>
                      <Plus size={16} className="text-zinc-600 group-hover:text-indigo-400" />
                    </button>
                  ))
                : addSearchQuery.trim() === '' && (
                    <div className="text-center py-8">
                      <BookOpen size={32} className="mx-auto text-zinc-700 mb-2" />
                      <p className="text-zinc-500 text-sm">Brak ćwiczeń w tej kategorii w Atlasie.</p>
                    </div>
                  )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL EDYCJI ĆWICZENIA (Z KOSZEM I CELEM NA DZIŚ) */}
      {editExerciseModal.isOpen && editExerciseModal.data && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-xl font-bold text-white">Edytuj w bazie</h3>
              <button
                onClick={deleteExerciseFromDB}
                className="text-zinc-600 hover:text-red-500 transition-colors p-1"
                title="Usuń z bazy"
              >
                <Trash2 size={20} />
              </button>
            </div>
            <p className="text-indigo-400 text-sm font-bold mb-4">{editExerciseModal.data.name}</p>

            <div className="flex bg-zinc-950 rounded-xl p-1 mb-5 border border-zinc-800 overflow-x-auto no-scrollbar">
              <button
                onClick={() =>
                  setEditExerciseModal({
                    ...editExerciseModal,
                    data: { ...editExerciseModal.data, trackingType: 'reps' },
                  })
                }
                className={`whitespace-nowrap px-3 py-2 text-[10px] uppercase tracking-wider font-bold rounded-lg transition-colors ${
                  !editExerciseModal.data.trackingType || editExerciseModal.data.trackingType === 'reps'
                    ? 'bg-indigo-600 text-white'
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                Ciężar + Powt.
              </button>
              <button
                onClick={() =>
                  setEditExerciseModal({
                    ...editExerciseModal,
                    data: { ...editExerciseModal.data, trackingType: 'weight_time' },
                  })
                }
                className={`whitespace-nowrap px-3 py-2 text-[10px] uppercase tracking-wider font-bold rounded-lg transition-colors ${
                  editExerciseModal.data.trackingType === 'weight_time'
                    ? 'bg-indigo-600 text-white'
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                Ciężar + Czas
              </button>
              <button
                onClick={() =>
                  setEditExerciseModal({
                    ...editExerciseModal,
                    data: { ...editExerciseModal.data, trackingType: 'time' },
                  })
                }
                className={`whitespace-nowrap px-3 py-2 text-[10px] uppercase tracking-wider font-bold rounded-lg transition-colors ${
                  editExerciseModal.data.trackingType === 'time'
                    ? 'bg-indigo-600 text-white'
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                Tylko Czas
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Kategoria</label>
                <select
                  value={editExerciseModal.data.category}
                  onChange={e =>
                    setEditExerciseModal({
                      ...editExerciseModal,
                      data: { ...editExerciseModal.data, category: e.target.value },
                    })
                  }
                  className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500 appearance-none"
                >
                  {CATEGORIES.filter(c => c !== 'Wszystkie').map(cat => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {editExerciseModal.data.trackingType === 'time' ||
              editExerciseModal.data.trackingType === 'weight_time' ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Ilość serii</label>
                      <input
                        type="number"
                        value={editExerciseModal.data.targetSets}
                        onChange={e =>
                          setEditExerciseModal({
                            ...editExerciseModal,
                            data: {
                              ...editExerciseModal.data,
                              targetSets: e.target.value === '' ? '' : Number(e.target.value),
                            },
                          })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Cel (czas)</label>
                      <input
                        type="number"
                        value={editExerciseModal.data.currentAim}
                        onChange={e =>
                          setEditExerciseModal({
                            ...editExerciseModal,
                            data: {
                              ...editExerciseModal.data,
                              currentAim: e.target.value === '' ? '' : Number(e.target.value),
                            },
                          })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 text-white font-bold text-indigo-400 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Jednostka Czasu</label>
                    <select
                      value={editExerciseModal.data.timeUnit || 'min'}
                      onChange={e =>
                        setEditExerciseModal({
                          ...editExerciseModal,
                          data: { ...editExerciseModal.data, timeUnit: e.target.value },
                        })
                      }
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500 appearance-none"
                    >
                      <option value="min">Minuty (min)</option>
                      <option value="s">Sekundy (s)</option>
                    </select>
                  </div>
                  {editExerciseModal.data.trackingType === 'weight_time' && (
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">
                        Docelowy ciężar (kg)
                      </label>
                      <input
                        type="number"
                        value={editExerciseModal.data.targetWeight}
                        onChange={e =>
                          setEditExerciseModal({
                            ...editExerciseModal,
                            data: {
                              ...editExerciseModal.data,
                              targetWeight: e.target.value === '' ? '' : Number(e.target.value),
                            },
                          })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Ilość serii</label>
                      <input
                        type="number"
                        value={editExerciseModal.data.targetSets}
                        onChange={e =>
                          setEditExerciseModal({
                            ...editExerciseModal,
                            data: {
                              ...editExerciseModal.data,
                              targetSets: e.target.value === '' ? '' : Number(e.target.value),
                            },
                          })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Cel (powt.)</label>
                      <input
                        type="number"
                        value={editExerciseModal.data.currentAim}
                        onChange={e =>
                          setEditExerciseModal({
                            ...editExerciseModal,
                            data: {
                              ...editExerciseModal.data,
                              currentAim: e.target.value === '' ? '' : Number(e.target.value),
                            },
                          })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 text-white font-bold text-indigo-400 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Min. powt.</label>
                      <input
                        type="number"
                        value={editExerciseModal.data.repRange[0]}
                        onChange={e =>
                          setEditExerciseModal({
                            ...editExerciseModal,
                            data: {
                              ...editExerciseModal.data,
                              repRange: [
                                e.target.value === '' ? '' : Number(e.target.value),
                                editExerciseModal.data.repRange[1],
                              ],
                            },
                          })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Max. powt.</label>
                      <input
                        type="number"
                        value={editExerciseModal.data.repRange[1]}
                        onChange={e =>
                          setEditExerciseModal({
                            ...editExerciseModal,
                            data: {
                              ...editExerciseModal.data,
                              repRange: [
                                editExerciseModal.data.repRange[0],
                                e.target.value === '' ? '' : Number(e.target.value),
                              ],
                            },
                          })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">
                      Docelowy ciężar (kg)
                    </label>
                    <input
                      type="number"
                      value={editExerciseModal.data.targetWeight}
                      onChange={e =>
                        setEditExerciseModal({
                          ...editExerciseModal,
                          data: {
                            ...editExerciseModal.data,
                            targetWeight: e.target.value === '' ? '' : Number(e.target.value),
                          },
                        })
                      }
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </>
              )}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setEditExerciseModal({ isOpen: false, data: null })}
                className="flex-1 bg-zinc-800 text-white font-bold py-3.5 rounded-xl hover:bg-zinc-700 transition-all"
              >
                Anuluj
              </button>
              <button
                onClick={saveEditedExercise}
                className="flex-1 bg-indigo-600 text-white font-bold py-3.5 rounded-xl hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition-all"
              >
                Zapisz
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: AWANS CIĘŻARU / CZASU */}
      {showLevelUpModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-indigo-500/30 rounded-3xl p-6 max-w-sm w-full shadow-2xl shadow-indigo-500/10 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-black text-white text-center mb-1">Moc rośnie!</h3>
            <p className="text-zinc-400 text-center text-sm mb-6">
              Wymaksowałeś ten cel! Zaktualizuj parametry na kolejny trening.
            </p>

            <div className="space-y-4 mb-6">
              {exercisesToLevelUp.map(ex => (
                <div key={ex.id} className="bg-zinc-950 rounded-xl p-3 border border-zinc-800">
                  <p className="text-sm font-bold text-white mb-2 truncate">{ex.name}</p>

                  {(!ex.trackingType || ex.trackingType === 'reps') && (
                    <div className="flex items-center justify-between">
                      <div className="text-zinc-500 text-xs">
                        Ciężar (zrobiono: <span className="text-white font-bold">{ex.repRange[1]} powt.</span>)
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-500 line-through text-sm">{ex.targetWeight}kg</span>
                        <ArrowRight size={14} className="text-indigo-400" />
                        <input
                          type="number"
                          value={ex.newWeight}
                          onChange={e => handleNewWeightChange(ex.id, e.target.value)}
                          className="w-16 bg-zinc-800 text-white text-center rounded-md py-1 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {(ex.trackingType === 'time' || ex.trackingType === 'weight_time') && (
                    <div className="flex items-center justify-between mt-2">
                      <div className="text-zinc-500 text-xs">Cel Czasowy:</div>
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-500 line-through text-sm">
                          {ex.currentAim}
                          {ex.timeUnit}
                        </span>
                        <ArrowRight size={14} className="text-indigo-400" />
                        <input
                          type="number"
                          value={ex.newTime}
                          onChange={e => handleNewTimeChange(ex.id, e.target.value)}
                          className="w-16 bg-zinc-800 text-white text-center rounded-md py-1 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {ex.trackingType === 'weight_time' && (
                    <div className="flex items-center justify-between mt-3 border-t border-zinc-800 pt-3">
                      <div className="text-zinc-500 text-xs">Ciężar:</div>
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-500 line-through text-sm">{ex.targetWeight}kg</span>
                        <ArrowRight size={14} className="text-indigo-400" />
                        <input
                          type="number"
                          value={ex.newWeight}
                          onChange={e => handleNewWeightChange(ex.id, e.target.value)}
                          className="w-16 bg-zinc-800 text-white text-center rounded-md py-1 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={confirmLevelUpAndSave}
              className="w-full bg-indigo-600 text-white font-bold py-3.5 mt-4 rounded-xl hover:bg-indigo-500 transition-all"
            >
              Zatwierdź nowe cele
            </button>
          </div>
        </div>
      )}

      {/* MODAL: PODSUMOWANIE ZAPISU */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={32} strokeWidth={3} />
            </div>
            <h3 className="text-2xl font-black text-white mb-2">Trening Zapisany!</h3>

            {savedSummary.reps.length > 0 || savedSummary.levelUps.length > 0 ? (
              <div className="mt-4 mb-6 space-y-3">
                {savedSummary.reps.length > 0 && (
                  <div className="text-left bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase mb-2">Zwiększono cel powtórzeń:</p>
                    {savedSummary.reps.map(inc => (
                      <p key={inc.name} className="text-sm text-indigo-400 font-bold mb-1 truncate">
                        • {inc.name} <ArrowRight size={12} className="inline mx-1" /> {inc.nextAim} powt.
                      </p>
                    ))}
                  </div>
                )}
                {savedSummary.levelUps.length > 0 && (
                  <div className="text-left bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase mb-2">Zaktualizowane cele na kolejny trening:</p>
                    {savedSummary.levelUps.map(inc => (
                      <div key={inc.name} className="mb-2 last:mb-0">
                        <p className="text-sm font-bold text-white truncate">• {inc.name}</p>
                        {(!inc.trackingType || inc.trackingType === 'reps') && (
                          <p className="text-xs text-emerald-400 font-bold ml-3 flex items-center">
                            <ArrowRight size={10} className="mr-1" />
                            Nowy ciężar: {inc.newWeight} kg
                          </p>
                        )}
                        {inc.trackingType === 'time' && (
                          <p className="text-xs text-emerald-400 font-bold ml-3 flex items-center">
                            <ArrowRight size={10} className="mr-1" />
                            Nowy czas: {inc.newTime}
                            {inc.timeUnit}
                          </p>
                        )}
                        {inc.trackingType === 'weight_time' && (
                          <p className="text-xs text-emerald-400 font-bold ml-3 flex items-center">
                            <ArrowRight size={10} className="mr-1" />
                            {inc.newWeight} kg / {inc.newTime}
                            {inc.timeUnit}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-zinc-400 text-sm mb-6 mt-2">Dobra robota! Wyniki poleciały do historii.</p>
            )}

            <button
              onClick={() => {
                setShowSaveModal(false)
                setActiveTab('history')
              }}
              className="w-full bg-zinc-800 text-white font-bold py-3.5 mt-2 rounded-xl hover:bg-zinc-700 transition-all"
            >
              Przejdź do Historii
            </button>
          </div>
        </div>
      )}

      {/* MODAL: NADPISANIE TRWAJĄCEGO TRENINGU */}
      {pendingPlan && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-orange-500/30 rounded-3xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-black text-white mb-2">Uwaga!</h3>
            <p className="text-zinc-400 text-sm mb-6">
              Masz obecnie rozpoczęty, niezapisany trening. Czy na pewno chcesz go przerwać i rozpocząć{' '}
              <strong className="text-indigo-400">{pendingPlan}</strong>? Niezapisane postępy przepadną.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setPendingPlan(null)}
                className="flex-1 bg-zinc-800 text-white font-bold py-3.5 rounded-xl hover:bg-zinc-700 transition-all"
              >
                Anuluj
              </button>
              <button
                onClick={() => executeStartPlan(pendingPlan)}
                className="flex-1 bg-orange-600 text-white font-bold py-3.5 rounded-xl hover:bg-orange-500 shadow-lg shadow-orange-500/20 transition-all"
              >
                Rozpocznij
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
