/**
 * Mock Backend API for CMS
 * Mimics real API behavior with TypeScript types, logging, and artificial delays.
 */

// --- Types ---

export interface Submission {
    id: string;
    date: string;
    email: string;
    formName: string;
    message: string;
}

export interface Alert {
    id: string;
    user: string;
    action: string;
    timestamp: string;
    link: string | null;
    type: 'info' | 'success' | 'warning' | 'error';
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

// --- Constants & Persistence ---

const DELAY = 600; // ms

const STORAGE_KEYS = {
    ALERTS: 'sbu_cms_alerts',
    SUBMISSIONS: 'sbu_cms_submissions'
};

// --- Initial Mock Data ---

const initialSubmissions: Submission[] = [
    {
        id: "sub_001",
        date: "2026-02-05T10:30:00Z",
        email: "ali@example.com",
        formName: "Contact Form",
        message: "Hello, I would like to inquire about your services and pricing details..."
    },
    {
        id: "sub_002",
        date: "2026-02-04T15:45:00Z",
        email: "sara@example.com",
        formName: "Booking Form",
        message: "Can you please confirm availability for next week? I am looking to book..."
    },
    {
        id: "sub_003",
        date: "2026-02-03T09:12:00Z",
        email: "mohammad@example.com",
        formName: "Feedback Form",
        message: "Overall the experience was good, but I think the interface could be improved..."
    }
];

const initialAlerts: Alert[] = [
    {
        id: "alt_001",
        user: "ali@example.com",
        action: "submitted Contact Form",
        timestamp: "2026-02-05T10:30:00Z",
        link: "submissions?id=sub_001",
        type: 'success'
    },
    {
        id: "alt_002",
        user: "Admin",
        action: "updated Homepage",
        timestamp: "2026-02-05T08:20:00Z",
        link: null,
        type: 'info'
    },
    {
        id: "alt_003",
        user: "System",
        action: "completed nightly backup",
        timestamp: "2026-02-05T00:00:00Z",
        link: null,
        type: 'info'
    },
    {
        id: "alt_004",
        user: "sara@example.com",
        action: "submitted Booking Form",
        timestamp: "2026-02-04T15:45:00Z",
        link: "submissions?id=sub_002",
        type: 'success'
    }
];

// --- Helper Functions ---

const initializeStorage = () => {
    if (typeof window === 'undefined') return;
    if (!localStorage.getItem(STORAGE_KEYS.SUBMISSIONS)) {
        localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(initialSubmissions));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ALERTS)) {
        localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(initialAlerts));
    }
};

const getFromStorage = <T>(key: string): T[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

// --- API Implementation ---

export const siteApi = {
    /**
     * Fetch all form submissions
     */
    async getSubmissions(): Promise<ApiResponse<Submission[]>> {
        return new Promise((resolve) => {
            console.log('[API] GET /submissions');
            setTimeout(() => {
                const data = getFromStorage<Submission>(STORAGE_KEYS.SUBMISSIONS);
                resolve({ success: true, data });
            }, DELAY);
        });
    },

    /**
     * Fetch all system alerts/activities
     */
    async getAlerts(): Promise<ApiResponse<Alert[]>> {
        return new Promise((resolve) => {
            console.log('[API] GET /alerts');
            setTimeout(() => {
                const data = getFromStorage<Alert>(STORAGE_KEYS.ALERTS);
                // Sort by timestamp newest first
                data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
                resolve({ success: true, data });
            }, DELAY);
        });
    },

    /**
     * Mock function for future calls
     */
    async logActivity(user: string, action: string, link: string | null = null): Promise<ApiResponse<Alert>> {
        return new Promise((resolve) => {
            if (!user || !action) {
                console.warn('[API Warning] logActivity: Missing user or action', { user, action });
                return resolve({ success: false, error: 'Missing required parameters' });
            }

            console.log('[API] POST /alerts', { user, action, link });

            setTimeout(() => {
                const alerts = getFromStorage<Alert>(STORAGE_KEYS.ALERTS);
                const newAlert: Alert = {
                    id: `alt_${Date.now()}`,
                    user,
                    action,
                    timestamp: new Date().toISOString(),
                    link,
                    type: 'info'
                };

                alerts.unshift(newAlert);
                localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts));
                resolve({ success: true, data: newAlert });
            }, DELAY);
        });
    }
};

// Initialize on load
initializeStorage();
