//main task scheduler screen
import { Image } from 'expo-image';
import { useState, useEffect, useRef } from 'react';
import { View, Text, Button, ScrollView, TouchableOpacity, Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

type Schedule = {
  id: number;
  title: string;
  time: string;
  description: string;
}

export default function TabTwoScreens() {
  //memory: list of all schedules
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  //memory 2: for counting tasks (starts at 0)
  const [taskCount, setTaskCount] = useState(0);


  //function for adding schedule
  const addNewSchedule = () => {

    //play add sound

    const newSchedule: Schedule = {
      id: Date.now(),
      title: 'New Task',
      time: '12:00 PM',
      description: 'New Schedule Added!'

    };

    //add to schedule list
    setSchedules([...schedules, newSchedule]);

    //incrase the count
    setTaskCount(taskCount + 1);
  };

  //for deleting task
  const deleteSchedule = (id: number) => {

    //play delete sound

    //keep all schedules except the one with this id
    setSchedules(schedules.filter(schedule => schedule.id !== id));
    setTaskCount(taskCount - 1);
  };



  return (
    <ScrollView>
      <View style={styles.header}>
        <Text style={styles.date} >June 26, 2026</Text>
        <Text style={styles.today}>Today</Text>
      </View>


      <View style={styles.weekDays}>
        <Text style={styles.weekDay}>Mon</Text>
        <Text style={styles.weekDay}>Tue</Text>
        <Text style={styles.weekDay}>Wed</Text>
        <Text style={styles.weekDay}>Thu</Text>
        <Text style={styles.weekDayToday}>Fri</Text>
        <Text style={styles.weekDay}>Sat</Text>
        <Text style={styles.weekDay}>Sun</Text>
      </View>
      <View style={styles.weekNums}>
        <Text style={styles.weekNum}>4</Text>
        <Text style={styles.weekNum}>5</Text>
        <Text style={styles.weekNum}>6</Text>
        <Text style={styles.weekNum}>7</Text>
        <Text style={styles.weekNumToday}>8</Text>
        <Text style={styles.weekNum}>9</Text>
        <Text style={styles.weekNum}>10</Text>
      </View>


      {/* task count that updates automatically! */}
      <View style={styles.tasks}>
        <Text style={styles.taskCount}> {taskCount} Tasks</Text>
      </View>

      {/* 📋 SCHEDULES LIST - Shows all schedules */}
      <View style={styles.schedules}>
        {schedules.length === 0 ? (
          // If no schedules, show this message
          <Text style={styles.emptyMessage}>No schedules yet. Add one! ✨</Text>
        ) : (
          // If there are schedules, show them
          schedules.map((schedule) => (
            <TouchableOpacity
              key={schedule.id}
              style={styles.schedule}
              onPress={() => deleteSchedule(schedule.id)} // Delete on press
            >
              <View style={styles.scheduleTime}>
                <Text style={styles.scheduleTitle}>{schedule.title}</Text>
                <Text style={styles.scheduleTimeText}>{schedule.time}</Text>
              </View>
              <View style={styles.scheduleContent}>
                <Text style={styles.scheduleDescription}> {schedule.description}</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>


      {/* add scheuule button */}
      <View style={styles.addSchedule}>

        <TouchableOpacity style={styles.addScheduleButton}
          onPress={addNewSchedule}>
          <Ionicons name="add-circle" size={24} color="#0088ffff" />
        </TouchableOpacity>


        <TouchableOpacity>
          <Text style={styles.addScheduleTitle}>Add Schedule</Text>

        </TouchableOpacity>
      </View>
    </ScrollView >
  );
}

const styles = StyleSheet.create({
  emptyMessage: {
    fontSize: 16,
    color: '#989898ff',
    textAlign: 'center',
    padding: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addSchedule: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column', //stack vertically
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  addScheduleButton: {
    backgroundColor: '#e2e3e8ff',
    borderRadius: 50,
    padding: 15,
    marginBottom: 10,

  },
  addScheduleContent: {
    backgroundColor: '#e2e3e8ff',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

  },
  addScheduleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0088ffff',
  },
  tasks: {
    marginLeft: 40,
    marginTop: 20,

  },
  taskCount: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0088ffff',
  },
  schedules: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 10,
    marginTop: 10,
    marginLeft: 40,
    marginRight: 20,
  },
  schedule: {
    backgroundColor: '#e2e3e8ff',
    borderRadius: 20,
    width: '100%',
    padding: 5,
    marginBottom: 15,
  },
  scheduleTime: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    width: '100%',
    marginLeft: 0,
    marginRight: 10,
    marginTop: 10,
  },
  scheduleTimeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#010101ff',
  },
  scheduleTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#010101ff',
  },
  scheduleContent: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
    marginLeft: 30,
    marginRight: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  scheduleDescription: {
    fontSize: 13,
    fontWeight: '500',
    color: '#989898ff',
  },
  weekDays: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    width: '100%',
    marginLeft: 10,
    marginRight: 10,
  },
  weekDay: {
    fontSize: 14,
    width: 30,
    fontWeight: '400',
    color: '#989898ff',
  },
  weekDayToday: {
    fontSize: 14,
    width: 30,
    fontWeight: '400',
    color: '#0088ffff',
  },
  weekNumToday: {
    fontSize: 17,
    textAlign: 'center',
    width: 30,
    fontWeight: '600',
    color: '#0088ffff',
  },
  weekNums: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    width: '100%',
    marginLeft: 5,
    marginRight: 10,
  },
  weekNum: {
    fontSize: 17,
    textAlign: 'center',
    width: 30,
    fontWeight: '600',
    color: '#282828ff',
  },
  header: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: 30,
    marginTop: 90,
    marginLeft: 10,
    marginRight: 10,
    width: '90%',
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: '#989898ff',
  },
  today: {
    fontSize: 25,
    fontWeight: '700',
    color: '#101010ff',
    marginTop: 5,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
