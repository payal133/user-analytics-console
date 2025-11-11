import Papa from 'papaparse';

export const loadCSV = async (filePath) => {
  try {
    const response = await fetch(filePath);
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => resolve(results.data),
        error: (error) => reject(error),
      });
    });
  } catch (error) {
    console.error('Error loading CSV:', error);
    return [];
  }
};

// Generate mock profile data based on user IDs
export const generateUserProfiles = (users) => {
  const appVersions = ['1.0.0', '1.1.0', '1.2.0', '2.0.0', '2.1.0'];
  const devices = ['iPhone 12', 'iPhone 13', 'iPhone 14', 'Samsung Galaxy S21', 'Samsung Galaxy S22', 'Google Pixel 6', 'Google Pixel 7'];
  const locations = ['New York, USA', 'London, UK', 'Tokyo, Japan', 'Sydney, Australia', 'Berlin, Germany', 'Toronto, Canada', 'Paris, France'];
  const languages = ['English', 'Spanish', 'French', 'German', 'Japanese', 'Chinese', 'Korean'];
  
  return users.map((user, index) => ({
    user_id: user.user_id,
    app_version: appVersions[index % appVersions.length],
    device: devices[index % devices.length],
    location: locations[index % locations.length],
    language: languages[index % languages.length],
    profile_picture: `https://i.pravatar.cc/150?img=${(index % 70) + 1}`,
  }));
};

// Generate mock session data
export const generateUserSessions = (users) => {
  const sessions = [];
  const devices = ['iPhone 12', 'iPhone 13', 'iPhone 14', 'Samsung Galaxy S21', 'Samsung Galaxy S22', 'Google Pixel 6'];
  const entryScreens = ['Home', 'Login', 'Feed', 'Profile', 'Settings'];
  const exitScreens = ['Home', 'Feed', 'Profile', 'Settings', 'Logout'];
  
  users.forEach((user) => {
    // Generate 3-8 sessions per user
    const sessionCount = Math.floor(Math.random() * 6) + 3;
    
    for (let i = 0; i < sessionCount; i++) {
      const joinDate = new Date(user.join_time);
      const lastActiveDate = new Date(user.last_active_time);
      
      // Random date between join and last active
      const sessionStart = new Date(
        joinDate.getTime() + Math.random() * (lastActiveDate.getTime() - joinDate.getTime())
      );
      
      const duration = Math.floor(Math.random() * 120) + 1; // 1-120 minutes
      
      sessions.push({
        session_id: `s${user.user_id}_${i + 1}`,
        user_id: user.user_id,
        session_start: sessionStart.toISOString().replace('T', ' ').substring(0, 19),
        duration_minutes: duration,
        device: devices[Math.floor(Math.random() * devices.length)],
        entry_screen: entryScreens[Math.floor(Math.random() * entryScreens.length)],
        exit_screen: exitScreens[Math.floor(Math.random() * exitScreens.length)],
      });
    }
  });
  
  return sessions;
};

// Generate analytics data for dashboard
export const generateAnalyticsData = (users, sessions) => {
  const analytics = [];
  const startDate = new Date('2025-05-01');
  const endDate = new Date('2026-04-30');
  
  // Generate daily data
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    
    // Count users active on this date
    const activeUsers = users.filter(user => {
      const join = new Date(user.join_time);
      const lastActive = new Date(user.last_active_time);
      return d >= join && d <= lastActive;
    }).length;
    
    // Count new users
    const newUsers = users.filter(user => {
      const join = new Date(user.join_time);
      return join.toISOString().split('T')[0] === dateStr;
    }).length;
    
    // Count returning users (simplified)
    const returningUsers = users.filter(user => {
      const join = new Date(user.join_time);
      const lastActive = new Date(user.last_active_time);
      return d > join && d <= lastActive && user.status === 'Returning';
    }).length;
    
    analytics.push({
      date: dateStr,
      daily_active_users: Math.max(activeUsers, 0),
      new_users: newUsers,
      returning_users: Math.max(returningUsers, 0),
    });
  }
  
  return analytics;
};

// Calculate overall metrics
export const calculateMetrics = (users, sessions) => {
  const totalUsers = users.length;
  const deletedUsers = users.filter(u => u.status === 'Deleted').length;
  const deletedPercentage = ((deletedUsers / totalUsers) * 100).toFixed(2);
  
  const totalSessionTime = sessions.reduce((sum, s) => sum + parseInt(s.duration_minutes || 0), 0);
  const avgSessionDuration = (totalSessionTime / sessions.length).toFixed(2);
  
  const appVersions = {};
  // This will be populated from profiles
  
  return {
    totalUsers,
    deletedUsers,
    deletedPercentage,
    avgSessionDuration,
    appVersions,
  };
};

