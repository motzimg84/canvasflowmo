// PROJECT: CanvasFlow Pro
// MODULE: Internationalization Dictionary

export type Language = 'en' | 'es' | 'de' | 'fr' | 'it';

export interface Translations {
  // Common
  appName: string;
  welcome: string;
  login: string;
  signup: string;
  logout: string;
  email: string;
  password: string;
  loading: string;
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  create: string;
  search: string;
  
  // Canvas columns
  todo: string;
  doing: string;
  finished: string;
  showCompleted: string;
  hideCompleted: string;
  completedAt: string;
  boardScroll: string;
  dragActivity: string;
  previousColumns: string;
  nextColumns: string;
  
  // Projects
  addProject: string;
  projectName: string;
  selectColor: string;
  noProjects: string;
  privateActivity: string;
  clearFilters: string;
  projectsSelected: string;
  
  // Activities
  addActivity: string;
  activityTitle: string;
  startDate: string;
  duration: string;
  daysLabel: string;
  noActivities: string;
  moveToTodo: string;
  moveToDoing: string;
  moveToFinished: string;
  notes: string;
  showNotes: string;
  hideNotes: string;
  progress: string;
  
  // Settings
  settings: string;
  companyName: string;
  brandColor: string;
  language: string;
  
  // Alarms
  overdueAlarm: string;
  startWarning: string;
  deleteMsg: string;
  criticalRisk: string;
  pendingClosure: string;
  executionDeviation: string;
  attentionWindow: string;
  dependencyBlocked: string;
  criticalBadge: string;
  criticalRiskMessage: string;
  pendingClosureMessage: string;
  executionDeviationMessage: string;
  attentionWindowMessage: string;
  dependencyBlockedMessage: string;
  
  // Gantt
  ganttChart: string;
  noDoingActivities: string;
  dayView: string;
  weekView: string;
  monthView: string;
  today: string;
  daysOverdue: string;
  centerToday: string;
  fullscreen: string;
  exitFullscreen: string;
  rotateLandscape: string;
  
  // AI Assistant
  aiAssistant: string;
  askAI: string;
  aiPlaceholder: string;
  
