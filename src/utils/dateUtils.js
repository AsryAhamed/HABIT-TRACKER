// eslint-disable-next-line no-unused-vars
import { format, isToday, isYesterday, subDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';

export const getTodayStr = () => format(new Date(), 'yyyy-MM-dd');

export const calculateStreak = (completedDates) => {
  if (!completedDates || completedDates.length === 0) return 0;
  
  const sortedDates = [...completedDates].sort((a, b) => new Date(b) - new Date(a));
  const today = getTodayStr();
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
  
  // If no entry for today or yesterday, streak is broken (0) unless we just started
  if (!sortedDates.includes(today) && !sortedDates.includes(yesterday)) {
    return 0;
  }

  let streak = 0;
  let currentDate = new Date();
  
  // Check backwards from today
  while (true) {
    const dateStr = format(currentDate, 'yyyy-MM-dd');
    if (sortedDates.includes(dateStr)) {
      streak++;
      currentDate = subDays(currentDate, 1);
    } else if (isToday(currentDate)) {
      // If it's today and we haven't done it yet, don't break streak, just check yesterday
      currentDate = subDays(currentDate, 1);
    } else {
      break;
    }
  }
  
  return streak;
};

export const getWeeklyProgress = (completedDates) => {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 }); // Monday start
  const end = endOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start, end });
  
  return weekDays.map(day => {
    const dateStr = format(day, 'yyyy-MM-dd');
    return {
      dayName: format(day, 'EEE'), // Mon, Tue...
      date: dateStr,
      isCompleted: completedDates.includes(dateStr),
      isToday: isToday(day)
    };
  });
};