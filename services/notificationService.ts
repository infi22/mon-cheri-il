// Push Notification Service for MonChéri
// Handles browser notification permissions and sending notifications

const NOTIFICATION_KEY = 'moncheri-notifications-enabled';

export const isNotificationSupported = (): boolean => {
  return 'Notification' in window;
};

export const getNotificationPermission = (): NotificationPermission | 'unsupported' => {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
};

export const isNotificationEnabled = (): boolean => {
  try {
    return localStorage.getItem(NOTIFICATION_KEY) === 'true';
  } catch {
    return false;
  }
};

export const setNotificationEnabled = (enabled: boolean): void => {
  localStorage.setItem(NOTIFICATION_KEY, enabled.toString());
};

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!isNotificationSupported()) {
    console.warn('Push notifications are not supported in this browser');
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setNotificationEnabled(true);
      // Send a welcome notification
      sendNotification(
        '✨ MonChéri Notifications Enabled!',
        "You'll be the first to know about new hidden trends and exclusive style paths."
      );
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return false;
  }
};

export const sendNotification = (title: string, body: string, icon?: string): void => {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return;
  }

  try {
    new Notification(title, {
      body,
      icon: icon || '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'moncheri-notification',
      requireInteraction: false,
    });
  } catch (error) {
    console.error('Error sending notification:', error);
  }
};

// Pre-defined notification messages for hidden trends
export const HIDDEN_TREND_NOTIFICATIONS = [
  {
    title: '🔮 New Hidden Trend Unlocked!',
    body: 'Your style journey has revealed a secret path. Check your Hidden Trend section!',
  },
  {
    title: '✨ Exclusive Style Path Available',
    body: 'A new avant-garde look is waiting for you. Explore your hidden trends now!',
  },
  {
    title: '🚀 Future Forward Look Detected',
    body: 'Your fashion instincts have unlocked something special. Come see what awaits!',
  },
];

export const sendRandomHiddenTrendNotification = (): void => {
  const notification = HIDDEN_TREND_NOTIFICATIONS[
    Math.floor(Math.random() * HIDDEN_TREND_NOTIFICATIONS.length)
  ];
  sendNotification(notification.title, notification.body);
};

// Token milestone notifications
const TOKEN_MILESTONE_MESSAGES: Record<number, { title: string; body: string }> = {
  25: {
    title: '🪙 25 Tokens Earned!',
    body: "You're styling like a pro! Keep exploring looks to earn more.",
  },
  50: {
    title: '🌟 50 Tokens Milestone!',
    body: "Half a century of style tokens! You're becoming a fashion connoisseur.",
  },
  100: {
    title: '💎 100 Token Club!',
    body: "Triple digits! You've officially graduated to MonChéri Elite status.",
  },
  250: {
    title: '🏆 250 Tokens — Style Legend!',
    body: "A quarter thousand tokens! Your fashion instincts are unmatched.",
  },
  500: {
    title: '👑 500 Tokens — Fashion Royalty!',
    body: "You've reached the pinnacle of MonChéri engagement. Truly iconic!",
  },
};

export const sendTokenMilestoneNotification = (milestone: number): void => {
  const message = TOKEN_MILESTONE_MESSAGES[milestone];
  if (message) {
    sendNotification(message.title, message.body);
  }
};

export const sendTokenEarnedNotification = (amount: number, action: string): void => {
  sendNotification(
    `🪙 +${amount} MonChéri Tokens!`,
    action
  );
};