  // Auth
  signupSuccess: string;
  loginSuccess: string;
  authError: string;
  noAccount: string;
  hasAccount: string;
  forgotPassword: string;
  resetPassword: string;
  resetEmailSent: string;
  backToLogin: string;
  newPassword: string;
  confirmNewPassword: string;
  passwordUpdated: string;
  passwordMismatch: string;
  updatePassword: string;
  confirmDeleteTitle: string;
  confirmDeleteMessage: string;
  confirmDeleteGeneric: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "CanvasFlow Pro",
    welcome: "Welcome",
    login: "Log In",
    signup: "Sign Up",
    logout: "Log Out",
    email: "Email",
    password: "Password",
    loading: "Loading...",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    create: "Create",
    search: "Search",
    todo: "To Do",
    doing: "In Progress",
    finished: "Completed",
    showCompleted: "Show",
    hideCompleted: "Hide",
    completedAt: "Completed on",
    boardScroll: "Scroll task columns",
    dragActivity: "Drag activity to another column",
    previousColumns: "Previous columns",
    nextColumns: "Next columns",
    addProject: "New Project",
    projectName: "Project Name",
    selectColor: "Select Color",
    noProjects: "No projects yet",
    privateActivity: "Private",
    clearFilters: "Clear Filters",
    projectsSelected: "{count} selected",
    addActivity: "Add Activity",
    activityTitle: "Activity Title",
    startDate: "Start Date",
    duration: "Duration",
    daysLabel: "days",
    noActivities: "No activities",
    moveToTodo: "Move to To Do",
    moveToDoing: "Move to In Progress",
    moveToFinished: "Mark as Completed",
    notes: "Notes",
    showNotes: "Show notes",
    hideNotes: "Hide notes",
    progress: "Progress",
    settings: "Settings",
    companyName: "Company Name",
    brandColor: "Brand Color",
    language: "Language",
    overdueAlarm: "Critical Overdue!",
    startWarning: "Should have started",
    deleteMsg: "Activity completed.",
    criticalRisk: "Critical Risk",
    pendingClosure: "Pending Closure",
    executionDeviation: "Execution Deviation",
    attentionWindow: "Attention Window",
    dependencyBlocked: "Dependency / Blocked",
    criticalBadge: "CRITICAL",
    criticalRiskMessage: "Critical deviation (+{count}) · Requires reassignment or blocker",
    pendingClosureMessage: "100% complete · Pending closure/validation",
    executionDeviationMessage: "Execution delay (+{count}) · Review scope or date",
    attentionWindowMessage: "<=48h remaining · Prioritize next milestone",
    dependencyBlockedMessage: "Waiting on dependency · No direct action today",
    ganttChart: "Gantt Chart",
    noDoingActivities: "No activities in progress to display",
    dayView: "Day",
    weekView: "Week",
    monthView: "Month",
    today: "Today",
    daysOverdue: "{count} day(s) overdue",
    centerToday: "Center on Today",
    fullscreen: "Full Screen",
    exitFullscreen: "Exit Full Screen",
    rotateLandscape: "Rotate to landscape for a better view",
    aiAssistant: "AI Assistant",
    askAI: "Ask AI",
    aiPlaceholder: "Ask me to create projects, move activities, or change language...",
    signupSuccess: "Account created successfully!",
    loginSuccess: "Welcome back!",
    authError: "Authentication error",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    forgotPassword: "Forgot password?",
    resetPassword: "Reset Password",
    resetEmailSent: "Check your email for the reset link",
    backToLogin: "Back to login",
    newPassword: "New Password",
    confirmNewPassword: "Confirm New Password",
    passwordUpdated: "Password updated successfully!",
    passwordMismatch: "Passwords do not match",
    updatePassword: "Update Password",
    confirmDeleteTitle: "Are you sure?",
    confirmDeleteMessage: "This will permanently delete '{name}'. This action cannot be undone.",
    confirmDeleteGeneric: "This item will be permanently deleted. This action cannot be undone.",
  },
  es: {
    appName: "CanvasFlow Pro",
    welcome: "Bienvenido",
    login: "Iniciar Sesión",
    signup: "Registrarse",
    logout: "Cerrar Sesión",
    email: "Correo electrónico",
    password: "Contraseña",
    loading: "Cargando...",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    edit: "Editar",
    create: "Crear",
    search: "Buscar",
    todo: "Por hacer",
    doing: "En curso",
    finished: "Finalizado",
    showCompleted: "Visualizar",
    hideCompleted: "No Visualizar",
    completedAt: "Finalizado el",
    boardScroll: "Desplazar columnas de actividades",
    dragActivity: "Arrastrar actividad a otra columna",
    previousColumns: "Columnas anteriores",
    nextColumns: "Columnas siguientes",
    addProject: "Nuevo Proyecto",
    projectName: "Nombre del Proyecto",
    selectColor: "Seleccionar Color",
    noProjects: "Sin proyectos aún",
    privateActivity: "Privado",
    clearFilters: "Limpiar Filtros",
    projectsSelected: "{count} seleccionados",
    addActivity: "Agregar Actividad",
    activityTitle: "Título de la Actividad",
    startDate: "Fecha de Inicio",
    duration: "Duración",
    daysLabel: "días",
    noActivities: "Sin actividades",
    moveToTodo: "Mover a Por hacer",
    moveToDoing: "Mover a En curso",
    moveToFinished: "Marcar como Finalizado",
    notes: "Notas",
    showNotes: "Mostrar notas",
    hideNotes: "Ocultar notas",
    progress: "Progreso",
    settings: "Configuración",
    companyName: "Nombre de la Empresa",
    brandColor: "Color de Marca",
    language: "Idioma",
    overdueAlarm: "¡Crítico: Vencido!",
    startWarning: "Debería haber iniciado",
    deleteMsg: "Actividad finalizada.",
    criticalRisk: "Riesgo crítico",
    pendingClosure: "Cierre pendiente",
    executionDeviation: "Desvío de ejecución",
    attentionWindow: "Ventana de atención",
    dependencyBlocked: "Bloqueo / Dependencia",
    criticalBadge: "CRÍTICO",
    criticalRiskMessage: "Desvío crítico (+{count}) · Requiere reasignación o bloqueo",
    pendingClosureMessage: "Listo al 100% · Pendiente de cierre/validación",
    executionDeviationMessage: "Retraso de ejecución (+{count}) · Revisa alcance o fecha",
    attentionWindowMessage: "Quedan <=48 h · Prioriza el siguiente hito",
    dependencyBlockedMessage: "En espera de dependencia · Sin acción directa hoy",
    ganttChart: "Diagrama de Gantt",
    noDoingActivities: "Sin actividades en curso para mostrar",
    dayView: "Día",
    weekView: "Semana",
    monthView: "Mes",
    today: "Hoy",
    daysOverdue: "{count} día(s) de retraso",
    centerToday: "Centrar en Hoy",
    fullscreen: "Pantalla Completa",
    exitFullscreen: "Salir de Pantalla Completa",
    rotateLandscape: "Gira a horizontal para una mejor vista",
    aiAssistant: "Asistente IA",
    askAI: "Preguntar a IA",
    aiPlaceholder: "Pídeme crear proyectos, mover actividades o cambiar idioma...",
    signupSuccess: "¡Cuenta creada exitosamente!",
    loginSuccess: "¡Bienvenido de nuevo!",
    authError: "Error de autenticación",
    noAccount: "¿No tienes cuenta?",
    hasAccount: "¿Ya tienes cuenta?",
    forgotPassword: "¿Olvidaste tu contraseña?",
    resetPassword: "Restablecer Contraseña",
    resetEmailSent: "Revisa tu correo para el enlace de restablecimiento",
    backToLogin: "Volver al inicio de sesión",
    newPassword: "Nueva Contraseña",
    confirmNewPassword: "Confirmar Nueva Contraseña",
    passwordUpdated: "¡Contraseña actualizada exitosamente!",
    passwordMismatch: "Las contraseñas no coinciden",
    updatePassword: "Actualizar Contraseña",
    confirmDeleteTitle: "¿Estás seguro?",
    confirmDeleteMessage: "Esto eliminará permanentemente '{name}'. Esta acción no se puede deshacer.",
    confirmDeleteGeneric: "Este elemento se eliminará permanentemente. Esta acción no se puede deshacer.",
  },
  de: {
    appName: "CanvasFlow Pro",
    welcome: "Willkommen",
    login: "Anmelden",
    signup: "Registrieren",
    logout: "Abmelden",
    email: "E-Mail",
    password: "Passwort",
    loading: "Laden...",
    save: "Speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    edit: "Bearbeiten",
    create: "Erstellen",
    search: "Suchen",
    todo: "Zu erledigen",
    doing: "In Arbeit",
    finished: "Abgeschlossen",
    showCompleted: "Anzeigen",
    hideCompleted: "Ausblenden",
    completedAt: "Abgeschlossen am",
    boardScroll: "Aufgabenspalten scrollen",
    dragActivity: "Aufgabe in eine andere Spalte ziehen",
    previousColumns: "Vorherige Spalten",
    nextColumns: "Nächste Spalten",
    addProject: "Neues Projekt",
    projectName: "Projektname",
    selectColor: "Farbe auswählen",
    noProjects: "Noch keine Projekte",
    privateActivity: "Privat",
    clearFilters: "Filter löschen",
    projectsSelected: "{count} ausgewählt",
    addActivity: "Aktivität hinzufügen",
    activityTitle: "Aktivitätstitel",
    startDate: "Startdatum",
    duration: "Dauer",
    daysLabel: "Tage",
    noActivities: "Keine Aktivitäten",
    moveToTodo: "Zu erledigen verschieben",
    moveToDoing: "In Arbeit verschieben",
    moveToFinished: "Als abgeschlossen markieren",
    notes: "Notizen",
    showNotes: "Notizen anzeigen",
    hideNotes: "Notizen ausblenden",
    progress: "Fortschritt",
    settings: "Einstellungen",
    companyName: "Firmenname",
    brandColor: "Markenfarbe",
    language: "Sprache",
    overdueAlarm: "Kritisch überfällig!",
    startWarning: "Hätte beginnen sollen",
    deleteMsg: "Aktivität abgeschlossen.",
    criticalRisk: "Kritisches Risiko",
    pendingClosure: "Abschluss ausstehend",
    executionDeviation: "Ausführungsabweichung",
    attentionWindow: "Aufmerksamkeitsfenster",
    dependencyBlocked: "Abhängigkeit / Blockiert",
    criticalBadge: "KRITISCH",
    criticalRiskMessage: "Kritische Abweichung (+{count}) · Neuzuweisung oder Blocker-Klärung erforderlich",
    pendingClosureMessage: "100 % abgeschlossen · Abschluss/Validierung ausstehend",
    executionDeviationMessage: "Ausführungsverzögerung (+{count}) · Umfang oder Datum prüfen",
    attentionWindowMessage: "<=48 h verbleibend · Nächsten Meilenstein priorisieren",
    dependencyBlockedMessage: "Warten auf Abhängigkeit · Heute keine direkte Aktion",
    ganttChart: "Gantt-Diagramm",
    noDoingActivities: "Keine Aktivitäten in Arbeit anzuzeigen",
    dayView: "Tag",
    weekView: "Woche",
    monthView: "Monat",
    today: "Heute",
    daysOverdue: "{count} Tag(e) überfällig",
    centerToday: "Auf Heute zentrieren",
    fullscreen: "Vollbild",
    exitFullscreen: "Vollbild beenden",
    rotateLandscape: "Zum Querformat drehen für bessere Ansicht",
    aiAssistant: "KI-Assistent",
    askAI: "KI fragen",
    aiPlaceholder: "Bitte mich, Projekte zu erstellen, Aktivitäten zu verschieben oder die Sprache zu ändern...",
    signupSuccess: "Konto erfolgreich erstellt!",
    loginSuccess: "Willkommen zurück!",
    authError: "Authentifizierungsfehler",
    noAccount: "Kein Konto?",
    hasAccount: "Bereits ein Konto?",
    forgotPassword: "Passwort vergessen?",
    resetPassword: "Passwort zurücksetzen",
    resetEmailSent: "Überprüfen Sie Ihre E-Mail für den Reset-Link",
    backToLogin: "Zurück zur Anmeldung",
    newPassword: "Neues Passwort",
    confirmNewPassword: "Neues Passwort bestätigen",
    passwordUpdated: "Passwort erfolgreich aktualisiert!",
    passwordMismatch: "Passwörter stimmen nicht überein",
    updatePassword: "Passwort aktualisieren",
    confirmDeleteTitle: "Sind Sie sicher?",
    confirmDeleteMessage: "'{name}' wird dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.",
    confirmDeleteGeneric: "Dieses Element wird dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.",
  },
  fr: {
    appName: "CanvasFlow Pro",
    welcome: "Bienvenue",
    login: "Se connecter",
    signup: "S'inscrire",
    logout: "Se déconnecter",
    email: "E-mail",
    password: "Mot de passe",
    loading: "Chargement...",
    save: "Enregistrer",
    cancel: "Annuler",
    delete: "Supprimer",
    edit: "Modifier",
    create: "Créer",
    search: "Rechercher",
    todo: "À faire",
    doing: "En cours",
    finished: "Terminé",
    showCompleted: "Afficher",
    hideCompleted: "Masquer",
    completedAt: "Terminé le",
    boardScroll: "Faire défiler les colonnes",
    dragActivity: "Déplacer une activité vers une autre colonne",
    previousColumns: "Colonnes précédentes",
    nextColumns: "Colonnes suivantes",
    addProject: "Nouveau Projet",
    projectName: "Nom du Projet",
    selectColor: "Sélectionner la couleur",
    noProjects: "Pas encore de projets",
    privateActivity: "Privé",
    clearFilters: "Effacer les filtres",
    projectsSelected: "{count} sélectionnés",
    addActivity: "Ajouter une activité",
    activityTitle: "Titre de l'activité",
    startDate: "Date de début",
    duration: "Durée",
    daysLabel: "jours",
    noActivities: "Aucune activité",
    moveToTodo: "Déplacer vers À faire",
    moveToDoing: "Déplacer vers En cours",
    moveToFinished: "Marquer comme terminé",
    notes: "Notes",
    showNotes: "Afficher les notes",
    hideNotes: "Masquer les notes",
    progress: "Progression",
    settings: "Paramètres",
    companyName: "Nom de l'entreprise",
    brandColor: "Couleur de marque",
    language: "Langue",
    overdueAlarm: "En retard critique!",
    startWarning: "Aurait dû commencer",
    deleteMsg: "Activité terminée.",
    criticalRisk: "Risque critique",
    pendingClosure: "Clôture en attente",
    executionDeviation: "Écart d’exécution",
    attentionWindow: "Fenêtre d’attention",
    dependencyBlocked: "Dépendance / Bloqué",
    criticalBadge: "CRITIQUE",
    criticalRiskMessage: "Écart critique (+{count}) · Réaffectation ou blocage requis",
    pendingClosureMessage: "100 % terminé · Clôture/validation en attente",
    executionDeviationMessage: "Retard d’exécution (+{count}) · Réviser le périmètre ou la date",
    attentionWindowMessage: "<=48 h restantes · Prioriser le prochain jalon",
    dependencyBlockedMessage: "En attente d’une dépendance · Aucune action directe aujourd’hui",
    ganttChart: "Diagramme de Gantt",
    noDoingActivities: "Aucune activité en cours à afficher",
    dayView: "Jour",
    weekView: "Semaine",
    monthView: "Mois",
    today: "Aujourd'hui",
    daysOverdue: "{count} jour(s) de retard",
    centerToday: "Centrer sur Aujourd'hui",
    fullscreen: "Plein Écran",
    exitFullscreen: "Quitter le Plein Écran",
    rotateLandscape: "Passez en mode paysage pour une meilleure vue",
    aiAssistant: "Assistant IA",
    askAI: "Demander à l'IA",
    aiPlaceholder: "Demandez-moi de créer des projets, déplacer des activités ou changer de langue...",
    signupSuccess: "Compte créé avec succès!",
    loginSuccess: "Content de vous revoir!",
    authError: "Erreur d'authentification",
    noAccount: "Pas de compte?",
    hasAccount: "Déjà un compte?",
    forgotPassword: "Mot de passe oublié?",
    resetPassword: "Réinitialiser le mot de passe",
    resetEmailSent: "Vérifiez votre e-mail pour le lien de réinitialisation",
    backToLogin: "Retour à la connexion",
    newPassword: "Nouveau mot de passe",
    confirmNewPassword: "Confirmer le nouveau mot de passe",
    passwordUpdated: "Mot de passe mis à jour avec succès!",
    passwordMismatch: "Les mots de passe ne correspondent pas",
    updatePassword: "Mettre à jour le mot de passe",
    confirmDeleteTitle: "Êtes-vous sûr ?",
    confirmDeleteMessage: "'{name}' sera définitivement supprimé. Cette action est irréversible.",
    confirmDeleteGeneric: "Cet élément sera définitivement supprimé. Cette action est irréversible.",
  },
  it: {
    appName: "CanvasFlow Pro",
    welcome: "Benvenuto",
    login: "Accedi",
    signup: "Registrati",
    logout: "Esci",
    email: "Email",
    password: "Password",
    loading: "Caricamento...",
    save: "Salva",
    cancel: "Annulla",
    delete: "Elimina",
    edit: "Modifica",
    create: "Crea",
    search: "Cerca",
    todo: "Da fare",
    doing: "In corso",
    finished: "Completato",
    showCompleted: "Mostra",
    hideCompleted: "Nascondi",
    completedAt: "Completato il",
    boardScroll: "Scorri le colonne delle attività",
    dragActivity: "Trascina attività in un’altra colonna",
    previousColumns: "Colonne precedenti",
    nextColumns: "Colonne successive",
    addProject: "Nuovo Progetto",
    projectName: "Nome Progetto",
    selectColor: "Seleziona Colore",
    noProjects: "Nessun progetto ancora",
    privateActivity: "Privato",
    clearFilters: "Cancella filtri",
    projectsSelected: "{count} selezionati",
    addActivity: "Aggiungi Attività",
    activityTitle: "Titolo Attività",
    startDate: "Data Inizio",
    duration: "Durata",
    daysLabel: "giorni",
    noActivities: "Nessuna attività",
    moveToTodo: "Sposta in Da fare",
    moveToDoing: "Sposta in In corso",
    moveToFinished: "Segna come Completato",
    notes: "Note",
    showNotes: "Mostra note",
    hideNotes: "Nascondi note",
    progress: "Progresso",
    settings: "Impostazioni",
    companyName: "Nome Azienda",
    brandColor: "Colore Brand",
    language: "Lingua",
    overdueAlarm: "Critico: In ritardo!",
    startWarning: "Avrebbe dovuto iniziare",
    deleteMsg: "Attività completata.",
    criticalRisk: "Rischio critico",
    pendingClosure: "Chiusura in sospeso",
    executionDeviation: "Deviazione di esecuzione",
    attentionWindow: "Finestra di attenzione",
    dependencyBlocked: "Dipendenza / Bloccato",
    criticalBadge: "CRITICO",
    criticalRiskMessage: "Deviazione critica (+{count}) · Richiede riassegnazione o gestione del blocco",
    pendingClosureMessage: "Completato al 100% · Chiusura/validazione in sospeso",
    executionDeviationMessage: "Ritardo di esecuzione (+{count}) · Rivedi ambito o data",
    attentionWindowMessage: "<=48 h rimanenti · Dai priorità al prossimo traguardo",
    dependencyBlockedMessage: "In attesa di una dipendenza · Nessuna azione diretta oggi",
    ganttChart: "Diagramma di Gantt",
    noDoingActivities: "Nessuna attività in corso da visualizzare",
    dayView: "Giorno",
    weekView: "Settimana",
    monthView: "Mese",
    today: "Oggi",
    daysOverdue: "{count} giorno/i di ritardo",
    centerToday: "Centra su Oggi",
    fullscreen: "Schermo Intero",
    exitFullscreen: "Esci da Schermo Intero",
    rotateLandscape: "Ruota in orizzontale per una vista migliore",
    aiAssistant: "Assistente IA",
    askAI: "Chiedi all'IA",
    aiPlaceholder: "Chiedimi di creare progetti, spostare attività o cambiare lingua...",
    signupSuccess: "Account creato con successo!",
    loginSuccess: "Bentornato!",
    authError: "Errore di autenticazione",
    noAccount: "Non hai un account?",
    hasAccount: "Hai già un account?",
    forgotPassword: "Password dimenticata?",
    resetPassword: "Reimposta Password",
    resetEmailSent: "Controlla la tua email per il link di reimpostazione",
    backToLogin: "Torna al login",
    newPassword: "Nuova Password",
    confirmNewPassword: "Conferma Nuova Password",
    passwordUpdated: "Password aggiornata con successo!",
    passwordMismatch: "Le password non corrispondono",
    updatePassword: "Aggiorna Password",
    confirmDeleteTitle: "Sei sicuro?",
    confirmDeleteMessage: "'{name}' verrà eliminato definitivamente. Questa azione non può essere annullata.",
    confirmDeleteGeneric: "Questo elemento verrà eliminato definitivamente. Questa azione non può essere annullata.",
  },
};

export const languageNames: Record<Language, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
};
